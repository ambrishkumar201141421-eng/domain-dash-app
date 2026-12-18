export const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { label: "One number", test: (p: string) => /\d/.test(p) },
  { label: "One special character", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export function isStrongPassword(password: string) {
  return PASSWORD_RULES.every((rule) => rule.test(password));
}

export function authErrorMessage(error: unknown) {
  const details = error && typeof error === "object" ? error : {};
  const code = "code" in details ? details.code : undefined;
  const status = "status" in details ? details.status : undefined;
  if (status === 0 || error instanceof TypeError)
    return "Unable to connect. Check your internet connection and try again.";
  if (status === 429) return "Too many requests. Please wait a few minutes and try again.";
  if (code === "invalid_credentials")
    return "The email or password is incorrect. Try again or reset your password.";
  if (code === "email_not_confirmed")
    return "Confirm your college email using the link in your inbox before logging in.";
  if (code === "email_address_invalid" || code === "email_address_not_authorized")
    return "This email address cannot receive mail. Check the spelling and use your official college email.";
  if (code === "same_password") return "Choose a password different from your current password.";
  if (code === "weak_password")
    return "Use at least 8 characters, with uppercase, lowercase, a number and a special character.";
  return "We couldn't complete this request. Please try again.";
}

export function hasRecoveryLink(hash: string, search: string) {
  const hashParams = new URLSearchParams(hash.replace(/^#/, ""));
  const query = new URLSearchParams(search.replace(/^\?/, ""));
  if (hashParams.has("error") || query.has("error")) return false;
  // A bare marker must not reuse an ordinary signed-in session. Code callbacks
  // become ready only through the verified PASSWORD_RECOVERY event.
  return (
    hashParams.get("type") === "recovery" &&
    !!hashParams.get("access_token") &&
    !!hashParams.get("refresh_token")
  );
}

export async function checkRecoverySession(
  recoveryLink: boolean,
  initialize: () => Promise<{ error: unknown }>,
  getSession: () => Promise<{ data: { session: unknown }; error: unknown }>,
): Promise<"ready" | "invalid"> {
  if (!recoveryLink) return "invalid";
  try {
    // Initialization consumes the URL; await it instead of guessing a deadline.
    const initialized = await initialize();
    if (initialized.error) return "invalid";
    const result = await getSession();
    return !result.error && result.data.session ? "ready" : "invalid";
  } catch {
    return "invalid";
  }
}
