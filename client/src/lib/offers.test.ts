import { describe, expect, it } from "vitest";
import { OFFERS, QUESTION_INVITE, NOTE_INVITE, buildDraft } from "./offers";
import { QUESTIONS } from "./questions";

describe("V2B offers", () => {
  it("has the two approved formats", () => {
    expect(OFFERS.map((o) => o.id)).toEqual(["advisory", "mentoring"]);
    expect(OFFERS.map((o) => o.cta)).toEqual(["Discuss a decision", "Ask about mentoring"]);
  });

  it("every interactive question has an invitation to the right offer", () => {
    for (const q of QUESTIONS) expect(QUESTION_INVITE[q.id]?.offer).toBeTruthy();
    expect(QUESTION_INVITE["q-03"].offer).toBe("mentoring");
  });

  it("drafts contain subject, context and question", () => {
    for (const o of OFFERS) {
      const d = buildDraft(o);
      expect(d).toMatch(/^Subject: /);
      expect(d).toContain("Context:");
      expect(d).toContain("Question:");
    }
    expect(Object.keys(NOTE_INVITE)).toEqual(["advisory", "mentoring"]);
  });

  it("no prices or payment language", () => {
    const all = JSON.stringify({ OFFERS, QUESTION_INVITE, NOTE_INVITE });
    expect(all).not.toMatch(/\$\d|price|fee|payment|invoice|per hour|consultation fee/i);
  });
});
