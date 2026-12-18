import { describe, expect, it } from "vitest";
import { jsonLdText } from "./jsonld";

describe("#378: jsonLdText", () => {
  it("cannot end the script tag, and parses back to the same value", () => {
    const data = { name: "Team </script><script>alert(1)</script> & co", line: "a\u2028b" };
    const text = jsonLdText(data);
    expect(text).not.toMatch(/[<>&\u2028]/);
    expect(JSON.parse(text)).toEqual(data);
  });
});
