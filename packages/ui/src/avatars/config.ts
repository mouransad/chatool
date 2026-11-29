// The default mirrors the Material Web list avatar. Group defaults inherit
// through CSS, so they work with Server Components and custom item wrappers.
export const AVATAR_DIMENSIONS =
  "[--avatar-diameter:var(--md-comp-avatar-size,var(--avatar-size,2.5rem))]";

export const AVATAR_SIZES = {
  xs: "[--avatar-size:1.5rem] [--avatar-text-size:var(--md-sys-typescale-label-small-size)]",
  s: "[--avatar-size:2rem] [--avatar-text-size:var(--md-sys-typescale-label-medium-size)]",
  m: "[--avatar-size:2.5rem] [--avatar-text-size:var(--md-sys-typescale-title-medium-size)]",
  l: "[--avatar-size:3.5rem] [--avatar-text-size:var(--md-sys-typescale-title-large-size)]",
  xl: "[--avatar-size:5rem] [--avatar-text-size:var(--md-sys-typescale-headline-small-size)]",
};

export const AVATAR_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--md-comp-avatar-focus-color,var(--md-sys-color-secondary))] forced-colors:focus-visible:outline-[color:Highlight]";

export const AVATAR_TARGET =
  "min-h-[var(--md-comp-avatar-target-size,max(48px,3rem))] min-w-[var(--md-comp-avatar-target-size,max(48px,3rem))]";

export const AVATAR_PAINT_IN_FORCED_COLORS =
  "forced-colors:forced-color-adjust-none forced-colors:bg-[color:CanvasText] forced-colors:text-[color:Canvas]";
