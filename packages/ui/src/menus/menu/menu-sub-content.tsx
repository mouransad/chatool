"use client";

import { use, useMemo } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import {
  COLLISION_PADDING,
  SUB_ALIGN_OFFSET,
  SUB_SIDE_OFFSET,
} from "../config";
import {
  MenuSurfaceContext,
  mergeRefs,
  primitives,
  useMenuRoot,
  useMenuSub,
  type MenuSurfaceContextValue,
} from "./menu-context";
import { type MenuSubContentProps } from "./menu.types";
import { menuContentVariants, menuDensity } from "./menu.variants";
import { overlayRoot, usePopup } from "./use-popup";

/**
 * A submenu's popup — the same surface and motion as `MenuContent`, placed at
 * the inline end of its trigger item (flipping to the other side when there's
 * no room): 2dp beside the parent menu, with its first item level with the
 * trigger. Inherits the parent's `variant` / `density` unless set. While the
 * pointer is back in the parent (or before it first enters), its corners
 * relax to 8dp — MD3's active-menu shape morph.
 */
const MenuSubContent = ({
  ref,
  className,
  children,
  variant,
  layout = "standard",
  density,
  container,
  loop = true,
  sideOffset = SUB_SIDE_OFFSET,
  alignOffset = SUB_ALIGN_OFFSET,
  collisionPadding = COLLISION_PADDING,
  onFocus,
  onPointerMove,
  ...props
}: MenuSubContentProps) => {
  const root = useMenuRoot("MenuSubContent");
  const sub = useMenuSub("MenuSubContent");
  const parent = use(MenuSurfaceContext);
  const P = primitives(root.kind);
  const popup = usePopup(sub.open);

  const resolvedVariant = variant ?? parent?.variant ?? "standard";
  const resolvedDensity = density ?? parent?.density ?? 0;
  const surface = useMemo<MenuSurfaceContextValue>(
    () => ({
      variant: resolvedVariant,
      density: resolvedDensity,
      layout,
      inGroup: false,
    }),
    [resolvedVariant, resolvedDensity, layout],
  );

  if (!popup.mounted) return null;

  return (
    <P.Portal
      forceMount
      container={container ?? overlayRoot(root.triggerRef.current)}
    >
      <P.SubContent
        {...props}
        ref={mergeRefs(ref, popup.ref)}
        forceMount
        data-slot="menu-sub-content"
        data-presence={popup.status}
        data-variant={resolvedVariant}
        data-layout={layout}
        data-density={resolvedDensity}
        loop={loop}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        onFocus={(event: React.FocusEvent<HTMLDivElement>) => {
          popup.visit(event);
          onFocus?.(event);
        }}
        onPointerMove={(event: React.PointerEvent<HTMLDivElement>) => {
          popup.visit(event);
          onPointerMove?.(event);
        }}
        className={cn(
          menuContentVariants({
            variant: resolvedVariant,
            layout,
            instant: root.instant,
          }),
          menuDensity(resolvedDensity),
          className,
        )}
      >
        <MenuSurfaceContext value={surface}>{children}</MenuSurfaceContext>
      </P.SubContent>
    </P.Portal>
  );
};

export default MenuSubContent;
