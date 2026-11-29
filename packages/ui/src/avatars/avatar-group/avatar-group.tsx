import { Children, isValidElement } from "react";
import type { CSSProperties } from "react";
import { cn } from "@chatool/utils";

import { AVATAR_PAINT_IN_FORCED_COLORS } from "../config";
import type { AvatarGroupProps } from "./avatar-group.types";
import {
  avatarGroupVariants,
  OVERFLOW_TRIGGER,
  STACK_ITEM,
} from "./avatar-group.variants";

const AvatarGroup = ({
  children,
  size,
  shape,
  layout = "stack",
  maxVisible = 4,
  total,
  locale = "en",
  overflowLabel,
  overflowHref,
  renderOverflow,
  itemClassName,
  overflowClassName,
  className,
  ...props
}: AvatarGroupProps) => {
  const avatars = Children.toArray(children);
  const limit = Number.isNaN(maxVisible)
    ? 4
    : Math.max(0, Math.trunc(maxVisible));
  const visible = avatars.slice(0, limit);
  const knownTotal = Math.trunc(total ?? 0);
  const count =
    Math.max(
      avatars.length,
      Number.isSafeInteger(knownTotal) ? knownTotal : 0,
    ) - visible.length;
  if (!visible.length && count === 0) return null;

  const stacked = layout !== "row";
  const Overflow = overflowHref ? "a" : "span";
  const digits =
    count > 0
      ? new Intl.NumberFormat(locale, { useGrouping: false }).format(count)
      : "";

  const label =
    typeof overflowLabel === "function"
      ? count > 0
        ? overflowLabel(count, digits)
        : ""
      : (overflowLabel ??
        `${digits} more ${count === 1 ? "person" : "people"}`);
  const visual = (
    <span
      data-slot="avatar-group-count"
      aria-hidden="true"
      dir="ltr"
      className={cn(
        "inline-grid h-(--avatar-diameter) min-w-(--avatar-diameter) place-items-center rounded-full bg-[color:var(--md-comp-avatar-group-overflow-color,var(--avatar-counter-state,var(--md-sys-color-surface-container-highest)))] px-[max(0.25rem,calc(var(--avatar-diameter)*0.14))] font-(family-name:--md-sys-typescale-label-large-font) text-[length:min(var(--avatar-text-size),var(--md-sys-typescale-label-large-size))] leading-none font-(--md-sys-typescale-label-large-weight) text-[color:var(--md-comp-avatar-group-overflow-text-color,var(--md-sys-color-on-surface))] tabular-nums",
        AVATAR_PAINT_IN_FORCED_COLORS,
      )}
    >
      +{digits}
    </span>
  );

  return (
    <ul
      data-slot="avatar-group"
      data-layout={stacked ? "stack" : "row"}
      role="list"
      className={cn(
        avatarGroupVariants({ size, shape, layout: stacked ? "stack" : "row" }),
        className,
      )}
      {...props}
    >
      {visible.map((avatar, index) => (
        <li
          key={(isValidElement(avatar) && avatar.key) || index}
          data-slot="avatar-group-item"
          className={cn(
            "relative flex shrink-0 items-center",
            stacked && STACK_ITEM,
            itemClassName,
          )}
          style={
            stacked
              ? ({
                  "--avatar-group-order": visible.length - index,
                } as CSSProperties)
              : undefined
          }
        >
          {avatar}
        </li>
      ))}
      {count > 0 && (
        <li
          data-slot="avatar-group-overflow"
          className={cn(
            "flex shrink-0 items-center",
            stacked && "not-first:ms-[var(--md-comp-avatar-group-gap,0.5rem)]",
            overflowClassName,
          )}
        >
          {renderOverflow ? (
            renderOverflow({
              count,
              label,
              visual,
              triggerClassName: OVERFLOW_TRIGGER,
            })
          ) : (
            <Overflow
              href={overflowHref}
              className={overflowHref ? OVERFLOW_TRIGGER : "inline-grid"}
            >
              {visual}
              <span className="sr-only">{label}</span>
            </Overflow>
          )}
        </li>
      )}
    </ul>
  );
};

export default AvatarGroup;
