"use client";

import { use, useId, useLayoutEffect } from "react";
import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import { DialogHeaderContext, useDialogContent } from "./dialog-context";
import { type DialogHeadlineProps } from "./dialog.types";
import { dialogHeadlineVariants } from "./dialog.variants";

/**
 * The dialog's **headline** — its accessible name (`aria-labelledby`). MD3:
 * "a brief, clear statement or question"; avoid "Warning!" or "Are you
 * sure?". `headline-small` in `on-surface` (centered under a `DialogIcon`);
 * inside a full-screen `DialogHeader`, `title-large` on one line. An `<h2>`
 * by default; `asChild` to choose the level.
 */
const DialogHeadline = ({
  className,
  id: idProp,
  asChild = false,
  ...props
}: DialogHeadlineProps) => {
  const content = useDialogContent("DialogHeadline");
  const inHeader = use(DialogHeaderContext);
  const generated = useId();
  const id = idProp ?? generated;
  const { registerLabel } = content;

  useLayoutEffect(() => registerLabel(id), [registerLabel, id]);

  let placement: "surface" | "basic-header" | "full-screen-header" = "surface";
  if (inHeader) {
    placement =
      content.layout === "full-screen" ? "full-screen-header" : "basic-header";
  }

  const Comp = asChild ? Slot.Root : "h2";
  return (
    <Comp
      id={id}
      data-slot="dialog-headline"
      className={cn(dialogHeadlineVariants({ placement }), className)}
      {...props}
    />
  );
};

export default DialogHeadline;
