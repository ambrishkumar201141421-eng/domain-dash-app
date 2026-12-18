import { describe, expect, it } from "vitest";
import {
  authErrorMessage,
  checkRecoverySession,
  hasRecoveryLink,
  isStrongPassword,
} from "./auth-flow";

describe("auth flow", () => {
  it("shares the password requirements between signup and reset", () => {
    expect(isStrongPassword("Campus123!")).toBe(true);
    for (const password of ["Ca1!", "campus123!", "CAMPUS123!", "CampusAb!", "Campus123"]) {
      expect(isStrongPassword(password)).toBe(false);
    }
  });
  it("recognizes recovery callbacks but not ordinary sign-in", () => {
    expect(hasRecoveryLink("#type=recovery&access_token=test&refresh_token=test", "")).toBe(true);
    expect(hasRecoveryLink("", "?code=test")).toBe(false);
    expect(hasRecoveryLink("#type=recovery", "")).toBe(false);
    expect(hasRecoveryLink("#type=recovery&access_token=test", "")).toBe(false);
    expect(hasRecoveryLink("#type=signup", "")).toBe(false);
    expect(hasRecoveryLink("#type=recovery&error=expired", "")).toBe(false);
  });
  it("awaits initialization before reading the recovery session", async () => {
    let finish!: (value: { error: null }) => void;
    let sessionRead = false;
    const initialization = new Promise<{ error: null }>((resolve) => {
      finish = resolve;
    });
    const pending = checkRecoverySession(
      true,
      () => initialization,
      async () => {
        sessionRead = true;
        return { data: { session: {} }, error: null };
      },
    );
    await Promise.resolve();
    expect(sessionRead).toBe(false);
    finish({ error: null });
    expect(await pending).toBe("ready");
    expect(sessionRead).toBe(true);
  });
  it("does not accept an existing session after a failed recovery link", async () => {
    expect(
      await checkRecoverySession(
        true,
        async () => ({ error: new Error("expired") }),
        async () => ({ data: { session: {} }, error: null }),
      ),
    ).toBe("invalid");
  });
  it("does not accept an ordinary signed-in session as recovery", async () => {
    expect(
      await checkRecoverySession(
        false,
        async () => ({ error: null }),
        async () => ({ data: { session: {} }, error: null }),
      ),
    ).toBe("invalid");
  });
  it("handles missing sessions and connection failures", async () => {
    expect(
      await checkRecoverySession(
        true,
        async () => ({ error: null }),
        async () => ({ data: { session: null }, error: null }),
      ),
    ).toBe("invalid");
    expect(
      await checkRecoverySession(
        true,
        async () => {
          throw new TypeError("offline");
        },
        async () => ({ data: { session: {} }, error: null }),
      ),
    ).toBe("invalid");
  });
  it("shows safe auth guidance without provider details", () => {
    expect(authErrorMessage({ code: "invalid_credentials" })).toContain(
      "email or password is incorrect",
    );
    expect(authErrorMessage({ code: "email_not_confirmed" })).toContain(
      "Confirm your college email",
    );
    expect(authErrorMessage({ status: 429 })).toContain("Too many requests");
    expect(authErrorMessage(new TypeError("secret provider details"))).toContain(
      "Unable to connect",
    );
    expect(authErrorMessage(new Error("secret provider details"))).toBe(
      "We couldn't complete this request. Please try again.",
    );
  });
});
