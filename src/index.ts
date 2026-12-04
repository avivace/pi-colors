import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Markdown } from "@earendil-works/pi-tui";
import { applyColoredText } from "./colorize.ts";

const ORIG_KEY = Symbol.for("pi-colors.orig");
const FN_KEY = Symbol.for("pi-colors.fn");

function installPatch(): void {
  const proto = Markdown.prototype as any;
  proto[FN_KEY] = applyColoredText;

  if (proto[ORIG_KEY]) return;

  const orig = proto.renderInlineTokens;
  if (typeof orig !== "function") return;

  proto[ORIG_KEY] = orig;
  proto.renderInlineTokens = function (tokens: any, styleContext: any) {
    const rendered = orig.call(this, tokens, styleContext);
    const fn = proto[FN_KEY];
    return typeof fn === "function" ? fn(rendered) : rendered;
  };
}

export default function (_pi: ExtensionAPI): void {
  installPatch();
}
