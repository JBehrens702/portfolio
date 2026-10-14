import { describe, expect, it } from "vitest";
import { authorizedParties, isOwnerArea } from "./owner-area";

describe("authorizedParties", () => {
  it("accepts only the site's own address on Production", () => {
    expect(authorizedParties({ VERCEL_ENV: "production" })).toEqual(["https://www.jonathanbehrens.space"]);
  });

  it("sets no list for previews and local work, which run on other hosts", () => {
    expect(authorizedParties({ VERCEL_ENV: "preview" })).toBeUndefined();
    expect(authorizedParties({ VERCEL_ENV: "development" })).toBeUndefined();
    expect(authorizedParties({})).toBeUndefined();
  });
});

describe("isOwnerArea", () => {
  it("covers the admin, preview, and admin API paths, but not the sign-in page or look-alikes", () => {
    for (const path of ["/admin", "/admin/labels", "/preview", "/preview/experiences/x", "/api/admin/upload"]) {
      expect(isOwnerArea(path)).toBe(true);
    }
    for (const path of ["/", "/sign-in", "/administrator", "/previews", "/api/other"]) {
      expect(isOwnerArea(path)).toBe(false);
    }
  });
});
