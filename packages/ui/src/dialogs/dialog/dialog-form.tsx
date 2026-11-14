"use client";

import { cn } from "@chatool/utils";

import { type DialogFormProps } from "./dialog.types";

/**
 * A `<form method="dialog">` for the dialog's fields and actions: Enter
 * submits, native validation runs, and a successful submit **closes the
 * dialog** (reason `form`) with the submitter's `value` as the return value
 * — after the exit motion, unlike a bare native dialog. Validate in
 * `onSubmit` and call `event.preventDefault()` to keep it open.
 *
 * It is `display: contents` by default, so a `DialogBody` and
 * `DialogActions` inside it lay out exactly as without it.
 */
const DialogForm = ({
  className,
  method = "dialog",
  layoutBox = false,
  ...props
}: DialogFormProps) => (
  <form
    data-slot="dialog-form"
    method={method}
    className={cn(layoutBox ? undefined : "contents", className)}
    {...props}
  />
);

export default DialogForm;
