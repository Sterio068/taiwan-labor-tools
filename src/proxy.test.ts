import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { hasBackslash, proxy } from "./proxy";

describe("proxy backslash guard", () => {
  it("detects encoded and raw backslashes", () => {
    expect(hasBackslash("/articles%5C")).toBe(true);
    expect(hasBackslash("/articles%5c%5c%5c")).toBe(true);
    expect(hasBackslash("/articles\\")).toBe(true);
    expect(hasBackslash("/articles")).toBe(false);
    expect(hasBackslash("/tools/salary")).toBe(false);
  });

  it("rewrites backslash URLs to a not-found path", () => {
    const res = proxy(new NextRequest("https://twlabor.org/articles%5C%5C%5C"));
    expect(res.headers.get("x-middleware-rewrite")).toContain("/__invalid-path__");
  });

  it("passes normal URLs through", () => {
    const res = proxy(new NextRequest("https://twlabor.org/articles"));
    expect(res.headers.get("x-middleware-rewrite")).toBeNull();
  });
});
