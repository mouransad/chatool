import type * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@chatool/utils";

import Badge from "../badges/badge/badge";
import { type BadgeProps } from "../badges/badge/badge.types";
import { badgeContent } from "../badges/format";
import Ripple from "../buttons/ripple";
import {
  FRAME,
  ICON,
  ICON_BADGE,
  ICON_BADGE_POSITION,
  INDICATOR,
  ITEM,
  ITEM_SELECTOR,
  LABEL,
  RIPPLE,
  TOP_LABEL,
  TOP_LABEL_ROW,
  TRACK,
  TRAILING_BADGE,
} from "./config";
import {
  type NavigationItemBadge,
  type NavigationItemProps,
} from "./navigation-item.types";

interface NavigationItemViewProps extends NavigationItemProps {
  /** `data-slot` of the wrapping `<li>` (`nav-bar-item` / `nav-rail-item`). */
  slot: string;
  /** Container-specific classes for the `<li>`. */
  liClassName?: string;
}

/** Normalize the `badge` prop into `Badge` props (or nothing). */
const toBadgeProps = (
  badge: NavigationItemBadge | undefined,
): Omit<BadgeProps, "children"> | null => {
  if (badge === undefined || badge === null || badge === false) return null;
  if (badge === true) return {};
  if (typeof badge === "number" || typeof badge === "string") {
    return { value: badge };
  }
  return badge;
};

/**
 * What the badge adds to the item's accessible name: its `label`, else the
 * full value ("1234") or MD3's "New notification" for a dot — nothing when
 * it's hidden (`invisible`, or a zero count).
 */
const spokenBadge = (badge: Omit<BadgeProps, "children">): string => {
  const content = badgeContent({
    value: badge.value,
    max: badge.max ?? 999,
    maxLength: badge.maxLength ?? 4,
    showZero: badge.showZero ?? false,
    locale: badge.locale,
  });
  if (badge.invisible || content.empty) return "";
  return badge.label ?? content.spoken;
};

/**
 * The MD3 Expressive **navigation item** shared by `NavigationBarItem` and
 * `NavigationRailItem` — Compose's `NavigationItem` / `AnimatedNavigationItem`
 * as one server-rendered DOM. It reads its whole layout from locals its
 * container sets (see `config.ts`), so the same markup is a bar's vertical or
 * horizontal item, or a rail's collapsed or expanded item, and morphs between
 * them on the container's springs. No directive, no state: the only client
 * code is the shared press `Ripple` (clipped to the indicator, triggered by a
 * press anywhere on the item).
 *
 * Semantics: an `<li>` holding a link (`href`), a button, or the consumer's
 * own element (`asChild`), with `aria-current` on the selected destination.
 * The icon is decorative; the label is the accessible name (the visible
 * below-the-icon copy is `aria-hidden`), followed by the badge's text.
 */
const NavigationItem = ({
  slot,
  liClassName,
  wrapperClassName,
  icon,
  selectedIcon,
  label,
  selected = false,
  badge,
  disabled = false,
  current = "page",
  href,
  type,
  asChild = false,
  className,
  children,
  ref,
  tabIndex,
  ...props
}: NavigationItemViewProps) => {
  const isLink = !asChild && href !== undefined;
  const Comp = (
    asChild ? Slot.Root : isLink ? "a" : "button"
  ) as React.ElementType;

  const badgeProps = toBadgeProps(badge);
  const glyph = selected && selectedIcon != null ? selectedIcon : icon;
  const spoken = badgeProps ? spokenBadge(badgeProps) : "";

  const elementProps: Record<string, unknown> = {};
  if (isLink) {
    // A disabled link has no destination: drop `href` (so it isn't a link
    // the browser can follow or Tab to) and say why it's inert.
    if (!disabled) elementProps.href = href;
  } else if (!asChild) {
    elementProps.type = type ?? "button";
    if (disabled) elementProps.disabled = true;
  }
  if (disabled && (isLink || asChild)) {
    elementProps["aria-disabled"] = true;
    elementProps.tabIndex = -1;
    if (isLink) elementProps.role = "link";
  }

  const content = (
    <>
      <span data-slot="nav-item-frame" className={FRAME}>
        <span data-slot="nav-item-track" aria-hidden className={TRACK}>
          <span data-slot="nav-item-indicator" className={INDICATOR} />
          <Ripple hostSelector={ITEM_SELECTOR} className={RIPPLE} />
        </span>
        <span data-slot="nav-item-icon" aria-hidden className={ICON}>
          {glyph}
          {badgeProps ? (
            // On the icon's upper trailing corner with the MD3 offsets — the
            // same geometry as an anchored `Badge`, but in a wrapper the
            // container can fade (an expanded rail moves it beside the label).
            <span data-slot="nav-item-badge" className={ICON_BADGE}>
              <Badge
                {...badgeProps}
                label=""
                className={cn(ICON_BADGE_POSITION, badgeProps.className)}
              />
            </span>
          ) : null}
        </span>
        <span data-slot="nav-item-label" className={LABEL}>
          {label}
        </span>
        {badgeProps ? (
          // MD3: "In expanded nav rails, the badge should be placed next to
          // the label text." A second, decorative copy that containers show
          // (and the icon's copy hides) through locals.
          <span
            data-slot="nav-item-trailing-badge"
            aria-hidden
            className={TRAILING_BADGE}
          >
            <Badge {...badgeProps} label="" />
          </span>
        ) : null}
        {spoken === "" ? null : <span className="sr-only">, {spoken}</span>}
      </span>
      <span
        data-slot="nav-item-top-label"
        aria-hidden
        className={TOP_LABEL_ROW}
      >
        <span className={TOP_LABEL}>{label}</span>
      </span>
    </>
  );

  return (
    <li
      data-slot={slot}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      className={cn("flex list-none", liClassName, wrapperClassName)}
    >
      <Comp
        ref={ref}
        data-slot="nav-item"
        data-nav-item=""
        data-selected={selected || undefined}
        aria-current={selected ? current : undefined}
        tabIndex={tabIndex}
        className={cn(ITEM, className)}
        {...elementProps}
        {...props}
      >
        {/* With `asChild`, the child (e.g. a router `<Link>`) becomes the
            item and our content fills it. `Slottable` must be a direct
            child of the Slot. */}
        {asChild ? <Slot.Slottable>{children}</Slot.Slottable> : null}
        {content}
      </Comp>
    </li>
  );
};

export default NavigationItem;
