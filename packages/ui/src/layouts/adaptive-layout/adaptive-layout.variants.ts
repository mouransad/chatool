import { cva } from "class-variance-authority";

import type {
  AdaptiveLayoutProps,
  AdaptivePane,
} from "./adaptive-layout.types";

type MultiPaneBreakpoint = NonNullable<AdaptiveLayoutProps["twoPaneAt"]>;

export const ADAPTIVE_LAYOUT = [
  "@container/chatool-layout min-w-0",
  "[--md-comp-adaptive-layout-compact-inset:16px]",
  "[--md-comp-adaptive-layout-wide-inset:24px]",
  "[--md-comp-adaptive-layout-compact-gap:16px]",
  "[--md-comp-adaptive-layout-wide-gap:24px]",
  "[--md-comp-adaptive-layout-medium-pane-size:320px]",
  "[--md-comp-adaptive-layout-expanded-pane-size:360px]",
  "[--md-comp-adaptive-layout-large-pane-size:412px]",
  "[--md-comp-adaptive-layout-extra-pane-size:400px]",
].join(" ");

export const adaptivePatternVariants = cva("", {
  variants: {
    pattern: {
      "list-detail": [
        "[--_layout-two:var(--_layout-fixed)_minmax(0,1fr)]",
        "[--_layout-three:var(--_layout-fixed)_minmax(0,1fr)_var(--_layout-extra)]",
      ],
      "supporting-pane": [
        "[--_layout-two:minmax(0,1fr)_var(--_layout-fixed)]",
        "[--_layout-three:minmax(0,1fr)_var(--_layout-fixed)_var(--_layout-extra)]",
      ],
      split: [
        "[--_layout-two:repeat(2,minmax(0,1fr))]",
        "[--_layout-three:repeat(2,minmax(0,1fr))_var(--_layout-extra)]",
      ],
    },
  },
  defaultVariants: { pattern: "list-detail" },
});

export const adaptiveGridVariants = cva(
  [
    "min-w-0 grid grid-cols-1",
    "gap-(--md-comp-adaptive-layout-compact-gap)",
    "@min-[600px]/chatool-layout:gap-(--md-comp-adaptive-layout-wide-gap)",
    "[--md-comp-adaptive-layout-single-pane-display:inline-flex]",
    "[--_layout-fixed:min(var(--md-comp-adaptive-layout-medium-pane-size),45%)]",
    "@min-[840px]/chatool-layout:[--_layout-fixed:min(var(--md-comp-adaptive-layout-expanded-pane-size),50%)]",
    "@min-[1200px]/chatool-layout:[--_layout-fixed:min(var(--md-comp-adaptive-layout-large-pane-size),50%)]",
    "[--_layout-extra:min(var(--md-comp-adaptive-layout-extra-pane-size),33%)]",
  ],
  {
    variants: {
      inset: {
        material: [
          "px-(--md-comp-adaptive-layout-compact-inset)",
          "@min-[600px]/chatool-layout:px-(--md-comp-adaptive-layout-wide-inset)",
        ],
        none: "px-0",
      },
    },
    defaultVariants: { inset: "material" },
  },
);

// Literal candidates ship in the JS bundle for Tailwind's consumer-side scan.
export const pairClasses = {
  medium: {
    grid: "@min-[600px]/chatool-layout:grid-cols-(--_layout-two) @min-[600px]/chatool-layout:[--md-comp-adaptive-layout-single-pane-display:none]",
    show: "@min-[600px]/chatool-layout:block",
    hide: "@min-[600px]/chatool-layout:hidden",
    span: "@min-[600px]/chatool-layout:col-span-full",
  },
  expanded: {
    grid: "@min-[840px]/chatool-layout:grid-cols-(--_layout-two) @min-[840px]/chatool-layout:[--md-comp-adaptive-layout-single-pane-display:none]",
    show: "@min-[840px]/chatool-layout:block",
    hide: "@min-[840px]/chatool-layout:hidden",
    span: "@min-[840px]/chatool-layout:col-span-full",
  },
  large: {
    grid: "@min-[1200px]/chatool-layout:grid-cols-(--_layout-two) @min-[1200px]/chatool-layout:[--md-comp-adaptive-layout-single-pane-display:none]",
    show: "@min-[1200px]/chatool-layout:block",
    hide: "@min-[1200px]/chatool-layout:hidden",
    span: "@min-[1200px]/chatool-layout:col-span-full",
  },
} satisfies Record<
  MultiPaneBreakpoint,
  Record<"grid" | "show" | "hide" | "span", string>
>;

export const tripleClasses = {
  grid: "@min-[1600px]/chatool-layout:grid-cols-(--_layout-three)",
  show: "@min-[1600px]/chatool-layout:block @min-[1600px]/chatool-layout:col-auto",
};

export const adaptivePaneVariants = cva("min-w-0 [overflow-wrap:anywhere]", {
  variants: {
    surface: {
      plain: "",
      primary: "rounded-xl bg-surface-container-lowest text-on-surface",
      secondary: "rounded-xl bg-surface-container-low text-on-surface",
      tertiary: "rounded-xl bg-surface-container text-on-surface",
    },
    animate: {
      true: [
        "motion-safe:transition-[opacity,translate]",
        "motion-safe:duration-(--md-sys-motion-duration-medium1)",
        "motion-safe:ease-(--md-sys-motion-easing-emphasized-decelerate)",
        "motion-safe:starting:translate-y-1 motion-safe:starting:opacity-0",
      ],
    },
  },
});

export const paneOrder = [
  "primary",
  "secondary",
  "tertiary",
] as const satisfies readonly AdaptivePane[];
