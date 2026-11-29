"use client";

import { useContext, useId, useLayoutEffect, useRef, useState } from "react";
import ChevronDown from "@chatool/icons/KeyboardArrowDownRounded";
import { cn } from "@chatool/utils";

import Ripple from "../../buttons/ripple";
import { AccordionContext } from "./accordion-context";
import { type AccordionItemProps } from "./accordion.types";
import {
  HEADER,
  INDICATOR,
  INDICATOR_GLYPH,
  ITEM,
  PANEL,
  PANEL_BODY,
  PANEL_CLIP,
  PANEL_STATE,
  TRIGGER,
} from "./accordion.variants";

const HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

const AccordionItem = ({
  value,
  label,
  supportingText,
  leading,
  trailingAction,
  indicator,
  disabled,
  headingLevel,
  region,
  lazy,
  triggerProps,
  panelProps,
  children,
  className,
  ...props
}: AccordionItemProps) => {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionItem must be used within Accordion.");

  const open = context.openValues.includes(value);
  const locked = open && !context.collapsible;
  const state = open ? "open" : "closed";
  const Heading = HEADINGS[(headingLevel ?? context.headingLevel) - 1]!;
  const id = useId();
  const triggerId = triggerProps?.id ?? `${id}-trigger`;
  const panelId = panelProps?.id ?? `${id}-panel`;
  const labelId = `${id}-label`;
  const descriptionId =
    supportingText == null || supportingText === false || supportingText === ""
      ? undefined
      : `${id}-description`;
  const describedBy =
    [descriptionId, triggerProps?.["aria-describedby"]]
      .filter(Boolean)
      .join(" ") || undefined;

  const [hasOpened, setHasOpened] = useState(open);
  if (lazy && open && !hasOpened) setHasOpened(true);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open && panel?.contains(panel.ownerDocument.activeElement)) {
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  return (
    <div
      {...props}
      data-slot="accordion-item"
      data-state={state}
      data-disabled={disabled || undefined}
      className={cn(ITEM, className)}
    >
      <div data-slot="accordion-header" className={HEADER}>
        <Heading
          data-slot="accordion-heading"
          className="min-w-0 flex-1 rounded-[inherit]"
        >
          <button
            {...triggerProps}
            ref={triggerRef}
            id={triggerId}
            type="button"
            disabled={disabled}
            aria-disabled={locked || undefined}
            aria-expanded={open}
            aria-controls={panelId}
            aria-labelledby={
              triggerProps?.["aria-labelledby"] ??
              (triggerProps?.["aria-label"] == null ? labelId : undefined)
            }
            aria-describedby={describedBy}
            data-slot="accordion-trigger"
            data-state={state}
            data-supporting={descriptionId ? "" : undefined}
            className={cn(TRIGGER, triggerProps?.className)}
            onClick={(event) => {
              if (locked) return;
              triggerProps?.onClick?.(event);
              if (!event.defaultPrevented) context.toggle(value);
            }}
          >
            <Ripple className="motion-reduce:hidden" />
            {leading != null && (
              <span
                aria-hidden
                data-slot="accordion-leading"
                className="[&>svg]:size-5 inline-flex shrink-0 items-center text-on-surface-variant"
              >
                {leading}
              </span>
            )}
            <span className="min-w-0 gap-0.5 grid flex-1 wrap-break-word">
              <span
                id={labelId}
                data-slot="accordion-label"
                className="text-body-large"
              >
                {label}
              </span>
              {descriptionId && (
                <span
                  id={descriptionId}
                  data-slot="accordion-description"
                  className="text-body-medium text-[color:var(--md-comp-accordion-supporting-color,var(--md-sys-color-on-surface-variant))]"
                >
                  {supportingText}
                </span>
              )}
            </span>
            <span
              aria-hidden
              data-slot="accordion-indicator"
              className={INDICATOR}
            >
              <span className={INDICATOR_GLYPH}>
                {indicator ?? <ChevronDown />}
              </span>
            </span>
          </button>
        </Heading>
        {trailingAction != null && (
          <div data-slot="accordion-action" className="pe-2 shrink-0">
            {trailingAction}
          </div>
        )}
      </div>
      <div
        {...panelProps}
        ref={panelRef}
        id={panelId}
        role={region ? "region" : undefined}
        aria-labelledby={region ? triggerId : undefined}
        inert={!open}
        data-slot="accordion-panel"
        data-state={state}
        className={cn(PANEL, PANEL_STATE, panelProps?.className)}
      >
        <div className={PANEL_CLIP}>
          {(!lazy || open || hasOpened) && (
            <div data-slot="accordion-panel-body" className={PANEL_BODY}>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;
