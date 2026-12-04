import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { applyColoredText, parseColorSpec, wrapFg } from "../src/colorize.ts";

describe("parseColorSpec", () => {
  it("parses named colors case-insensitively", () => {
    assert.deepEqual(parseColorSpec("orange"), [255, 140, 0]);
    assert.deepEqual(parseColorSpec("GREEN"), [34, 197, 94]);
    assert.deepEqual(parseColorSpec("grey"), [156, 163, 175]);
  });

  it("parses 6-digit and 3-digit hex colors", () => {
    assert.deepEqual(parseColorSpec("#FF8C00"), [255, 140, 0]);
    assert.deepEqual(parseColorSpec("#f80"), [255, 136, 0]);
  });

  it("returns null for unknown or malformed specs", () => {
    assert.equal(parseColorSpec("chartreuse"), null);
    assert.equal(parseColorSpec("#12345"), null);
    assert.equal(parseColorSpec("123456"), null);
  });
});

describe("applyColoredText", () => {
  it("renders named color tags with fg-only ANSI reset", () => {
    assert.equal(
      applyColoredText("[color=orange][WORKAROUND][/color]"),
      wrapFg([255, 140, 0], "[WORKAROUND]")
    );
  });

  it("renders hex color tags", () => {
    assert.equal(
      applyColoredText("[color=#22C55E]PASS[/color] and [color=#f00]FAIL[/color]"),
      `${wrapFg([34, 197, 94], "PASS")} and ${wrapFg([255, 0, 0], "FAIL")}`
    );
  });

  it("leaves unknown color tags untouched", () => {
    assert.equal(
      applyColoredText("[color=notacolor]hello[/color]"),
      "[color=notacolor]hello[/color]"
    );
  });

  it("tolerates an inline swatch prefix from pi-color-preview", () => {
    const withSwatch = "[color=\x1b[48;2;255;140;0m  \x1b[0m #FF8C00]note[/color]";
    assert.equal(applyColoredText(withSwatch), wrapFg([255, 140, 0], "note"));
  });

  it("preserves surrounding text and multiple tags on one line", () => {
    const input = "Status: [color=green]OK[/color] / [color=red]ERR[/color]!";
    const expected = `Status: ${wrapFg([34, 197, 94], "OK")} / ${wrapFg([239, 68, 68], "ERR")}!`;
    assert.equal(applyColoredText(input), expected);
  });
});
