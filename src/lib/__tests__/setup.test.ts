import { describe, expect, it } from "vitest";
import { isDatabaseConfigured } from "@/lib/db";

describe("Setup dasar STP2KI", () => {
  it("mendeteksi status konfigurasi DATABASE_URL dengan aman", () => {
    const previous = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    expect(isDatabaseConfigured()).toBe(false);

    process.env.DATABASE_URL = "postgres://user:pass@localhost:5432/db";
    expect(isDatabaseConfigured()).toBe(true);

    if (previous === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = previous;
    }
  });
});
