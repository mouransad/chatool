"use client";

import type * as React from "react";
import { Slot } from "radix-ui";

import { useDialogContent } from "./dialog-context";
import { type DialogCloseProps } from "./dialog.types";

/**
 * Closes the dialog (reason `close`, return value `value`). A `<button
 * type="button">` by default; `asChild` merges onto your own element.
 * `event.preventDefault()` in `onClick` keeps the dialog open.
 */
const DialogClose = ({
  asChild = false,
  value,
  onClick,
  type,
  ...props
}: DialogCloseProps) => {
  const content = useDialogContent("DialogClose");
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="dialog-close"
      type={asChild ? type : (type ?? "button")}
      value={value}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        content.close("close", value, event.nativeEvent);
      }}
      {...props}
    />
  );
};

export default DialogClose;
