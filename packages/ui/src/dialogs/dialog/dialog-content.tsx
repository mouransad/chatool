"use client";

import { createPortal } from "react-dom";
import { cn } from "@chatool/utils";

import { FROM_BELOW } from "../config";
import DialogActions from "./dialog-actions";
import DialogCloseButton from "./dialog-close-button";
import {
  DialogContentContext,
  mergeRefs,
  useDialogRoot,
} from "./dialog-context";
import DialogHeadline from "./dialog-headline";
import DialogIcon from "./dialog-icon";
import DialogSupportingText from "./dialog-supporting-text";
import { type DialogContentProps } from "./dialog.types";
import {
  dialogContainerVariants,
  dialogLayerVariants,
  dialogScrimVariants,
  dialogSurfaceVariants,
} from "./dialog.variants";
import { useLogic } from "./use-logic";

/**
 * The dialog itself: a native **`<dialog>`** opened with `showModal()`, so it
 * renders in the browser's **top layer** (no `z-index`, no portal needed),
 * the rest of the page is inert to pointers, keyboard and assistive
 * technology, and page scroll is locked. Inside: the 32% **scrim** and the
 * MD3 **surface** holding the parts (`DialogIcon`, `DialogHeadline`,
 * `DialogBody` / `DialogSupportingText`, `DialogActions`, `DialogHeader`,
 * `DialogCloseButton`, `DialogForm`).
 *
 * - **Variants:** `basic` (28dp corners, surface-container-high, 280–560dp,
 *   `position`-able), `full-screen`, or `adaptive` (full-screen < 600dp).
 *   `density="compact"` for desktop.
 * - **Motion:** Material Web's choreography on M3 Expressive springs — the
 *   container grows from 35% while sliding 50px into place, content and
 *   actions fade in after it; exits fade out in 150ms. `instant` skips it.
 * - **A11y:** `role="alertdialog"` (basic, per MD3) or `dialog`,
 *   `aria-modal`, labelled by the headline and described by the supporting
 *   text; focus lands on the first interactive element (or `initialFocus`),
 *   Tab cycles, Escape / back and a scrim press close (`dismissible`), focus
 *   returns to the trigger.
 *
 * `className`, `ref` and the remaining props go to the surface; the ARIA
 * label props go to the `<dialog>`. Shorthand props (`icon`, `headline`,
 * `supportingText`, `actions`, `closeButton`) build the common layout.
 */
const DialogContent = ({
  ref,
  className,
  children,
  variant,
  position = "center",
  density = "default",
  role,
  dismissible,
  closeOnEscape,
  closeOnScrimClick,
  initialFocus,
  returnFocus,
  trapFocus,
  instant = false,
  keepMounted = false,
  container,
  describe,
  onEscapeKeyDown,
  onScrimClick,
  onOpenAutoFocus,
  onCloseAutoFocus,
  icon,
  headline,
  supportingText,
  actions,
  closeButton,
  dialogRef: dialogRefProp,
  layerClassName,
  scrimClassName,
  containerClassName,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: DialogContentProps) => {
  const root = useDialogRoot("DialogContent");
  const logic = useLogic({
    root,
    props: {
      variant,
      density,
      role,
      dismissible,
      closeOnEscape,
      closeOnScrimClick,
      initialFocus,
      returnFocus,
      trapFocus,
      keepMounted,
      describe,
      onEscapeKeyDown,
      onScrimClick,
      onOpenAutoFocus,
      onCloseAutoFocus,
    },
  });

  if (!logic.mounted) return null;

  const { layout } = logic;
  const closeLabel = typeof closeButton === "string" ? closeButton : undefined;

  const element = (
    <dialog
      id={root.contentId}
      ref={mergeRefs(logic.dialogRef, dialogRefProp)}
      data-slot="dialog"
      data-state={logic.status}
      data-layout={layout}
      data-position={layout === "basic" ? position : undefined}
      role={logic.role}
      aria-modal="true"
      aria-label={ariaLabel}
      aria-labelledby={
        ariaLabelledBy ?? (ariaLabel ? undefined : logic.labelledBy)
      }
      aria-describedby={ariaDescribedBy ?? logic.describedBy}
      className={cn(
        dialogLayerVariants({ layout, position, instant }),
        layerClassName,
      )}
      {...logic.handlers}
    >
      <div
        data-slot="dialog-scrim"
        aria-hidden="true"
        className={cn(dialogScrimVariants({ layout }), scrimClassName)}
      />
      <div
        ref={mergeRefs(logic.surfaceRef, ref)}
        data-slot="dialog-surface"
        data-layout={layout}
        data-density={density}
        tabIndex={-1}
        className={cn(
          dialogSurfaceVariants({
            layout,
            density,
            fromBelow: FROM_BELOW.has(position),
          }),
          className,
        )}
        {...props}
      >
        <div
          data-slot="dialog-container"
          className={cn(dialogContainerVariants(), containerClassName)}
        >
          <DialogContentContext value={logic.contentContext}>
            {icon != null && <DialogIcon>{icon}</DialogIcon>}
            {headline != null && <DialogHeadline>{headline}</DialogHeadline>}
            {supportingText != null && (
              <DialogSupportingText>{supportingText}</DialogSupportingText>
            )}
            {children}
            {actions != null && <DialogActions>{actions}</DialogActions>}
            {closeButton ? <DialogCloseButton label={closeLabel} /> : null}
          </DialogContentContext>
        </div>
      </div>
    </dialog>
  );

  return container ? createPortal(element, container) : element;
};

export default DialogContent;
