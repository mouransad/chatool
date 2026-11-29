import { cva } from "class-variance-authority";

import {
  AVATAR_DIMENSIONS,
  AVATAR_FOCUS,
  AVATAR_SIZES,
  AVATAR_TARGET,
} from "../config";

export const AVATAR_SHAPES = {
  round:
    "[--avatar-corner:var(--md-sys-shape-corner-full)] [--avatar-clip:none]",
  square:
    "[--avatar-corner:min(var(--md-sys-shape-corner-medium),26%)] [--avatar-clip:none]",
  // Normalized cubics from Compose MaterialShapes.Cookie4Sided and Sunny.
  // Keep these literal so Tailwind can extract them without a runtime path engine.
  cookie:
    "[--avatar-corner:var(--md-sys-shape-corner-full)] [--avatar-clip:shape(from_87.14%_87.08%,curve_to_62.2%_91.86%_with_81.05%_93.18%_/_71.59%_95.91%,line_to_58.12%_90.1%,curve_to_41.92%_90.11%_with_52.95%_87.87%_/_47.09%_87.87%,line_to_37.89%_91.86%,curve_to_8.16%_62.18%_with_19.11%_100%_/_0.05%_80.97%,line_to_9.92%_58.1%,curve_to_9.9%_41.9%_with_12.15%_52.93%_/_12.14%_47.07%,line_to_8.16%_37.87%,curve_to_37.83%_8.14%_with_0.02%_19.09%_/_19.04%_0.03%,line_to_41.91%_9.9%,curve_to_58.11%_9.89%_with_47.08%_12.13%_/_52.95%_12.13%,line_to_62.15%_8.14%,curve_to_91.88%_37.82%_with_80.93%_0%_/_99.98%_19.03%,line_to_90.12%_41.9%,curve_to_90.13%_58.1%_with_87.88%_47.07%_/_87.89%_52.93%,line_to_91.88%_62.13%,curve_to_87.14%_87.08%_with_95.95%_71.52%_/_93.22%_80.98%,close)] supports-[clip-path:shape(from_0_0,line_to_100%_0,close)]:[--avatar-corner:0px]",
  sunny:
    "[--avatar-corner:var(--md-sys-shape-corner-full)] [--avatar-clip:shape(from_99.69%_50%,curve_to_97.83%_55.04%_with_99.69%_51.79%_/_99.07%_53.59%,line_to_90.24%_63.95%,curve_to_88.41%_68.37%_with_89.18%_65.19%_/_88.54%_66.74%,line_to_87.48%_80.04%,curve_to_80.35%_87.17%_with_87.18%_83.84%_/_84.15%_86.87%,line_to_68.68%_88.1%,curve_to_64.26%_89.93%_with_67.05%_88.23%_/_65.5%_88.87%,line_to_55.35%_97.52%,curve_to_45.27%_97.52%_with_52.45%_100%_/_48.17%_100%,line_to_36.36%_89.93%,curve_to_31.94%_88.1%_with_35.11%_88.87%_/_33.57%_88.23%,line_to_20.27%_87.17%,curve_to_13.14%_80.04%_with_16.46%_86.87%_/_13.44%_83.84%,line_to_12.21%_68.37%,curve_to_10.38%_63.95%_with_12.08%_66.74%_/_11.44%_65.19%,line_to_2.79%_55.04%,curve_to_2.79%_44.96%_with_0.31%_52.14%_/_0.31%_47.86%,line_to_10.38%_36.05%,curve_to_12.21%_31.63%_with_11.44%_34.81%_/_12.08%_33.26%,line_to_13.14%_19.96%,curve_to_20.27%_12.83%_with_13.44%_16.16%_/_16.46%_13.13%,line_to_31.94%_11.9%,curve_to_36.36%_10.07%_with_33.57%_11.77%_/_35.11%_11.13%,line_to_45.27%_2.48%,curve_to_55.35%_2.48%_with_48.17%_0%_/_52.45%_0%,line_to_64.26%_10.07%,curve_to_68.68%_11.9%_with_65.5%_11.13%_/_67.05%_11.77%,line_to_80.35%_12.83%,curve_to_87.48%_19.96%_with_84.15%_13.13%_/_87.18%_16.16%,line_to_88.41%_31.63%,curve_to_90.24%_36.05%_with_88.54%_33.26%_/_89.18%_34.81%,line_to_97.83%_44.96%,curve_to_99.69%_50%_with_99.07%_46.41%_/_99.69%_48.21%,close)] supports-[clip-path:shape(from_0_0,line_to_100%_0,close)]:[--avatar-corner:0px]",
};

export const AVATAR_OUTLINE =
  "rounded-[var(--md-comp-avatar-shape,var(--avatar-corner,var(--md-sys-shape-corner-full)))] supports-[clip-path:shape(from_0_0,line_to_100%_0,close)]:[clip-path:var(--md-comp-avatar-clip-path,var(--avatar-clip,none))]";

export const avatarVariants = cva(
  [
    "relative inline-grid shrink-0 place-items-center align-middle",
    AVATAR_DIMENSIONS,
  ],
  {
    variants: {
      size: AVATAR_SIZES,
      shape: AVATAR_SHAPES,
      color: {
        primary:
          "[--avatar-fill:var(--md-sys-color-primary-container)] [--avatar-ink:var(--md-sys-color-on-primary-container)]",
        secondary:
          "[--avatar-fill:var(--md-sys-color-secondary-container)] [--avatar-ink:var(--md-sys-color-on-secondary-container)]",
        tertiary:
          "[--avatar-fill:var(--md-sys-color-tertiary-container)] [--avatar-ink:var(--md-sys-color-on-tertiary-container)]",
        neutral:
          "[--avatar-fill:var(--md-sys-color-surface-container-highest)] [--avatar-ink:var(--md-sys-color-on-surface)]",
      },
    },
    defaultVariants: { color: "primary" },
  },
);

export const AVATAR_ACTION = [
  "group/avatar-action rounded-[var(--md-comp-avatar-shape,var(--avatar-corner,var(--md-sys-shape-corner-full)))] enabled:cursor-pointer [&:is(a[href])]:cursor-pointer disabled:opacity-(--md-sys-state-disabled-opacity) aria-disabled:cursor-default aria-disabled:opacity-(--md-sys-state-disabled-opacity)",
  AVATAR_TARGET,
  AVATAR_FOCUS,
];

export const AVATAR_STATE_LAYER = [
  "after:pointer-events-none after:absolute after:inset-0 after:bg-on-surface after:opacity-0",
  "[@media(hover:hover)]:group-[:hover:not(:active,:focus-visible,:disabled,[aria-disabled=true])]/avatar-action:after:opacity-(--md-sys-state-hover-opacity)",
  "group-[:focus-visible:not(:active,:disabled,[aria-disabled=true])]/avatar-action:after:opacity-(--md-sys-state-focus-opacity)",
  "group-[:active:not(:disabled,[aria-disabled=true])]/avatar-action:after:opacity-(--md-sys-state-pressed-opacity)",
  "motion-safe:after:transition-opacity motion-safe:after:duration-(--md-sys-motion-duration-short2)",
];
