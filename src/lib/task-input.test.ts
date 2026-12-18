import { describe, expect, it } from "vitest";
import { validateTaskInput, taskSaveErrorMessage } from "./task-input";

const post = {
  title: "Design help",
  description: null,
  category: "Gigs",
  compensation: "paid",
  reward: "100",
  expiresAt: null,
};

describe("safe task creation", () => {
  it("accepts both supported listing types", () => {
    for (const listingType of ["request", "offer"])
      expect(validateTaskInput({ ...post, listingType }).listingType).toBe(listingType);
  });
  it("rejects invalid listing types before saving", () => {
    expect(() => validateTaskInput({ ...post, listingType: "invalid" })).toThrow(
      "Check your post details",
    );
  });
  it("rejects malformed and invalid optional values", () => {
    for (const input of [
      null,
      { ...post, groupSize: 2.5 },
      { ...post, groupPref: "invalid" },
      { ...post, compensation: "invalid" },
      { ...post, expiresAt: "invalid" },
    ])
      expect(() => validateTaskInput(input)).toThrow("Check your post details");
  });
  it("does not reveal internal save errors", () => {
    expect(
      taskSaveErrorMessage({
        message:
          'new row for relation "tasks" violates check constraint "tasks_listing_type_check"',
      }),
    ).toBe("We couldn't save your post. Please try again.");
  });
  it("preserves the actionable active-post limit", () => {
    const message = "You already have 3 active tasks. Complete or cancel one first.";
    expect(taskSaveErrorMessage({ message })).toBe(message);
  });
});
