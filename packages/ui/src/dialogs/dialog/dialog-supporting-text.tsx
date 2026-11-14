"use client";

import { use, useId, useLayoutEffect } from "react";
import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import DialogBody from "./dialog-body";
import { DialogBodyContext, useDialogContent } from "./dialog-context";
import { type DialogSupportingTextProps } from "./dialog.types";
import { dialogSupportingTextVariants } from "./dialog.variants";

/**
 * MD3 **supporting text**: `body-medium` in `on-surface-variant`. It
 * describes the dialog (`aria-describedby`, unless `describe={false}` on the
 * content). Put it in a `DialogBody` (it wraps itself in one when it isn't),
 * so it scrolls between the pinned headline and actions.
 */
const DialogSupportingText = ({
  className,
  id: idProp,
  asChild = false,
  ...props
}: DialogSupportingTextProps) => {
  const content = useDialogContent("DialogSupportingText");
  const inBody = use(DialogBodyContext);
  const generated = useId();
  const id = idProp ?? generated;
  const { registerDescription } = content;

  useLayoutEffect(() => registerDescription(id), [registerDescription, id]);

  const Comp = asChild ? Slot.Root : "p";
  const text = (
    <Comp
      id={id}
      data-slot="dialog-supporting-text"
      className={cn(dialogSupportingTextVariants(), className)}
      {...props}
    />
  );

  return inBody ? text : <DialogBody>{text}</DialogBody>;
};

export default DialogSupportingText;
