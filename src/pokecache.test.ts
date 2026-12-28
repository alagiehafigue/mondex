import { expect, test, vi } from "vitest";
import { Cache } from "./pokecache.js";

test("add then get returns the same value", () => {
  const cache = new Cache(1000);
  cache.add("key1", "hello");
  expect(cache.get<string>("key1")).toBe("hello");
  cache.stopReapLoop();
});

test("reap deletes every expired entry, not just the first", () => {
  vi.useFakeTimers();
  const cache = new Cache(1000);
  try {
    cache.add("key1", "hello");
    cache.add("key2", "world");

    vi.advanceTimersByTime(2000);

    expect(cache.get<string>("key1")).toBeUndefined();
    expect(cache.get<string>("key2")).toBeUndefined();
  } finally {
    cache.stopReapLoop();
    vi.useRealTimers();
  }
});
