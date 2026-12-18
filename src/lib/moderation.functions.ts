import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { scanText } from "@/lib/moderation";
import { validateTaskInput, taskSaveErrorMessage } from "@/lib/task-input";

export class ModerationError extends Error {
  terms: string[];
  suspendedUntil: string | null;
  constructor(terms: string[], suspendedUntil: string | null) {
    super(
      "Your post was rejected for a policy violation. Your account is now under review for 30 days.",
    );
    this.name = "ModerationError";
    this.terms = terms;
    this.suspendedUntil = suspendedUntil;
  }
}

/**
 * Authoritative task creation. Text is screened before anything is stored;
 * flagged text is never written to the tasks table.
 */
export const createTaskChecked = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(validateTaskInput)
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    // Let a lapsed 30-day window clear itself before we check standing.
    await supabase.rpc("expire_verification");

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("status, suspended_until")
      .eq("id", userId)
      .single();
    if (profileError) throw new Error("We couldn't check your account. Please try again.");

    if (profile.status !== "active") {
      return {
        ok: false as const,
        reason: "restricted" as const,
        status: profile.status,
        suspendedUntil: profile.suspended_until,
      };
    }

    const terms = scanText(
      data.title,
      data.description,
      data.reward ?? "",
      data.locationNote ?? "",
    );
    if (terms.length > 0) {
      const { data: updated, error } = await supabase.rpc("record_violation", {
        p_content: [
          data.title,
          data.description ?? "",
          data.reward ?? "",
          data.locationNote ?? "",
        ].join(" | "),
        p_terms: terms,
        p_context: "task",
      });
      if (error) throw new Error("We couldn't check your post. Please try again.");
      const row = updated as unknown as { status: string; suspended_until: string | null } | null;
      return {
        ok: false as const,
        reason: "flagged" as const,
        status: row?.status ?? "in_verification",
        suspendedUntil: row?.suspended_until ?? null,
      };
    }

    const { data: task, error } = await supabase
      .from("tasks")
      .insert({
        poster_id: userId,
        title: data.title.trim(),
        description: data.description?.trim() || null,
        category: data.category,
        reward: (data.reward ?? "").trim(),
        expires_at: data.expiresAt,
        subcategory: data.subcategory || null,
        listing_type: data.category === "Gigs" ? (data.listingType ?? "request") : null,
        compensation: data.category === "Gigs" ? (data.compensation ?? null) : null,
        group_pref: data.category === "Playground" ? (data.groupPref ?? "either") : null,
        group_size:
          data.category === "Playground" && data.groupPref === "partner"
            ? 2
            : data.category === "Playground" || data.category === "Lounge"
              ? (data.groupSize ?? null)
              : null,
        planned_for: data.plannedFor || null,
        location_note: data.locationNote?.trim() || null,
      })
      .select("id")
      .single();
    if (error) throw new Error(taskSaveErrorMessage(error));

    return { ok: true as const, id: task.id };
  });

/**
 * Admin verdict. "Guilty" permanently bans the account, kills live sessions and
 * invalidates its refresh tokens so no future login or API call succeeds.
 */
export const reviewFlagChecked = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { flagId: number; guilty: boolean }) => input)
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;

    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message);
    if (!isAdmin) throw new Error("Forbidden");

    const { data: flag, error: flagError } = await supabase
      .from("moderation_flags")
      .select("id, user_id")
      .eq("id", data.flagId)
      .single();
    if (flagError) throw new Error(flagError.message);

    const { error } = await supabase.rpc("review_flag", {
      p_flag_id: data.flagId,
      p_guilty: data.guilty,
    });
    if (error) throw new Error(error.message);

    if (data.guilty) {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      // Ban at the auth layer: revokes refresh tokens and blocks all future logins.
      await supabaseAdmin.auth.admin.updateUserById(flag.user_id, { ban_duration: "876000h" });
    }

    return { ok: true as const };
  });
