import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { BOOKING_EMAIL, SESSIONS } from "../../../shared/sessions";

// The API functions inline the price catalog (Vercel runs each api/ file on its own).
// This test fails if the inlined copy drifts from shared/sessions.ts.
const root = path.resolve(import.meta.dirname, "../../..");
const files = ["api/checkout.ts", "api/book.ts"].map((f) => readFileSync(path.join(root, f), "utf8"));

describe("api price catalog", () => {
  for (const [i, src] of files.entries()) {
    it(`matches shared/sessions.ts (${["checkout", "book"][i]})`, () => {
      for (const s of SESSIONS) {
        const row = `${s.id}: { id: "${s.id}", name: "${s.name}", duration: "${s.duration}", price: ${s.price}, priceLabel: "${s.priceLabel}" }`;
        expect(src, s.id).toContain(row);
        expect(src, s.id).toMatch(row);
      }
      expect(src).toContain(`const BOOKING_EMAIL = "${BOOKING_EMAIL}"`);
      expect(src).not.toMatch(/from "\.\.\/shared\//);
    });
  }
});
