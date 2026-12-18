import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { GraduationCap, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { isCollegeEmail, domainOf } from "@/lib/campus";
import { authErrorMessage, isStrongPassword } from "@/lib/auth-flow";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { mode?: "signin" | "signup" } =>
    search["mode"] === "signin" || search["mode"] === "signup" ? { mode: search["mode"] } : {},
  head: () => ({
    meta: [
      { title: "Sign in with your college email — Campus Hustle" },
      {
        name: "description",
        content:
          "Join your campus marketplace with your official college email and start swapping errands, games and hangouts.",
      },
      { property: "og:title", content: "Sign in with your college email — Campus Hustle" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      {
        property: "og:description",
        content: "Campus-only sign in for Campus Hustle. Verified .edu and .ac.in students only.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [mode, setMode] = useState<"signin" | "signup">(search.mode ?? "signup");
  useEffect(() => {
    setMode(search.mode ?? "signup");
  }, [search.mode]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [exists, setExists] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [confirmationSent, setConfirmationSent] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/", replace: true });
    });
  }, [navigate]);

  const domain = domainOf(email);
  const domainOk = isCollegeEmail(email);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setFailure(null);
    setConfirmationSent(false);
    if (!domainOk) {
      setFailure("Use your official college email. Check the spelling of the domain after @.");
      return;
    }
    if (mode === "signup" && !isStrongPassword(password)) {
      setFailure(
        "Use at least 8 characters, with uppercase, lowercase, a number and a special character.",
      );
      return;
    }
    setBusy(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      setExists(false);
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: name.trim() },
          },
        });
        if (error) {
          if (/already|registered|exists/i.test(error.message)) {
            setExists(true);
            return;
          }
          throw error;
        }
        // Existing confirmed account: auth returns a user with no identities and creates nothing.
        if (data.user && (data.user.identities?.length ?? 0) === 0) {
          setExists(true);
          return;
        }
        if (!data.session) {
          setConfirmationSent(true);
        } else {
          navigate({ to: "/", replace: true });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) throw error;
        navigate({ to: "/", replace: true });
      }
    } catch (err) {
      setFailure(authErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-8 sm:max-w-lg sm:px-6 sm:py-12">
      <Link to="/welcome" className="mb-6 text-center text-sm font-semibold text-primary">
        Discover Campus Hustle
      </Link>
      <div className="mb-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary/15 text-primary">
          <GraduationCap className="size-7" />
        </span>
        <h1 className="mt-4 text-3xl font-bold">Campus Hustle</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your campus, your crew. Errands, games and hangouts — only with verified students from
          your college.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-5 sm:p-8">
        <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-surface p-1">
          {(["signup", "signin"] as const).map((m) => (
            <button
              key={m}
              type="button"
              disabled={busy}
              onClick={() => {
                setMode(m);
                setExists(false);
                setFailure(null);
                setConfirmationSent(false);
              }}
              className={
                "rounded-lg py-2 text-sm font-semibold transition-colors " +
                (mode === m
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground")
              }
            >
              {m === "signup" ? "College sign up" : "Log in"}
            </button>
          ))}
        </div>

        {exists && mode === "signup" ? (
          <div className="mb-4 rounded-xl border border-urgent/40 bg-urgent/10 p-3 text-sm">
            <p>
              An account with this email already exists. Please log in or reset your password if
              you've forgotten it.
            </p>
            <div className="mt-2 flex gap-4 font-semibold text-primary">
              <button
                type="button"
                onClick={() => {
                  setMode("signin");
                  setExists(false);
                }}
              >
                Log In
              </button>
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>
          </div>
        ) : null}
        {confirmationSent ? (
          <p role="status" className="mb-4 text-sm text-primary">
            Check your college inbox and spam folder for the confirmation link before logging in.
          </p>
        ) : null}
        <form onSubmit={submit} className="space-y-4">
          {mode === "signup" ? (
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ananya Sharma"
                required
                maxLength={60}
              />
            </div>
          ) : null}

          <div className="space-y-1.5">
            <Label htmlFor="email">College email</Label>
            <Input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@nit.ac.in"
              required
            />
            {email.length > 3 ? (
              <p className={"text-xs " + (domainOk ? "text-primary" : "text-urgent")}>
                {domainOk
                  ? `Campus detected: ${domain}`
                  : "Only official college addresses (.edu, .ac.in, .edu.in …) work here."}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
              minLength={mode === "signup" ? 8 : undefined}
              required
            />
            {mode === "signup" ? (
              <p className="text-xs text-muted-foreground">
                Use uppercase, lowercase, a number and a special character.
              </p>
            ) : null}
            {mode === "signin" ? (
              <Link
                to="/forgot-password"
                className="block pt-1 text-right text-xs font-semibold text-primary"
              >
                Forgot Password?
              </Link>
            ) : null}
          </div>

          {failure ? (
            <p role="alert" className="text-sm text-destructive">
              {failure}
            </p>
          ) : null}
          <Button type="submit" className="w-full" size="lg" disabled={busy}>
            {busy ? <Loader2 className="size-4 animate-spin" /> : null}
            {mode === "signup" ? "Create campus account" : "Log in"}
          </Button>
        </form>
      </div>

      <p className="mt-6 text-center text-xs text-muted-foreground">
        By continuing you agree to keep it friendly and campus-only.{" "}
        <Link to="/login" className="text-primary">
          Campus Hustle
        </Link>
      </p>
    </main>
  );
}
