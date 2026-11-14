"use client";

import { use } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import IconButton from "../../buttons/icon-button/icon-button";
import Tooltip from "../../overlays/tooltip/tooltip";
import DialogCloseIcon from "./dialog-close-icon";
import { DialogHeaderContext, useDialogContent } from "./dialog-context";
import { type DialogCloseButtonProps } from "./dialog.types";
import { dialogCloseButtonVariants } from "./dialog.variants";

/**
 * The ✕ **close affordance**: a standard `IconButton` with a 24dp glyph,
 * named `label` ("Close"). In a full-screen `DialogHeader` it leads the
 * header ("the close 'X' icon button should be the only navigation option
 * in the app bar"); on its own in a basic dialog it sits in the top-end
 * corner, and the headline keeps clear of it. Closes with reason
 * `close-button` (a light dismissal: an async `hold()` blocks it).
 */
const DialogCloseButton = ({
  label = "Close",
  tooltip = false,
  children,
  className,
  onClick,
  ...props
}: DialogCloseButtonProps) => {
  const content = useDialogContent("DialogCloseButton");
  const inHeader = use(DialogHeaderContext);

  let placement: "corner" | "header" | "full-screen-header" = "corner";
  if (inHeader) {
    placement =
      content.layout === "full-screen" ? "full-screen-header" : "header";
  }

  const button = (
    <IconButton
      data-slot="dialog-close-button"
      aria-label={label}
      className={cn(dialogCloseButtonVariants({ placement }), className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        content.close("close-button", undefined, event.nativeEvent);
      }}
      {...props}
    >
      {children ?? <DialogCloseIcon />}
    </IconButton>
  );

  return tooltip ? <Tooltip content={label}>{button}</Tooltip> : button;
};

export default DialogCloseButton;
