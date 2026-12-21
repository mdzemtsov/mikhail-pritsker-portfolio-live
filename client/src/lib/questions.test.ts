import { describe, expect, it } from "vitest";
import { QUESTIONS, Q1_EXAMPLE, leadsNeeded, moveInsNeeded, questionFromHash } from "./questions";

describe("the second question", () => {
  it("has three questions with permanent ids", () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(["q-01", "q-02", "q-03"]);
  });

  it("has all seven response branches", () => {
    expect(QUESTIONS.reduce((n, q) => n + q.options.length, 0)).toBe(7);
  });

  it("22 move-ins and 440 leads for the illustrative ad-budget case", () => {
    const moveIns = moveInsNeeded(Q1_EXAMPLE.netTarget, Q1_EXAMPLE.moveOuts);
    expect(moveIns).toBe(22);
    expect(leadsNeeded(moveIns, Q1_EXAMPLE.rate)).toBe(440);
    expect(moveIns * 20).toBe(440);
  });

  it("resolves hashes, defaulting to 01", () => {
    expect(questionFromHash("")).toBe(0);
    expect(questionFromHash("#q-03")).toBe(2);
    expect(questionFromHash("#nope")).toBe(0);
  });
});
