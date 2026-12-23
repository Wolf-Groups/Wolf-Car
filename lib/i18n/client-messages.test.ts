import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { clientMessages, SERVER_ONLY } from "./client-messages";

const SOURCES = ["app", "components", "features"];

function* files(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(full);
    else if (/\.tsx?$/.test(entry.name) && !/\.test\./.test(entry.name)) yield full;
  }
}

describe("messages sent to the browser", () => {
  it("leaves the server's texts out", () => {
    expect(clientMessages({ Legal: { a: "1" }, Common: { b: "2" } })).toEqual({ Common: { b: "2" } });
  });

  it("holds every namespace a component asks for in the browser", () => {
    const asked = SOURCES.flatMap((dir) => [...files(path.resolve(dir))]).flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/useTranslations\("(\w+)/g)].map((m) => ({ file, namespace: m[1] })),
    );
    expect(asked.length).toBeGreaterThan(50);
    expect(asked.filter((a) => (SERVER_ONLY as readonly string[]).includes(a.namespace))).toEqual([]);
  });
});
