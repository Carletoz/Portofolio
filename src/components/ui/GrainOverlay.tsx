import { cn } from "../../lib/cn";

/* Built as a plain TS string (not a raw JSX attribute) so the inner literal
   double quotes around url("...") can be escaped normally. The SVG itself
   uses single quotes for its own attributes, so the url() wrapper needs no
   further escaping once it's out of JSX's own attribute-quoting context.
   Encoding rules that WILL break this if missed: `<` -> %3C, `>` -> %3E,
   `#` -> %23, and `100%` -> `100%25` (a bare `%` terminates the data URI). */
const GRAIN_BACKGROUND =
  "[background-image:url(\"data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='200'%20height='200'%3E%3Cfilter%20id='n'%3E%3CfeTurbulence%20type='fractalNoise'%20baseFrequency='0.85'%20numOctaves='4'%20stitchTiles='stitch'/%3E%3CfeColorMatrix%20type='saturate'%20values='0'/%3E%3C/filter%3E%3Crect%20width='100%25'%20height='100%25'%20filter='url(%23n)'/%3E%3C/svg%3E\")]";

export default function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed inset-0 z-[60] opacity-[0.045] [background-size:200px_200px]",
        GRAIN_BACKGROUND,
      )}
    />
  );
}
