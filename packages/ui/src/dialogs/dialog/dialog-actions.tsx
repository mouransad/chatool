"use client";

import { cn } from "@chatool/utils";

import { useDialogContent } from "./dialog-context";
import { type DialogActionsProps } from "./dialog.types";
import { dialogActionsVariants } from "./dialog.variants";

/**
 * The dialog's **action row**, pinned below the body. MD3: at most two
 * actions — a dismissive one and a confirming one (or a lone
 * acknowledgement) — "aligned to the trailing edge", the confirming action
 * "always closest to the edge", 8dp apart. Put them in **reading order**
 * (dismissive first): when they don't fit on one line they stack with the
 * confirming action on top (`layout="auto"`), as MD3 and Compose do.
 * In a full-screen dialog it is MD3's 56dp bottom action bar.
 */
const DialogActions = ({
  className,
  layout = "auto",
  justify = "end",
  ...props
}: DialogActionsProps) => {
  const content = useDialogContent("DialogActions");
  return (
    <div
      data-slot="dialog-actions"
      className={cn(
        dialogActionsVariants({ layout, justify, surface: content.layout }),
        className,
      )}
      {...props}
    />
  );
};

export default DialogActions;
