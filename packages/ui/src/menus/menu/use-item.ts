"use client";

import { useId } from "react";
import type * as React from "react";

import { useMenuRoot } from "./menu-context";
import { isRenderable } from "./menu-item-slots";

interface UseItemOptions {
  disabled: boolean | undefined;
  supportingText: React.ReactNode;
  onClick: React.MouseEventHandler<HTMLDivElement> | undefined;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

/**
 * What every item kind (action, checkbox, radio, submenu trigger) shares:
 *
 * - **Focusable disabled** (MD3: "disabled menu items can receive focus but
 *   aren't selectable"): with the root's `focusableWhenDisabled` (default),
 *   a disabled item is *not* disabled for Radix — so it stays in the arrow-key
 *   order — but is `aria-disabled`, styled disabled, and its activation is
 *   cancelled (`soft`: the item's `onSelect` handler bails out, and the click
 *   is `preventDefault`ed so a link doesn't navigate and a submenu trigger
 *   doesn't open). Otherwise Radix's own `disabled` skips it.
 * - **Name and description**: labelled by the label element only and
 *   described by the supporting text, unless the consumer names it.
 */
export const useItem = (part: string, options: UseItemOptions) => {
  const root = useMenuRoot(part);
  const soft = Boolean(options.disabled) && root.focusableWhenDisabled;
  const labelId = useId();
  const descriptionId = useId();
  const described = isRenderable(options.supportingText);

  const itemProps = {
    "data-menu-item": "",
    disabled: Boolean(options.disabled) && !soft,
    // Only when soft: an explicit `undefined` would override the
    // `aria-disabled` / `data-disabled` Radix sets for a real disabled item.
    ...(soft ? { "aria-disabled": true, "data-disabled": "" } : {}),
    "aria-labelledby":
      options["aria-labelledby"] ??
      (options["aria-label"] === undefined ? labelId : undefined),
    "aria-describedby":
      options["aria-describedby"] ?? (described ? descriptionId : undefined),
    onClick: (event: React.MouseEvent<HTMLDivElement>) => {
      if (soft) event.preventDefault();
      options.onClick?.(event);
    },
  };

  return {
    kind: root.kind,
    soft,
    labelId,
    supportingTextId: described ? descriptionId : undefined,
    itemProps,
  };
};
