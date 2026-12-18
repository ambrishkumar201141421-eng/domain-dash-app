type ResetError = { status?: number | undefined; code?: string | undefined };

export function passwordResetErrorMessage(error: ResetError): string {
  if (error.status === 0) {
    return "Unable to connect. Check your internet connection and try again.";
  }
  if (error.status === 429) {
    return "Too many requests. Please wait a few minutes and try again.";
  }
  if (error.code === "email_address_invalid" || error.code === "email_address_not_authorized") {
    return "This email address cannot receive a reset link. Check the spelling and use your registered college email.";
  }
  // Never expose provider details or whether an account exists.
  return "We couldn't request a reset link. Check your registered college email and try again later.";
}

export async function requestPasswordReset(
  send: () => Promise<{ error: ResetError | null }>,
): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const { error } = await send();
    return error ? { ok: false, message: passwordResetErrorMessage(error) } : { ok: true };
  } catch {
    return { ok: false, message: "Unable to connect. Check your internet connection and try again." };
  }
}