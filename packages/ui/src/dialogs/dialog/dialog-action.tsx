"use client";

import { useState } from "react";
import type * as React from "react";

import Button from "../../buttons/button/button";
import { isPromiseLike, useDialogContent } from "./dialog-context";
import { type DialogActionProps } from "./dialog.types";

/**
 * A dialog **action**: MD3's text button in `primary` (`label-large`, 40dp
 * in M3 Expressive). It is `Button` with those presets — every `Button`
 * prop works (`variant="filled"` / `"tonal"` for emphasis, `startIcon`,
 * `asChild` for a link, …).
 *
 * - **Closes** the dialog after a click (`closeOnClick`, default `true`)
 *   with `value` as the dialog's return value; `event.preventDefault()` in
 *   `onClick` keeps it open for that click.
 * - **Async:** return a promise from `onClick` and the button shows its
 *   spinner while the dialog holds open (no light dismiss); it closes when
 *   the promise resolves and stays open if it rejects, so the person can
 *   retry.
 * - `autoFocus` makes it the initial focus (e.g. the least destructive
 *   action of an irreversible confirmation).
 * - In a `<form method="dialog">`, give it `type="submit"`: the form closes
 *   the dialog (with this `value`) after its own validation.
 */
const DialogAction = ({
  variant = "text",
  size = "s",
  value,
  closeOnClick = true,
  autoFocus,
  loading,
  onClick,
  type,
  ...props
}: DialogActionProps) => {
  const content = useDialogContent("DialogAction");
  const [pending, setPending] = useState(false);
  const isSubmit = type === "submit";

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const result: unknown = onClick?.(event);
    // A submit button closes through its form (validation first).
    const shouldClose = closeOnClick && !isSubmit && !event.defaultPrevented;
    const native = event.nativeEvent;

    if (!isPromiseLike(result)) {
      if (shouldClose) content.close("action", value, native);
      return;
    }

    const release = content.hold();
    setPending(true);
    Promise.resolve(result).then(
      () => {
        release();
        setPending(false);
        if (shouldClose) content.close("action", value, native);
      },
      () => {
        release();
        setPending(false);
      },
    );
  };

  return (
    <Button
      data-slot="dialog-action"
      data-autofocus={autoFocus ? "" : undefined}
      variant={variant}
      size={size}
      type={type}
      value={value}
      loading={Boolean(loading) || pending}
      onClick={handleClick}
      {...props}
    />
  );
};

export default DialogAction;
