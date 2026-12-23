import { describe, expect, it } from "vitest";
import { pageMetadata } from "./seo";

describe("pageMetadata", () => {
  it("points each language at itself, at the other one and at the default", () => {
    const meta = pageMetadata({ locale: "en", path: "/products/jetour-t2", title: "Jetour T2" });
    expect(meta.alternates).toEqual({
      canonical: "https://wolfcar.qa/en/products/jetour-t2",
      languages: {
        ar: "https://wolfcar.qa/ar/products/jetour-t2",
        en: "https://wolfcar.qa/en/products/jetour-t2",
        "x-default": "https://wolfcar.qa/ar/products/jetour-t2",
      },
    });
    expect(meta.openGraph).toMatchObject({ url: "https://wolfcar.qa/en/products/jetour-t2", locale: "en_QA" });
    expect(meta.robots).toBeUndefined();
  });

  it("gives the home page an address without a trailing slash", () => {
    expect(pageMetadata({ locale: "ar", path: "", title: "وولف كار" }).alternates?.canonical).toBe("https://wolfcar.qa/ar");
  });

  it("keeps a repeated page out of search results but follows its links", () => {
    expect(pageMetadata({ locale: "ar", path: "/products/xpel", title: "XPEL", index: false }).robots).toEqual({ index: false, follow: true });
  });
});
