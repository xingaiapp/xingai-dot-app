import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { seriesGroups } from "../app/data/series";

describe("series thumbnails", () => {
  const thumbs = seriesGroups.flatMap((g) => g.series).flatMap((s) => (s.thumb ? [s.thumb] : []));

  it("uses only YouTube thumbnails or files in public/series", () => {
    for (const src of thumbs) {
      if (src.startsWith("/series/")) expect(existsSync(join(__dirname, "../public", src)), src).toBe(true);
      else expect(src).toMatch(/^https:\/\/i\.ytimg\.com\/vi\/[\w-]{11}\/maxresdefault\.jpg$/);
    }
  });
});
