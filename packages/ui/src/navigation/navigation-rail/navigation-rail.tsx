import { cn } from "@chatool/utils";

import NavigationRailRoot from "./navigation-rail-root";
import { type NavigationRailProps } from "./navigation-rail.types";
import {
  NAVIGATION_RAIL_HEADER,
  NAVIGATION_RAIL_LAYER,
  NAVIGATION_RAIL_SCRIM,
  navigationRailListVariants,
  navigationRailNavVariants,
  navigationRailVariants,
} from "./navigation-rail.variants";

/**
 * MD3 Expressive **navigation rail** — "lets people switch between UI views on
 * mid-sized devices": the primary destinations along the leading edge of
 * medium-and-larger windows, with an optional menu button and FAB on top.
 *
 * - **Collapsed ⇄ expanded** (`expanded` / `defaultExpanded` /
 *   `onExpandedChange`, usually from a `NavigationRailMenuButton`): 96dp ⇄
 *   220–360dp on Compose's default spatial spring. Items morph from
 *   icon-above-label to icon-beside-label without the icons moving, the FAB
 *   becomes an extended FAB, and `NavigationRailSection`s reveal secondary
 *   destinations.
 * - **Modal** (`modal`, per window class): expands over the content with a
 *   scrim; Escape / scrim press closes it, focus stays inside, the page
 *   doesn't scroll. `hideOnCollapse` hides it entirely until opened.
 * - **Layout**: `arrangement` top / center / bottom, `header`,
 *   `expandedWidth`, `collapsedLabels`, `indicator` hug / fill, `color`,
 *   `divider`, `elevated`.
 * - **Keyboard** (MD3): Tab — or the arrow keys, Home and End — between items;
 *   Enter / Space selects.
 *
 * A thin, **directive-free** wrapper: it resolves the classes on the server
 * and hands them to `NavigationRailRoot`, the `"use client"` island that owns
 * the state. Items, sections and the FAB are Server Components that style
 * themselves from the rail's state attributes, so a rail full of links still
 * renders in an RSC with no client code beyond the root, ripples and keys.
 */
const NavigationRail = ({
  arrangement,
  color,
  indicator,
  divider,
  elevated,
  layoutClassName,
  className,
  ...props
}: NavigationRailProps) => (
  <NavigationRailRoot
    {...props}
    classes={{
      layout: cn(
        navigationRailVariants({ color, indicator, elevated }),
        layoutClassName,
      ),
      layer: NAVIGATION_RAIL_LAYER,
      scrim: NAVIGATION_RAIL_SCRIM,
      nav: cn(navigationRailNavVariants({ arrangement, divider }), className),
      header: NAVIGATION_RAIL_HEADER,
      list: navigationRailListVariants({ arrangement }),
    }}
  />
);

export default NavigationRail;
