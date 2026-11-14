"use client";

import { useCallback, useMemo } from "react";
import type * as React from "react";
import { ContextMenu, DropdownMenu } from "radix-ui";
import { cn } from "@chatool/utils";

import { COLLISION_PADDING } from "../config";
import {
  MenuSurfaceContext,
  mergeRefs,
  useMenuRoot,
  type MenuSurfaceContextValue,
} from "./menu-context";
import { type MenuContentProps } from "./menu.types";
import { menuContentVariants, menuDensity } from "./menu.variants";
import { overlayRoot, usePopup } from "./use-popup";

/**
 * The menu's popup (`role="menu"`) — the MD3 Expressive vertical menu
 * surface. Portalled next to its trigger (or, in a `ContextMenu`, at the
 * pointer) into the browser's **top layer**, flipped / shifted to stay in the
 * viewport (8dp from its edges), and scrolling inside the room left when it
 * doesn't fit.
 *
 * - `variant`: `standard` (surface-container-low) / `vibrant` (tertiary-
 *   container); `layout`: `standard` (one 16dp surface) / `grouped` (each
 *   `MenuGroup` its own surface, 2dp apart); `density`: 0 … -3.
 * - Motion: scales from 0.8 out of the trigger on the Expressive fast-spatial
 *   spring while fading in; fades out on close (`instant` on the root skips
 *   it). While a submenu is in use, this menu's corners relax to 8dp.
 * - Defaults: below the trigger, start-aligned (`side="bottom"`,
 *   `align="start"`, `sideOffset={0}` like Compose), arrow keys wrap
 *   (`loop`).
 */
const MenuContent = ({
  ref,
  className,
  children,
  variant = "standard",
  layout = "standard",
  density = 0,
  matchTriggerWidth = false,
  container,
  loop = true,
  align = "start",
  sideOffset = 0,
  collisionPadding = COLLISION_PADDING,
  onCloseAutoFocus,
  onFocus,
  onPointerMove,
  ...props
}: MenuContentProps) => {
  const root = useMenuRoot("MenuContent");
  const { triggerRef, kind } = root;

  // Hand focus back to the trigger as soon as the menu closes (not after the
  // exit animation), unless the consumer manages focus on close itself.
  const restoreFocus = useCallback(() => {
    triggerRef.current?.focus({ preventScroll: true });
  }, [triggerRef]);
  const popup = usePopup(
    root.open,
    kind === "dropdown" && !onCloseAutoFocus ? restoreFocus : undefined,
  );

  const surface = useMemo<MenuSurfaceContextValue>(
    () => ({ variant, density, layout, inGroup: false }),
    [variant, density, layout],
  );

  if (!popup.mounted) return null;

  const portal = container ?? overlayRoot(triggerRef.current);
  const contentProps = {
    ...props,
    ref: mergeRefs(ref, popup.ref),
    forceMount: true as const,
    "data-slot": "menu-content",
    "data-presence": popup.status,
    "data-variant": variant,
    "data-layout": layout,
    "data-density": density,
    loop,
    collisionPadding,
    onCloseAutoFocus,
    onFocus: (event: React.FocusEvent<HTMLDivElement>) => {
      popup.visit(event);
      onFocus?.(event);
    },
    onPointerMove: (event: React.PointerEvent<HTMLDivElement>) => {
      popup.visit(event);
      onPointerMove?.(event);
    },
    className: cn(
      menuContentVariants({
        variant,
        layout,
        matchTriggerWidth,
        instant: root.instant,
      }),
      menuDensity(density),
      className,
    ),
    children: (
      <MenuSurfaceContext value={surface}>{children}</MenuSurfaceContext>
    ),
  };

  if (kind === "context") {
    return (
      <ContextMenu.Portal forceMount container={portal}>
        <ContextMenu.Content {...contentProps} />
      </ContextMenu.Portal>
    );
  }

  return (
    <DropdownMenu.Portal forceMount container={portal}>
      <DropdownMenu.Content
        align={align}
        sideOffset={sideOffset}
        {...contentProps}
      />
    </DropdownMenu.Portal>
  );
};

export default MenuContent;
