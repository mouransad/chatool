"use client";

import { useSyncExternalStore } from "react";
import type * as React from "react";

import Dialog from "./dialog";
import DialogAction from "./dialog-action";
import DialogActions from "./dialog-actions";
import DialogBody from "./dialog-body";
import DialogContent from "./dialog-content";
import { dialog } from "./dialog-store";
import DialogSupportingText from "./dialog-supporting-text";
import { type DialogEntry, type DialogHostProps } from "./dialog.types";

const EMPTY: readonly DialogEntry[] = [];
const getServerSnapshot = () => EMPTY;

const DEFAULT_LABELS = {
  confirm: "OK",
  dismiss: "Cancel",
  acknowledge: "OK",
  close: "Close",
} satisfies Required<NonNullable<DialogHostProps["labels"]>>;

/**
 * Renders the **imperative dialogs** of a store — `dialog.confirm()`,
 * `dialog.alert()`, `dialog.show()` — with the same parts and behavior as a
 * declarative `Dialog`. Render one near the root of the app (inside your
 * theme). Several can be open at once (each stacks above the last in the
 * top layer); each resolves its promise as it starts closing and leaves the
 * list once its exit motion has finished. `labels` localizes the default
 * action labels once.
 */
const DialogHost = ({ store = dialog.store, labels }: DialogHostProps) => {
  const entries = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    getServerSnapshot,
  );
  const text = { ...DEFAULT_LABELS, ...labels };

  return entries.map((entry) => {
    const { options } = entry;
    const {
      icon,
      headline,
      supportingText,
      content,
      actions = [],
      variant,
      position,
      density,
      role,
      dismissible,
      closeButton,
      instant,
      className,
    } = options;

    let body: React.ReactNode = null;
    if (supportingText != null || content != null) {
      body = (
        <DialogBody>
          {supportingText != null && (
            <DialogSupportingText>{supportingText}</DialogSupportingText>
          )}
          {content}
        </DialogBody>
      );
    }

    return (
      <Dialog
        key={entry.id}
        open={entry.open}
        onOpenChange={(open, details) => {
          if (!open) entry.close(details.returnValue ?? null);
        }}
        onOpenChangeComplete={(open) => {
          if (!open) entry.remove();
        }}
      >
        <DialogContent
          variant={variant}
          position={position}
          density={density}
          role={role}
          dismissible={dismissible}
          instant={instant}
          className={className}
          icon={icon}
          headline={headline}
          closeButton={
            closeButton === true ? text.close : (closeButton ?? undefined)
          }
          returnFocus={() => entry.trigger}
        >
          {body}
          {actions.length > 0 && (
            <DialogActions>
              {actions.map((action) => (
                <DialogAction
                  key={action.value}
                  value={action.value}
                  variant={action.variant}
                  autoFocus={action.autoFocus}
                  disabled={action.disabled}
                  onClick={
                    action.onClick ? () => action.onClick?.() : undefined
                  }
                >
                  {action.label ?? (action.kind ? text[action.kind] : null)}
                </DialogAction>
              ))}
            </DialogActions>
          )}
        </DialogContent>
      </Dialog>
    );
  });
};

export default DialogHost;
