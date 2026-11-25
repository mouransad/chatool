import { Children, isValidElement } from "react";
import type * as React from "react";
import { cn } from "@chatool/utils";

import NavigationKeys from "../navigation-keys";
import NavigationBarScroll from "./navigation-bar-scroll";
import { type NavigationBarProps } from "./navigation-bar.types";
import {
  NAVIGATION_BAR_LIST,
  centeredWidth,
  navigationBarLayoutClasses,
  navigationBarVariants,
} from "./navigation-bar.variants";

/**
 * MD3 Expressive **navigation bar** — "lets people switch between UI views on
 * smaller devices": 3–5 primary destinations at the bottom of compact and
 * medium windows (use a `NavigationRail` from expanded windows up, and never
 * both at once).
 *
 * - **Adaptive items** (`itemLayout`): vertical in compact windows, horizontal
 *   from medium (600px) by default, with Compose's equal-width / centered
 *   arrangements — all CSS media queries.
 * - **Placement**: `position` static / fixed / sticky, safe-area padding,
 *   `hideOnScroll` and `visible`.
 * - **Keyboard** (MD3): Tab moves between items, Enter / Space selects; the
 *   arrow keys, Home and End also move between them.
 *
 * A **Server Component** (no directive): items render server-side with their
 * selected state; the client pieces are islands — the press ripple, the
 * arrow-key handler and (only with `hideOnScroll`) the scroll watcher.
 *
 * Semantics: a `<nav>` landmark (named "Main" unless you pass `aria-label` /
 * `aria-labelledby`) around a list of links / buttons; the selected one has
 * `aria-current`.
 */
const NavigationBar = ({
  itemLayout,
  arrangement,
  position,
  hideOnScroll = false,
  scrollContainer,
  visible = true,
  safeArea = true,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: NavigationBarProps) => {
  const count = Children.toArray(children).filter(isValidElement).length;

  return (
    <nav
      data-slot="nav-bar"
      aria-label={ariaLabelledBy ? ariaLabel : (ariaLabel ?? "Main")}
      aria-labelledby={ariaLabelledBy}
      data-hidden={visible ? undefined : ""}
      inert={visible ? undefined : true}
      className={cn(
        navigationBarVariants({ arrangement, position, safeArea, visible }),
        navigationBarLayoutClasses(itemLayout),
        className,
      )}
      style={
        {
          "--_nb-cw": centeredWidth(count),
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <ul data-slot="nav-bar-list" role="list" className={NAVIGATION_BAR_LIST}>
        {children}
      </ul>
      <NavigationKeys orientation="horizontal" />
      {hideOnScroll ? (
        <NavigationBarScroll scrollContainer={scrollContainer} />
      ) : null}
    </nav>
  );
};

export default NavigationBar;
