import { describe, expect, it } from "vitest";
import { getRouteMeta, normalizePath, prerenderPaths, renderHead } from "./route-meta";
import { visibleNotes } from "@/content/field-notes";

describe("route metadata (prototype build)", () => {
  it("normalizes paths", () => {
    expect(normalizePath("/work/tempo/")).toBe("/work/tempo");
    expect(normalizePath("/#contact")).toBe("/");
    expect(normalizePath("")).toBe("/");
  });

  it("home has the V2 title and Person data", () => {
    const m = getRouteMeta("/");
    expect(m.title).toBe("Mikhail Pritsker | Strategic counsel for real estate decisions");
    expect(m.jsonLd.some((j) => j["@type"] === "Person")).toBe(true);
  });

  it("prototype builds are noindex everywhere", () => {
    for (const p of [...prerenderPaths(), "/nope"]) expect(getRouteMeta(p).indexable).toBe(false);
  });

  it("old URLs redirect to their new place with a canonical", () => {
    const m = getRouteMeta("/work/tempo");
    expect(m.refreshTo).toContain("/#chapter-tempo");
    expect(m.canonicalPath).toBe("/");
    const head = renderHead(m);
    expect(head).toContain('http-equiv="refresh"');
    expect(head).toContain("noindex");
    expect(getRouteMeta("/notes/what-is-the-lease-worth").canonicalPath).toBe(
      "/notes/how-many-apartments-does-a-3000-ad-buy",
    );
  });

  it("the approved launch note uses its real publication date", () => {
    expect(prerenderPaths()).toContain("/notes/how-many-apartments-does-a-3000-ad-buy");
    const head = renderHead(getRouteMeta("/notes/how-many-apartments-does-a-3000-ad-buy"));
    expect(head).toContain("noindex");
    expect(head).toContain("datePublished");
    expect(head).not.toContain("dateCreated");
  });

  it("private drafts are listed but not prerendered as pages", () => {
    const drafts = visibleNotes().filter((n) => n.status === "draft");
    expect(drafts.length).toBe(2);
    for (const d of drafts) expect(prerenderPaths()).not.toContain(`/notes/${d.slug}`);
  });

  it("head never contains a phone number, removed claims or old titles", () => {
    for (const p of [...prerenderPaths(), "/nope"]) {
      const head = renderHead(getRouteMeta(p));
      expect(head).not.toMatch(/tel:|\b\d{3}[ .-]\d{3}[ .-]\d{4}\b/);
      expect(head).not.toMatch(/\$1B\+ total|30%|\bVP\b|availability/);
      expect(head).toContain("mdpritsker.com");
    }
  });
});
