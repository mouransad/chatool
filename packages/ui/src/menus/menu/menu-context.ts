"use client";

import { createContext, use } from "react";
import type * as React from "react";
import { ContextMenu, DropdownMenu } from "radix-ui";

import type { MenuDensity, MenuLayout, MenuVariant } from "../config";

/** Which Radix root the parts render through. */
export type MenuKind = "dropdown" | "context";

/** What a root (`Menu` / `ContextMenu`) shares with its parts. Internal. */
export interface MenuRootContextValue {
  kind: MenuKind;
  open: boolean;
  focusableWhenDisabled: boolean;
  instant: boolean;
  /** The trigger (or context region): focus return + portal root lookup. */
  triggerRef: React.RefObject<HTMLElement | null>;
}

export const MenuRootContext = createContext<MenuRootContextValue | null>(null);

/** Reads the root context, failing loudly when a part is used on its own. */
export const useMenuRoot = (part: string) => {
  const context = use(MenuRootContext);
  if (!context) {
    throw new Error(`<${part}> must be used inside a <Menu> or <ContextMenu>.`);
  }
  return context;
};

/**
 * The Radix namespace a part renders through. `DropdownMenu` and
 * `ContextMenu` expose the same item / group / label / separator / sub parts
 * (both wrap Radix's internal `Menu`), only scoped to their own root, so the
 * cast just picks one shape for the type checker.
 */
export const primitives = (kind: MenuKind) =>
  (kind === "context" ? ContextMenu : DropdownMenu) as typeof DropdownMenu;

/**
 * The surface an item sits on: its color mapping, density and layout, so a
 * submenu (portalled out of the parent's DOM, where CSS inheritance can't
 * reach) defaults to its parent's look, and a `MenuGroup` knows whether it is
 * a segment of a grouped menu. Internal.
 */
export interface MenuSurfaceContextValue {
  variant: MenuVariant;
  density: MenuDensity;
  layout: MenuLayout;
  /** Inside a `MenuGroup` already (a nested group is never a segment). */
  inGroup: boolean;
}

export const MenuSurfaceContext = createContext<MenuSurfaceContextValue | null>(
  null,
);

/** What a `MenuSub` shares with its trigger and content. Internal. */
export interface MenuSubContextValue {
  open: boolean;
  /** The trigger is (focusably) disabled: refuse to open. */
  setTriggerDisabled: (disabled: boolean) => void;
}

export const MenuSubContext = createContext<MenuSubContextValue | null>(null);

/** Reads the submenu context, failing loudly outside a `MenuSub`. */
export const useMenuSub = (part: string) => {
  const context = use(MenuSubContext);
  if (!context) {
    throw new Error(`<${part}> must be used inside a <MenuSub>.`);
  }
  return context;
};

/** What a `MenuRadioGroup` shares with its items. Internal. */
export interface MenuRadioContextValue {
  value: string | undefined;
  select: (value: string) => void;
}

export const MenuRadioContext = createContext<MenuRadioContextValue | null>(
  null,
);

/** Reads the radio group context, failing loudly outside a `MenuRadioGroup`. */
export const useMenuRadio = (part: string) => {
  const context = use(MenuRadioContext);
  if (!context) {
    throw new Error(`<${part}> must be used inside a <MenuRadioGroup>.`);
  }
  return context;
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

/** Typeahead text for a label: the label itself when it is plain text. */
export const textOf = (label: React.ReactNode) =>
  typeof label === "string" || typeof label === "number"
    ? String(label)
    : undefined;
