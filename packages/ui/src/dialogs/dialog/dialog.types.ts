import type * as React from "react";

import type { ButtonProps } from "../../buttons/button/button.types";
import type { IconButtonProps } from "../../buttons/icon-button/icon-button.types";
import type {
  DialogDensity,
  DialogLayout,
  DialogPosition,
  DialogVariant,
} from "../config";

export type {
  DialogDensity,
  DialogLayout,
  DialogPosition,
  DialogVariant,
} from "../config";

/**
 * Why a dialog opened or closed:
 *
 * - `trigger` — a `DialogTrigger` was activated (open only);
 * - `escape-key` — Escape, or the platform's back gesture / close request;
 * - `scrim` — a press on the scrim (light dismiss);
 * - `action` — a `DialogAction` closed it;
 * - `close-button` — the `DialogCloseButton` (✕);
 * - `close` — a `DialogClose`, or `useDialog().close()`;
 * - `form` — a `<form method="dialog">` inside it was submitted.
 */
export type DialogChangeReason =
  | "trigger"
  | "escape-key"
  | "scrim"
  | "action"
  | "close-button"
  | "close"
  | "form";

/** What `onOpenChange` is told about a requested change. */
export interface DialogChangeDetails {
  reason: DialogChangeReason;
  /**
   * The close's return value — a `DialogAction` / `DialogClose` `value`, or
   * the submitter's `value` of a `<form method="dialog">` (like the native
   * `HTMLDialogElement.returnValue`). `undefined` for a dismissal.
   */
  returnValue?: string;
  /** The DOM event behind the change, when there was one. */
  event?: Event;
  /**
   * Keep the dialog as it is (e.g. ask "Discard changes?" first). Works for
   * uncontrolled dialogs too; a controlled one simply doesn't update `open`.
   */
  cancel: () => void;
}

export interface DialogProps {
  children?: React.ReactNode;
  /** Controlled open state. */
  open?: boolean;
  /** Initial open state when uncontrolled. Default `false`. */
  defaultOpen?: boolean;
  /**
   * Called when the dialog asks to open or close, with the reason, the
   * return value and a `cancel()` to veto it.
   */
  onOpenChange?: (open: boolean, details: DialogChangeDetails) => void;
  /**
   * Called once an open or close has fully finished — after the enter /
   * exit motion (Material Web's `opened` / `closed`).
   */
  onOpenChangeComplete?: (open: boolean) => void;
}

/** The element that opens the dialog: a `<button>`, or your own via `asChild`. */
export interface DialogTriggerProps extends React.ComponentProps<"button"> {
  /** Merge onto the single child (a `Button`, `IconButton`, `Fab`, link …). */
  asChild?: boolean;
}

/** Where focus goes when the dialog opens. */
export type DialogInitialFocus =
  | "auto"
  | "first"
  | "surface"
  | React.RefObject<HTMLElement | null>
  | (() => HTMLElement | null | undefined);

/** Where focus returns when the dialog closes. */
export type DialogReturnFocus =
  | boolean
  | React.RefObject<HTMLElement | null>
  | (() => HTMLElement | null | undefined);

export interface DialogContentProps extends Omit<
  React.ComponentProps<"div">,
  "role"
