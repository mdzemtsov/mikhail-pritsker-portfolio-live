import { describe, expect, it } from "vitest";
import { getRouteMeta, normalizePath, prerenderPaths, renderHead } from "./route-meta";
import { visibleNotes } from "@/content/field-notes";

// Tests run without VITE_PUBLIC_BUILD, i.e. the private prototype build.
describe("route metadata (prototype build)", () => {
  it("normalizes paths", () => {
    expect(normalizePath("/work/tempo/")).toBe("/work/tempo");
    expect(normalizePath("/#contact")).toBe("/");
    expect(normalizePath("")).toBe("/");
  });

  it("home has the required title and Person data", () => {
    const m = getRouteMeta("/");
    expect(m.title).toBe("Mikhail Pritsker | Real Estate Investment & Asset Management");
    expect(m.jsonLd.some((j) => j["@type"] === "Person")).toBe(true);
  });

  it("prototype builds are noindex everywhere", () => {
    for (const p of prerenderPaths()) expect(getRouteMeta(p).indexable).toBe(false);
  });

  it("unknown paths are a noindex 404", () => {
    const m = getRouteMeta("/nope");
    expect(m.indexable).toBe(false);
    expect(m.title).toMatch(/not found/i);
  });

  it("drafts are visible in the prototype and included in prerender paths", () => {
    expect(visibleNotes().length).toBeGreaterThan(0);
    expect(prerenderPaths()).toContain("/notes/what-is-the-lease-worth");
    const head = renderHead(getRouteMeta("/notes/what-is-the-lease-worth"));
    expect(head).toContain("noindex");
    expect(head).toContain("dateCreated");
  });

  it("head never contains a phone number and always has a canonical", () => {
    for (const p of [...prerenderPaths(), "/nope"]) {
      const head = renderHead(getRouteMeta(p));
      expect(head).not.toMatch(/tel:|786/);
      expect(head).toContain('<link rel="canonical"');
    }
  });
});
