import { describe, expect, it } from "vitest";
import { requestPasswordReset } from "./password-reset";

describe("password reset feedback", () => {
  it("shows success only when the request is accepted", async () => {
    expect(await requestPasswordReset(async () => ({ error: null }))).toEqual({ ok: true });
  });
  it("does not show success for a rejected email", async () => {
    expect(await requestPasswordReset(async () => ({ error: { status: 400, code: "email_address_invalid" } })))
      .toEqual({ ok: false, message: "This email address cannot receive a reset link. Check the spelling and use your registered college email." });
  });
  it("keeps rate limit guidance", async () => {
    expect(await requestPasswordReset(async () => ({ error: { status: 429 } })))
      .toEqual({ ok: false, message: "Too many requests. Please wait a few minutes and try again." });
  });
  it("does not reveal account existence for other errors", async () => {
    expect(await requestPasswordReset(async () => ({ error: { status: 400, code: "user_not_found" } })))
      .toEqual({ ok: false, message: "We couldn't request a reset link. Check your registered college email and try again later." });
  });
  it("handles network failures without a success state", async () => {
    expect(await requestPasswordReset(async () => { throw new Error("offline"); }))
      .toEqual({ ok: false, message: "Unable to connect. Check your internet connection and try again." });
  });
  it("handles network failures returned by the email client", async () => {
    expect(await requestPasswordReset(async () => ({ error: { status: 0 } })))
      .toEqual({ ok: false, message: "Unable to connect. Check your internet connection and try again." });
  });
});