> {
  /**
   * MD3 variant. `basic` (default) floats over a scrim; `full-screen` fills
   * the screen; `adaptive` is full-screen in compact windows (< 600dp) and
   * basic from medium up, as MD3 prescribes ("full-screen dialogs are for
   * compact breakpoints only").
   */
  variant?: DialogVariant;
  /**
   * Basic-dialog placement: `center` (default) or an edge / corner. Off-
   * center positions keep MD3's 56dp margin from the window edges on medium+
   * windows. Logical (`start` / `end`), so RTL mirrors them.
   */
  position?: DialogPosition;
  /**
   * `compact` = Compose's precision-pointer sizing for desktop UIs: 20dp
   * padding, 16dp body → actions, a 20 / 26 headline. Default `default`.
   */
  density?: DialogDensity;
  /**
   * The dialog's ARIA role. Defaults to `alertdialog` for a basic dialog
   * (MD3: "on web, basic dialogs should have the alert dialog role") and
   * `dialog` for a full-screen one. Use `dialog` for a basic dialog that is
   * a picker / form rather than an alert.
   */
  role?: "dialog" | "alertdialog";
  /**
   * Light dismiss: Escape (and the platform back gesture) and a press on
   * the scrim close it. Default `true`. Set `false` for a dialog that
   * "requires a person to take action before it will close".
   */
  dismissible?: boolean;
  /** Escape / back closes it. Default: `dismissible`. */
  closeOnEscape?: boolean;
  /** A press on the scrim closes it. Default: `dismissible`. */
  closeOnScrimClick?: boolean;
  /**
   * Initial focus (MD3 + APG): `auto` (default) focuses the element marked
   * `data-autofocus` / `autoFocus` on a `DialogAction`, else the first
   * interactive element, else the surface; `first` skips the marker;
   * `surface` focuses the surface itself (long or structured content, so a
   * screen reader starts at the top); or pass a ref / function.
   */
  initialFocus?: DialogInitialFocus;
  /**
   * Where focus returns on close: `true` (default) = the `DialogTrigger`,
   * else whatever was focused before it opened; `false` = leave it; or a
   * ref / function for another logical place.
   */
  returnFocus?: DialogReturnFocus;
  /**
   * Keep Tab / Shift+Tab cycling inside the dialog (MD3 + APG). Default
   * `true`; `false` lets Tab leave to the browser UI after the last element.
   */
  trapFocus?: boolean;
  /** Skip the enter / exit motion (Material Web's `quick`). */
  instant?: boolean;
  /**
   * Keep the closed `<dialog>` in the DOM (hidden, inert) so its state —
   * form values, scroll position — survives closing. Default `false`.
   */
  keepMounted?: boolean;
  /**
   * Render the `<dialog>` into this element instead of in place. Rarely
   * needed: a modal dialog renders in the top layer wherever it sits, but an
   * ancestor with `display: none` would hide it.
   */
  container?: Element | DocumentFragment | null;
  /**
   * Point `aria-describedby` at the `DialogSupportingText` parts. Default
   * `true`; set `false` when the body is long or structured (lists, several
   * paragraphs) — APG: such content reads better navigated than announced.
   */
  describe?: boolean;
  /** Escape was pressed; `preventDefault()` keeps the dialog open. */
  onEscapeKeyDown?: (event: Event) => void;
  /** The scrim was pressed; `preventDefault()` keeps the dialog open. */
  onScrimClick?: (event: React.MouseEvent<HTMLDialogElement>) => void;
  /** Before initial focus moves; `preventDefault()` keeps the browser's. */
  onOpenAutoFocus?: (event: Event) => void;
  /** Before focus returns on close; `preventDefault()` skips it. */
  onCloseAutoFocus?: (event: Event) => void;
  /** Shorthand: a `DialogIcon` (hero icon) above the headline. */
  icon?: React.ReactNode;
  /** Shorthand: a `DialogHeadline`. */
  headline?: React.ReactNode;
  /** Shorthand: a `DialogSupportingText` in a `DialogBody`. */
  supportingText?: React.ReactNode;
  /** Shorthand: the children of a `DialogActions` row. */
  actions?: React.ReactNode;
  /**
   * Shorthand: a `DialogCloseButton` (✕) in the top-end corner. `true` or
   * its accessible label (default "Close").
   */
  closeButton?: boolean | string;
  /** Ref to the native `<dialog>` element. */
  dialogRef?: React.Ref<HTMLDialogElement>;
  /** Classes for the `<dialog>` layer (placement, margins). */
  layerClassName?: string;
  /** Classes for the scrim. */
  scrimClassName?: string;
  /** Classes for the inner content column (clips to the corners). */
  containerClassName?: string;
  /** `aria-label` when there is no visible `DialogHeadline`. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

export interface DialogIconProps extends React.ComponentProps<"div"> {
  /** The icon glyph (24dp, `secondary`). Decorative: hidden from AT. */
  children?: React.ReactNode;
}

