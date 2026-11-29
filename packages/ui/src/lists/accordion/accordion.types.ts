import type * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { type accordionVariants } from "./accordion.variants";

type AccordionSingle = {
  /** Allow one panel to be open at a time. */
  type: "single";
  /** Open item in controlled mode. Use null for no open item. */
  value?: string | null;
  /** Initially open item in uncontrolled mode. */
  defaultValue?: string | null;
  /** Called with the next open item, or null when it closes. */
  onValueChange?: (value: string | null) => void;
  /** Let the open panel close when activated again. Defaults to true. */
  collapsible?: boolean;
};

type AccordionMultiple = {
  /** Allow any number of panels to be open. This is the default. */
  type?: "multiple";
  /** Open item values in controlled mode. */
  value?: readonly string[];
  /** Initially open items in uncontrolled mode. */
  defaultValue?: readonly string[];
  /** Called with the next set of open items. */
  onValueChange?: (value: string[]) => void;
  collapsible?: never;
};

export type AccordionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type AccordionProps = Omit<React.ComponentProps<"div">, "defaultValue"> &
  VariantProps<typeof accordionVariants> &
  (AccordionSingle | AccordionMultiple) & {
    /** Render the root through a single child element, such as a section. */
    asChild?: boolean;
    /** Default heading level for item triggers. Defaults to 3. */
    headingLevel?: AccordionHeadingLevel;
  };

type TriggerProps = Omit<
  React.ComponentPropsWithoutRef<"button">,
  | "children"
  | "type"
  | "disabled"
  | "role"
  | "aria-expanded"
  | "aria-controls"
  | "aria-disabled"
>;

type PanelProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "children" | "hidden" | "inert" | "role" | "aria-labelledby"
>;

export interface AccordionItemProps extends Omit<
  React.ComponentProps<"div">,
  "defaultValue"
> {
  /** Stable, unique item identity within this accordion. */
  value: string;
  /** Visible trigger label. Use phrasing content without interactive descendants. */
  label: React.ReactNode;
  /** Optional description below the label, announced as the trigger description. */
  supportingText?: React.ReactNode;
  /** Decorative leading content such as a Material Symbol. */
  leading?: React.ReactNode;
  /** Persistent control beside the heading, with its own accessible label. */
  trailingAction?: React.ReactNode;
  /** Decorative glyph shown in place of the default rotating chevron. */
  indicator?: React.ReactNode;
  /** Disable user activation of the trigger. */
  disabled?: boolean;
  /** Override the group's heading level for this item. */
  headingLevel?: AccordionHeadingLevel;
  /** Expose the panel as a named landmark. Defaults to false. */
  region?: boolean;
  /** Delay mounting the panel children until the first expansion. */
  lazy?: boolean;
  /** Native trigger props, including id, className and assistive text. */
  triggerProps?: TriggerProps;
  /** Native panel props, including id and className. */
  panelProps?: PanelProps;
}
