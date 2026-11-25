"use client";

import { useMemo } from "react";
import type * as React from "react";

import NavigationKeys from "../navigation-keys";
import NavigationRailContext from "./navigation-rail-context";
import { type NavigationRailProps } from "./navigation-rail.types";
import { useLogic } from "./use-logic";

export interface NavigationRailRootProps extends Omit<
  NavigationRailProps,
  | "arrangement"
  | "color"
  | "indicator"
  | "divider"
  | "elevated"
  | "layoutClassName"
> {
  /** Resolved classes from the server wrapper (this island imports no variants). */
  classes: {
    layout: string;
    layer: string;
    scrim: string;
    nav: string;
    header: string;
    list: string;
  };
}

/**
 * The `NavigationRail` root — a `"use client"` island with its **own internal
 * `tsdown` entry**, so the public `navigation-rail.mjs` barrel (and every
 * item, section and the FAB in it) stays directive-free. `NavigationRail` (the
 * server wrapper) resolves every class and renders this; it must import
 * nothing from `../config.ts` / the variants files at runtime, or the bundler
 * hoists them into a shared chunk and the client boundary breaks.
 *
 * It renders the layout box (`data-slot="nav-rail"`, which carries the state
 * attributes every descendant styles itself from), the layer (promoted to the
 * top layer for a modal expansion), the scrim and the `<nav>` landmark with
 * its header and item list, and provides the rail context.
 */
const NavigationRailRoot = ({
  classes,
  id,
  expanded,
  defaultExpanded = false,
  onExpandedChange,
  modal = false,
  hideOnCollapse = false,
  collapseOnSelect = true,
  expandedWidth = "auto",
  collapsedLabels = true,
  header,
  children,
  ref,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: NavigationRailRootProps) => {
  const logic = useLogic({
    id,
    expanded,
    defaultExpanded,
    onExpandedChange,
    modal,
    hideOnCollapse,
    collapseOnSelect,
    expandedWidth,
  });

  const { open, modalActive, hideActive, navId, setExpanded, toggle } = logic;
  const context = useMemo(
    () => ({ expanded: open, setExpanded, toggle, modal: modalActive, navId }),
    [open, setExpanded, toggle, modalActive, navId],
  );

  // A hidden rail lays its items out expanded (it slides in at full width).
  const layoutExpanded = open || hideActive;
  const fixedWidth =
    expandedWidth === "auto"
      ? undefined
      : typeof expandedWidth === "number"
        ? `${expandedWidth}px`
        : expandedWidth;

  const setNavRef = (node: HTMLElement | null) => {
    logic.navRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) (ref as React.RefObject<HTMLElement | null>).current = node;
  };

  return (
    <NavigationRailContext value={context}>
      <div
        ref={logic.layoutRef}
        data-slot="nav-rail"
        data-expanded={layoutExpanded}
        data-open={open}
        data-modal={modalActive}
        data-hide-on-collapse={hideActive || undefined}
        data-hidden={(hideActive && !open) || undefined}
        data-labels={collapsedLabels}
        className={classes.layout}
        style={
          fixedWidth
            ? ({ "--_nr-ew": fixedWidth } as React.CSSProperties)
            : undefined
        }
      >
        <div
          ref={logic.layerRef}
          data-slot="nav-rail-layer"
          className={classes.layer}
        >
          {modalActive ? (
            <div
              data-slot="nav-rail-scrim"
              aria-hidden
              className={classes.scrim}
              onClick={() => setExpanded(false)}
            />
          ) : null}
          <nav
            ref={setNavRef}
            id={navId}
            data-slot="nav-rail-container"
            aria-label={ariaLabelledBy ? ariaLabel : (ariaLabel ?? "Main")}
            aria-labelledby={ariaLabelledBy}
            // A rail hidden while collapsed leaves the Tab order and the
            // accessibility tree (its `visibility` also flips after the slide).
            inert={hideActive && !open ? true : undefined}
            className={classes.nav}
            {...props}
          >
            {header == null || header === false ? null : (
              <div data-slot="nav-rail-header" className={classes.header}>
                {header}
              </div>
            )}
            <ul data-slot="nav-rail-list" role="list" className={classes.list}>
              {children}
            </ul>
            <NavigationKeys orientation="vertical" />
          </nav>
        </div>
      </div>
    </NavigationRailContext>
  );
};

export default NavigationRailRoot;
