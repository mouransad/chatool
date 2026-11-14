"use client";

import { ContextMenu } from "radix-ui";

import { mergeRefs, useMenuRoot } from "./menu-context";
import { type ContextMenuTriggerProps } from "./menu.types";

/**
 * The region of a `ContextMenu`: a secondary click (right click, two-finger
 * tap) or a touch long press inside it opens the menu at the pointer. A
 * `<span>` by default; `asChild` makes your element the region. `disabled`
 * leaves the browser's own context menu in place.
 */
const ContextMenuTrigger = ({ ref, ...props }: ContextMenuTriggerProps) => {
  const root = useMenuRoot("ContextMenuTrigger");
  return (
    <ContextMenu.Trigger
      ref={mergeRefs(ref, root.triggerRef)}
      data-slot="context-menu-trigger"
      {...props}
    />
  );
};

export default ContextMenuTrigger;
