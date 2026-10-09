import { expect, test } from "vitest";
import { Cache } from "./pokecache.js";

test("add then get returns the same value", () => {
  const cache = new Cache(1000);
  cache.add("key1", "hello");
  expect(cache.get<string>("key1")).toBe("hello");
  cache.stopReapLoop();
});