"use client";

import { cn } from "@chatool/utils";

import { DialogHeaderContext, useDialogContent } from "./dialog-context";
import { type DialogHeaderProps } from "./dialog.types";
import { dialogHeaderVariants } from "./dialog.variants";

/**
 * A full-screen dialog's **header region** (MD3 anatomy: close affordance,
 * headline, confirming text button):
 *
 * ```tsx
 * <DialogHeader>
 *   <DialogCloseButton />
 *   <DialogHeadline>New event</DialogHeadline>
 *   <DialogAction type="submit" value="save">Save</DialogAction>
 * </DialogHeader>
 * ```
 *
 * Full-screen: 56dp, `surface`, turning `surface-container` once the body
 * scrolls beneath it; the headline is `title-large` on one line. In a basic
 * layout (an `adaptive` dialog on a wide window) it becomes a padded headline
 * row with the ✕ at its end — read `useDialog().layout` to move the confirm
 * action into `DialogActions` there.
 */
const DialogHeader = ({ className, ...props }: DialogHeaderProps) => {
  const content = useDialogContent("DialogHeader");
  return (
    <DialogHeaderContext value={true}>
      <div
        data-slot="dialog-header"
        className={cn(
          dialogHeaderVariants({ layout: content.layout }),
          className,
        )}
        {...props}
      />
    </DialogHeaderContext>
  );
};

export default DialogHeader;
