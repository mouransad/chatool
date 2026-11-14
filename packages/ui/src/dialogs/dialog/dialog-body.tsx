"use client";

import { cn } from "@chatool/utils";

import Divider from "../../dividers/divider/divider";
import {
  DialogBodyContext,
  mergeRefs,
  useDialogContent,
} from "./dialog-context";
import { type DialogBodyProps } from "./dialog.types";
import {
  dialogBodyVariants,
  dialogBodyWrapperVariants,
  dialogDividerVariants,
} from "./dialog.variants";
import { useScrollEdges } from "./use-scroll-edges";

/** A 1px sentinel the scroll observer watches (an edge of the content). */
const ANCHOR = "pointer-events-none -mb-px h-px shrink-0";

/**
 * The dialog's **content region** — supporting text, lists, pickers, form
 * fields. MD3: "even when scrolling is required, the dialog title is pinned
 * at the top, with buttons pinned at the bottom", so only this scrolls (its
 * scroll never chains to the page). MD3's optional **dividers** appear at
 * its top / bottom edge while content is scrolled away beneath them
 * (`dividers="auto"`), or `always` / `never`.
 *
 * `className`, `ref` and the remaining props go to the scrolling element;
 * `wrapperClassName` to the non-scrolling wrapper around it.
 */
const DialogBody = ({
  ref,
  className,
  wrapperClassName,
  dividers = "auto",
  children,
  ...props
}: DialogBodyProps) => {
  const { layout } = useDialogContent("DialogBody");
  const edges = useScrollEdges();

  return (
    <div
      ref={edges.wrapperRef}
      data-slot="dialog-body-wrapper"
      className={cn(dialogBodyWrapperVariants({ layout }), wrapperClassName)}
    >
      {dividers !== "never" && (
        <Divider
          data-slot="dialog-divider"
          className={dialogDividerVariants({ edge: "top", mode: dividers })}
        />
      )}
      <div
        ref={mergeRefs(edges.scrollerRef, ref)}
        data-slot="dialog-body"
        className={cn(dialogBodyVariants(), className)}
        {...props}
      >
        <div ref={edges.topRef} aria-hidden="true" className={ANCHOR} />
        <DialogBodyContext value={true}>{children}</DialogBodyContext>
        <div ref={edges.bottomRef} aria-hidden="true" className={ANCHOR} />
      </div>
      {dividers !== "never" && (
        <Divider
          data-slot="dialog-divider"
          className={dialogDividerVariants({ edge: "bottom", mode: dividers })}
        />
      )}
    </div>
  );
};

export default DialogBody;
