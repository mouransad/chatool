import { cva } from "class-variance-authority";

import { AVATAR_SHAPES } from "../avatar/avatar.variants";
import {
  AVATAR_DIMENSIONS,
  AVATAR_FOCUS,
  AVATAR_SIZES,
  AVATAR_TARGET,
} from "../config";

export const avatarGroupVariants = cva(
  [
    "m-0 p-0 relative isolate inline-flex max-w-full list-none items-center align-middle",
    AVATAR_DIMENSIONS,
  ],
  {
    variants: {
      size: AVATAR_SIZES,
      shape: AVATAR_SHAPES,
      layout: {
        stack:
          "flex-nowrap [--avatar-separator-color:var(--md-comp-avatar-group-separator-color,var(--md-sys-color-surface))] [--avatar-separator-width:var(--md-comp-avatar-group-separator-width,2px)]",
        row: "flex-wrap gap-[var(--md-comp-avatar-group-gap,0.5rem)] [--avatar-separator-color:transparent] [--avatar-separator-width:0px]",
      },
    },
    defaultVariants: { size: "m", shape: "round", layout: "stack" },
  },
);

export const STACK_ITEM =
  "not-first:ms-[calc(0px_-_clamp(0px,var(--md-comp-avatar-group-overlap,calc(var(--avatar-diameter)*0.2)),calc(var(--avatar-diameter)*0.5)))] [z-index:var(--avatar-group-order)] focus-within:z-[2147483647]";

export const OVERFLOW_TRIGGER = [
  "inline-grid cursor-pointer place-items-center rounded-full text-inherit no-underline aria-disabled:cursor-default",
  AVATAR_TARGET,
  AVATAR_FOCUS,
  "[&:is(:hover,:focus-visible,:active):not(:disabled,[aria-disabled=true])]:[--avatar-counter-state:var(--md-sys-color-surface-container-high)] disabled:cursor-default disabled:opacity-(--md-sys-state-disabled-opacity)",
].join(" ");