export interface DialogHeadlineProps extends React.ComponentProps<"h2"> {
  /**
   * Render onto your own heading (e.g. an `<h1>` or `<h3>` to fit the page
   * outline) via Radix `Slot`.
   */
  asChild?: boolean;
}

export interface DialogBodyProps extends React.ComponentProps<"div"> {
  /**
   * MD3's optional dividers between the pinned headline / actions and the
   * scrolling content: `auto` (default) shows each one only while content is
   * scrolled away beneath it; `always`; `never`.
   */
  dividers?: "auto" | "always" | "never";
  /** Classes for the non-scrolling wrapper that holds the dividers. */
  wrapperClassName?: string;
}

export type DialogSupportingTextProps = React.ComponentProps<"p"> & {
  /** Render onto your own element (e.g. a `<div>` with rich content). */
  asChild?: boolean;
};

export interface DialogActionsProps extends React.ComponentProps<"div"> {
  /**
   * `auto` (default): one row, and when the buttons don't fit they stack
   * with the confirming action **on top** (Compose's flipped `FlowRow`);
   * `row`: never wrap; `stacked`: always stacked, end-aligned.
   */
  layout?: "auto" | "row" | "stacked";
  /**
   * Main-axis alignment. MD3: `end` (default — "aligned to the trailing
   * edge"). `between` pushes the first action to the start (a neutral
   * action), `start` / `center` / `stretch` for custom layouts.
   */
  justify?: "end" | "start" | "center" | "between" | "stretch";
}

export interface DialogActionProps extends ButtonProps {
  /** The dialog's return value when this action closes it. */
  value?: string;
  /**
   * Close the dialog after the click (default `true`).
   * `event.preventDefault()` in `onClick` keeps it open for that click. An
   * `onClick` that returns a promise shows the spinner and holds the dialog
   * open (no light dismiss) until it settles; it closes on resolve and stays
   * open on reject so the person can retry.
   */
  closeOnClick?: boolean;
  /** Focus this action when the dialog opens (`initialFocus="auto"`). */
  autoFocus?: boolean;
}

export interface DialogCloseProps extends React.ComponentProps<"button"> {
  /** Merge onto the single child via Radix `Slot`. */
  asChild?: boolean;
  /** The dialog's return value. */
  value?: string;
}

export interface DialogCloseButtonProps extends Omit<
  IconButtonProps,
  "children"
> {
  /** Accessible name. Default `"Close"`. */
  label?: string;
  /** Show a plain tooltip with the label on hover / focus. Default `false`. */
  tooltip?: boolean;
  /** Replace the ✕ glyph. */
  children?: React.ReactNode;
}

export type DialogHeaderProps = React.ComponentProps<"div">;

export interface DialogFormProps extends React.ComponentProps<"form"> {
  /**
   * Keep the form's own box (default: `display: contents`, so the body and
   * actions inside it lay out as if the form weren't there).
   */
  layoutBox?: boolean;
}

/** What `useDialog()` returns inside a `DialogContent`. */
export interface DialogApi {
  /** Whether the dialog is (logically) open. */
  open: boolean;
  /** The rendered layout (`adaptive` resolved). */
  layout: DialogLayout;
  density: DialogDensity;
  /** Ask the dialog to close (goes through `onOpenChange`). */
  close: (returnValue?: string, reason?: DialogChangeReason) => void;
  /**
   * Hold the dialog open (no light dismiss) while async work runs. Returns
   * the release function.
   */
  hold: () => () => void;
  /** The native `<dialog>` element (while mounted). */
  element: HTMLDialogElement | null;
}

/* ------------------------------------------------------------------ */
/* Imperative API                                                     */
/* ------------------------------------------------------------------ */

