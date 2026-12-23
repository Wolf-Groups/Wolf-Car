import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { carShareImage, SHARED_PICTURES } from "./share-images";

describe("pictures for shared links", () => {
  it("names exactly the files that exist", () => {
    const files = readdirSync(path.resolve("public/assets/share")).map((f) => `/assets/share/${f}`);
    expect([...SHARED_PICTURES].sort()).toEqual(files.sort());
  });

  it("leaves a car without a picture to the default one", () => {
    expect(carShareImage("jetour-t2", "Jetour T2")).toEqual({ url: "/assets/share/jetour-t2.jpg", alt: "Jetour T2" });
    expect(carShareImage("tesla", "Tesla")).toBeUndefined();
  });
});
