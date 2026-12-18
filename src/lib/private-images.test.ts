import { beforeEach, describe, expect, it, vi } from "vitest";

const storage = vi.hoisted(() => ({ download: vi.fn(), from: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { storage: { from: storage.from } },
}));
import { loadAvatar } from "./avatar";
import { resolveEventImage } from "./events";

beforeEach(() => {
  vi.clearAllMocks();
  storage.from.mockReturnValue({ download: storage.download });
});

describe("private images require authenticated storage downloads", () => {
  it("loads avatars as image bytes rather than signed links", async () => {
    const blob = new Blob(["avatar"], { type: "image/webp" });
    storage.download.mockResolvedValue({ data: blob, error: null });
    expect(await loadAvatar("avatars/student/photo.webp")).toBe(blob);
    expect(storage.from).toHaveBeenCalledWith("avatars");
    expect(storage.download).toHaveBeenCalledWith("student/photo.webp");
  });

  it("does not return cached avatar access when storage denies a download", async () => {
    storage.download.mockResolvedValue({ data: null, error: { message: "denied" } });
    await expect(loadAvatar("avatars/student/photo.webp")).rejects.toThrow(
      "Profile photo is unavailable.",
    );
  });

  it("loads private event artwork as bytes rather than signed links", async () => {
    const blob = new Blob(["art"], { type: "image/png" });
    storage.download.mockResolvedValue({ data: blob, error: null });
    expect(await resolveEventImage("event-art/admin/art.png")).toBe(blob);
    expect(storage.from).toHaveBeenCalledWith("event-art");
    expect(storage.download).toHaveBeenCalledWith("admin/art.png");
  });

  it("rejects revoked access to private event artwork", async () => {
    storage.download.mockResolvedValue({ data: null, error: { message: "denied" } });
    await expect(resolveEventImage("event-art/admin/art.png")).rejects.toThrow(
      "Event artwork is unavailable.",
    );
  });

  it("keeps bundled event artwork working without storage access", async () => {
    expect(await resolveEventImage("/events/garba.webp")).toBe("/events/garba.webp");
    expect(storage.download).not.toHaveBeenCalled();
  });
});
