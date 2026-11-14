"use client";

import { createContext, use } from "react";
import type * as React from "react";

import type { DialogDensity, DialogLayout } from "../config";
import type { DialogApi, DialogChangeReason } from "./dialog.types";

/** What the `Dialog` root shares with its parts. Internal. */
export interface DialogRootContextValue {
  open: boolean;
  /** Ask to open / close; goes through `onOpenChange` (and can be vetoed). */
  request: (
    open: boolean,
    reason: DialogChangeReason,
    options?: { returnValue?: string; event?: Event },
  ) => void;
  /** Hold the dialog open (async actions); returns the release. */
  hold: () => () => void;
  /** Whether something currently holds it open. */
  isHeld: () => boolean;
  /** Called by the content once a change has fully finished. */
  complete: (open: boolean) => void;
  /** The trigger: focus returns here. */
  triggerRef: React.RefObject<HTMLElement | null>;
  /** The `<dialog>`'s id (for the trigger's `aria-controls`). */
  contentId: string;
  /** The content is mounted (so `aria-controls` points at something). */
  mounted: boolean;
  setMounted: (mounted: boolean) => void;
}

export const DialogRootContext = createContext<DialogRootContextValue | null>(
  null,
);

/** Reads the root context, failing loudly when a part is used on its own. */
export const useDialogRoot = (part: string) => {
  const context = use(DialogRootContext);
  if (!context) {
    throw new Error(`<${part}> must be used inside a <Dialog>.`);
  }
  return context;
};

/** What a `DialogContent` shares with the parts inside it. Internal. */
export interface DialogContentContextValue {
  layout: DialogLayout;
  density: DialogDensity;
  open: boolean;
  /** Ask to close with a reason and an optional return value. */
  close: (
    reason: DialogChangeReason,
    returnValue?: string,
    event?: Event,
  ) => void;
  hold: () => () => void;
  /** Register a headline id (`aria-labelledby`); returns the unregister. */
  registerLabel: (id: string) => () => void;
  /** Register a supporting-text id (`aria-describedby`). */
  registerDescription: (id: string) => () => void;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
}

export const DialogContentContext =
  createContext<DialogContentContextValue | null>(null);

/** Reads the content context, failing loudly outside a `DialogContent`. */
export const useDialogContent = (part: string) => {
  const context = use(DialogContentContext);
  if (!context) {
    throw new Error(`<${part}> must be used inside a <DialogContent>.`);
  }
  return context;
};

/** Set by `DialogBody`, so supporting text knows it is already inside one. */
export const DialogBodyContext = createContext(false);

/** Set by `DialogHeader`, so a headline / close button inside it adapts. */
export const DialogHeaderContext = createContext(false);

/**
 * The public hook: the open state, layout and `close()` / `hold()` of the
 * enclosing `DialogContent` — for custom actions, adaptive content
 * (`layout`) or closing after async work.
 */
export const useDialog = (): DialogApi => {
  const content = useDialogContent("useDialog() caller");
  return {
    open: content.open,
    layout: content.layout,
    density: content.density,
    close: (returnValue, reason = "close") =>
      content.close(reason, returnValue),
    hold: content.hold,
    get element() {
      return content.dialogRef.current;
    },
  };
};

/** One callback ref that feeds every given ref. */
export const mergeRefs =
  <T>(...refs: (React.Ref<T> | undefined)[]) =>
  (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    }
  };

/** Whether a value is a thenable (an async `onClick`). */
export const isPromiseLike = (value: unknown): value is PromiseLike<unknown> =>
  typeof value === "object" &&
  value !== null &&
  typeof (value as PromiseLike<unknown>).then === "function";