/** An action button of an imperative dialog. */
export interface DialogActionOptions {
  /** The button label. Omitted: the host's label for `kind`. */
  label?: React.ReactNode;
  /**
   * The action's role; a missing `label` comes from `DialogHost`'s
   * `labels` for it (so `confirm()` / `alert()` can be localized once).
   */
  kind?: "confirm" | "dismiss" | "acknowledge";
  /** Resolves the dialog's promise with this value. */
  value: string;
  variant?: ButtonProps["variant"];
  /** Focus it on open. */
  autoFocus?: boolean;
  disabled?: boolean;
  /**
   * Runs before closing; return a promise to show the spinner and hold the
   * dialog until it settles (rejecting keeps it open).
   */
  onClick?: () => unknown;
}

/** Options for `dialog.show()`. */
export interface DialogOptions {
  /** Reuse an id to update a dialog in place. */
  id?: string;
  icon?: React.ReactNode;
  headline?: React.ReactNode;
  supportingText?: React.ReactNode;
  /** Custom body content, rendered after the supporting text. */
  content?: React.ReactNode;
  /** Actions, in DOM order (dismissive first, confirming last). */
  actions?: DialogActionOptions[];
  variant?: DialogVariant;
  position?: DialogPosition;
  density?: DialogDensity;
  role?: "dialog" | "alertdialog";
  /** Escape / scrim dismiss. Default `true`. */
  dismissible?: boolean;
  /** Show a ✕ close button (`true` or its label). */
  closeButton?: boolean | string;
  instant?: boolean;
  className?: string;
  /** Called with the result (`null` = dismissed) once it starts closing. */
  onClose?: (value: string | null) => void;
}

/** A shown imperative dialog. */
export interface DialogHandle {
  id: string;
  /** Resolves with the chosen action's `value`, or `null` when dismissed. */
  result: Promise<string | null>;
  /** Change it while it's open. */
  update: (patch: Partial<Omit<DialogOptions, "id">>) => void;
  /** Close it (resolves `value`, default `null`). */
  close: (value?: string | null) => void;
}

export interface DialogConfirmOptions extends Omit<
  DialogOptions,
  "actions" | "onClose"
> {
  /** Default `"OK"`. MD3: say what happens ("Delete", "Send"). */
  confirmLabel?: React.ReactNode;
  /** Default `"Cancel"`. */
  dismissLabel?: React.ReactNode;
  confirmVariant?: ButtonProps["variant"];
  /**
   * The action can't easily be undone: initial focus goes to the dismissive
   * action (APG: "the least destructive action").
   */
  destructive?: boolean;
  /** Async confirm: spinner + hold until it settles; rejecting keeps it open. */
  onConfirm?: () => unknown;
}

export interface DialogAlertOptions extends Omit<
  DialogOptions,
  "actions" | "onClose"
> {
  /** The single acknowledgement action. Default `"OK"`. */
  acknowledgeLabel?: React.ReactNode;
}

/** One entry the host renders. */
export interface DialogEntry {
  id: string;
  /** Changes when the entry is updated (re-render key-safe). */
  version: number;
  open: boolean;
  options: DialogOptions;
  /** Focus returns here (the element focused when it was shown). */
  trigger: HTMLElement | null;
  close: (value: string | null) => void;
  /** Remove the entry once its exit finished. */
  remove: () => void;
}

/** A dialog store (one per `DialogHost`; `dialog` uses the default one). */
export interface DialogStore {
  show: (options: DialogOptions) => DialogHandle;
  confirm: (options: DialogConfirmOptions) => Promise<boolean>;
  alert: (options: DialogAlertOptions) => Promise<void>;
  /** Close one (by id) with `value` (default `null`). */
  close: (id: string, value?: string | null) => void;
  /** Close every open dialog (each resolves `null`). */
  closeAll: () => void;
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => readonly DialogEntry[];
}

export interface DialogHostProps {
  /** The store to render. Default: the global one behind `dialog`. */
  store?: DialogStore;
  /** Labels used by `confirm()` / `alert()` / the close button. */
  labels?: {
    confirm?: React.ReactNode;
    dismiss?: React.ReactNode;
    acknowledge?: React.ReactNode;
    close?: string;
  };
}
