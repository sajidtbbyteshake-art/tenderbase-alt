import type { ReactNode } from "react";

/** Splits a heading so its key ending renders in brand teal; text is unchanged. */
export function dual(text: ReactNode): ReactNode {
  if (typeof text !== "string") return text;
  const colon = text.search(/[:—–?]\s/);
  if (colon > 0 && colon < text.length - 4) {
    return <>{text.slice(0, colon + 2)}<span className="tb-accent">{text.slice(colon + 2)}</span></>;
  }
  const words = text.split(" ");
  if (words.length < 3) return text;
  const n = words.length >= 7 ? 3 : 2;
  return <>{words.slice(0, -n).join(" ")} <span className="tb-accent">{words.slice(-n).join(" ")}</span></>;
}
