import { Fragment } from "react";
import ChevronRight from "@chatool/icons/ChevronRightRounded";
import MoreHoriz from "@chatool/icons/MoreHorizRounded";
import { cn } from "@chatool/utils";

import BreadcrumbOverflow from "./breadcrumb-overflow";
import type {
  BreadcrumbItem,
  BreadcrumbLinkProps,
  BreadcrumbsProps,
} from "./breadcrumbs.types";
import {
  BREADCRUMBS_CANDIDATE,
  BREADCRUMBS_CONTROL,
  BREADCRUMBS_CURRENT,
  BREADCRUMBS_ICON,
  BREADCRUMBS_ITEM,
  BREADCRUMBS_LIST,
  BREADCRUMBS_OVERFLOW,
  BREADCRUMBS_PILL,
  BREADCRUMBS_SEPARATOR,
  BREADCRUMBS_STATE_LAYER,
  breadcrumbsVariants,
} from "./breadcrumbs.variants";

const Breadcrumbs = ({
  items,
  current,
  collapse = "responsive",
  maxItems = 4,
  variant,
  size,
  separator = <ChevronRight className="size-full rtl:rotate-180" />,
  overflowLabel = "Show more breadcrumb levels",
  renderLink,
  classNames,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: BreadcrumbsProps) => {
  if (!items.length) return null;

  const limit = Number.isFinite(maxItems)
    ? Math.max(4, Math.floor(maxItems))
    : 4;
  const omittedCount =
    collapse !== "never" && items.length + 1 > limit
      ? items.length + 2 - limit
      : 0;
  const omitted = items.slice(1, 1 + omittedCount);
  const divider = separator != null && (
    <span
      data-slot="breadcrumb-separator"
      aria-hidden="true"
      className={cn(BREADCRUMBS_SEPARATOR, classNames?.separator)}
    >
      {separator}
    </span>
  );
  const link = (item: BreadcrumbItem, linkProps: BreadcrumbLinkProps) =>
    renderLink ? renderLink(linkProps, item) : <a {...linkProps} />;
  const icon = (node: BreadcrumbItem["icon"]) =>
    node != null && (
      <span
        data-slot="breadcrumb-icon"
        aria-hidden="true"
        className={cn(BREADCRUMBS_ICON, classNames?.icon)}
      >
        {node}
      </span>
    );
  const label = (text: string, className?: string) => (
    <bdi
      data-slot="breadcrumb-label"
      className={cn("min-w-0 wrap-anywhere", className, classNames?.label)}
    >
      {text}
    </bdi>
  );

  return (
    <nav
      data-slot="breadcrumbs"
      aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : "Breadcrumbs")}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        breadcrumbsVariants({
          variant: variant ?? undefined,
          size: size ?? undefined,
        }),
        className,
      )}
      {...props}
    >
      <ol
        role="list"
        data-slot="breadcrumb-list"
        data-collapse={collapse}
        className={cn(BREADCRUMBS_LIST, classNames?.list)}
      >
        {items.map((item, index) => {
          const candidate = index > 0 && index <= omittedCount;

          return (
            <Fragment key={item.id ?? item.href}>
              <li
                data-slot="breadcrumb-item"
                data-breadcrumb-candidate={candidate ? "" : undefined}
                className={cn(
                  BREADCRUMBS_ITEM,
                  candidate && BREADCRUMBS_CANDIDATE,
                  classNames?.item,
                )}
              >
                {index > 0 && divider}
                {link(item, {
                  href: item.href,
                  "data-slot": "breadcrumb-link",
                  className: cn(BREADCRUMBS_CONTROL, classNames?.link),
                  children: (
                    <span
                      className={cn(BREADCRUMBS_PILL, BREADCRUMBS_STATE_LAYER)}
                    >
                      {icon(item.icon)}
                      {label(
                        item.label,
                        "group-hover/breadcrumb-control:underline group-focus-visible/breadcrumb-control:underline forced-colors:underline",
                      )}
                    </span>
                  ),
                })}
              </li>
              {index === 0 && omittedCount > 0 && (
                <li
                  data-slot="breadcrumb-overflow"
                  data-breadcrumb-overflow=""
                  className={cn(BREADCRUMBS_ITEM, BREADCRUMBS_OVERFLOW)}
                >
                  {divider}
                  <BreadcrumbOverflow
                    label={overflowLabel}
                    triggerClassName={cn(
                      BREADCRUMBS_CONTROL,
                      classNames?.overflowTrigger,
                    )}
                    contentClassName={classNames?.overflowContent}
                    itemClassName={classNames?.overflowItem}
                    trigger={
                      <span
                        className={cn(
                          BREADCRUMBS_PILL,
                          BREADCRUMBS_STATE_LAYER,
                        )}
                      >
                        {icon(<MoreHoriz />)}
                      </span>
                    }
                    items={omitted.map((ancestor) => ({
                      id: ancestor.id ?? ancestor.href,
                      label: ancestor.label,
                      icon: ancestor.icon,
                      link: link(ancestor, {
                        href: ancestor.href,
                        children: <bdi>{ancestor.label}</bdi>,
                      }),
                    }))}
                  />
                </li>
              )}
            </Fragment>
          );
        })}
        <li
          aria-current="page"
          data-slot="breadcrumb-item"
          className={cn(BREADCRUMBS_ITEM, classNames?.item)}
        >
          {divider}
          <span
            data-slot="breadcrumb-current"
            className={cn(
              BREADCRUMBS_PILL,
              BREADCRUMBS_CURRENT,
              classNames?.current,
            )}
          >
            {icon(current.icon)}
            {label(current.label)}
          </span>
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
