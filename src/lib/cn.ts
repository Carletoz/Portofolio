import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/* Custom tokens MUST be registered or tailwind-merge misclassifies them.
   Failure mode: `text-display` falls through the font-size validators into
   the `text-color` group, so cn("text-display", "text-ink") DROPS the size.
   Literal group members beat validators in tailwind-merge's resolution. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h2", "h3", "body", "eyebrow"] }],
      "text-color": [{
        text: ["ink", "ink-muted", "ink-subtle", "hairline", "danger",
               "primary", "primary-soft", "primary-deep",
               "secondary", "secondary-mid", "secondary-deep",
               "surface-0", "surface-1", "surface-2", "surface-3"],
      }],
      rounded: [{ rounded: ["card", "panel"] }],
      shadow: [{ shadow: ["elevated", "glow-primary", "glow-secondary"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
