import { describe, it, expect } from "vitest";
import { NameSchema, parseUser } from "../src/parsers/index";

describe("parser", () => {
  it("parses a non-empty string", () => {
    expect(NameSchema.parse("ada")).toBe("ada");
  });

  it("rejects an empty string", () => {
    expect(() => NameSchema.parse("")).toThrow();
  });

  it("returns validation messages", () => {
    expect(parseUser({ name: "" })).toEqual({
      ok: false,
      messages: ["name must not be empty"],
    });
  });
});
