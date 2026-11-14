"use client";

import type * as React from "react";
import { Slot } from "radix-ui";

import { mergeRefs, useDialogRoot } from "./dialog-context";
import { type DialogTriggerProps } from "./dialog.types";

/**
 * Opens the `Dialog`. A `<button type="button">` by default — pass
 * `asChild` to make your `Button` / `IconButton` / `Fab` / menu item the
 * trigger. It gets `aria-haspopup="dialog"`, `aria-expanded`, and
 * `aria-controls` while the dialog is mounted, and focus returns to it when
 * the dialog closes. `event.preventDefault()` in `onClick` keeps it shut.
 */
const DialogTrigger = ({
  ref,
  asChild = false,
  onClick,
  type,
  ...props
}: DialogTriggerProps) => {
  const root = useDialogRoot("DialogTrigger");
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      ref={mergeRefs(ref, root.triggerRef)}
      data-slot="dialog-trigger"
      data-state={root.open ? "open" : "closed"}
      type={asChild ? type : (type ?? "button")}
      aria-haspopup="dialog"
      aria-expanded={root.open}
      aria-controls={root.mounted ? root.contentId : undefined}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        root.request(true, "trigger", { event: event.nativeEvent });
      }}
      {...props}
    />
  );
};

export default DialogTrigger;
