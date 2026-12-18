import { z } from "zod";
import { SUBCATEGORIES, rewardRequired } from "./campus";

const schema = z.object({
  title: z.string().trim().min(1),
  description: z.string().nullable(),
  category: z.enum(["Hustle", "Playground", "Lounge", "Gigs"]),
  reward: z.string(),
  expiresAt: z.string().datetime({ offset: true }).nullable(),
  subcategory: z.string().nullable().optional(),
  listingType: z.enum(["request", "offer"]).nullable().optional(),
  compensation: z.enum(["paid", "unpaid", "exchange"]).nullable().optional(),
  groupPref: z.enum(["partner", "group", "either"]).nullable().optional(),
  groupSize: z.number().int().min(2).max(50).nullable().optional(),
  plannedFor: z.string().datetime({ offset: true }).nullable().optional(),
  locationNote: z.string().max(80).nullable().optional(),
});

export function validateTaskInput(input: unknown) {
  const result = schema.safeParse(input);
  if (!result.success) throw new Error("Check your post details and try again.");
  const data = result.data;
  if (data.category === "Gigs" && !data.compensation)
    throw new Error("Choose paid, unpaid or skill exchange");
  if (rewardRequired(data.category, data.compensation) && !data.reward.trim())
    throw new Error("Add the reward or what you offer in return");
  if (data.subcategory && !SUBCATEGORIES[data.category].includes(data.subcategory))
    throw new Error("Pick a type from the list");
  return data;
}

export function taskSaveErrorMessage(error: { message: string }): string {
  const limit = "You already have 3 active tasks. Complete or cancel one first.";
  return error.message === limit ? limit : "We couldn't save your post. Please try again.";
}
