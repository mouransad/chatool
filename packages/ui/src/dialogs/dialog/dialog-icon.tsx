"use client";

import { cn } from "@chatool/utils";

import { type DialogIconProps } from "./dialog.types";
import { dialogIconVariants } from "./dialog.variants";

/**
 * MD3's optional **hero icon**: a 24dp glyph in `secondary`, centered above
 * the headline (whose text centers too). Decorative — hidden from assistive
 * technology; the headline carries the meaning.
 */
const DialogIcon = ({ className, children, ...props }: DialogIconProps) => (
  <div
    data-slot="dialog-icon"
    aria-hidden="true"
    className={cn(dialogIconVariants(), className)}
    {...props}
  >
    {children}
  </div>
);

export default DialogIcon;
