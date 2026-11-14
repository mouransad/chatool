---
"@chatool/ui": minor
---

Add `@chatool/ui/dialog`, the Material 3 dialog (basic, full-screen and
adaptive) on a native `<dialog>`, with M3 Expressive motion.

- Composable parts: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogIcon`,
  `DialogHeadline`, `DialogHeader`, `DialogBody`, `DialogSupportingText`,
  `DialogActions`, `DialogAction` (text `Button`), `DialogClose`,
  `DialogCloseButton` (✕ `IconButton`) and `DialogForm`. `DialogContent` also
  takes shorthand props (`icon`, `headline`, `supportingText`, `actions`,
  `closeButton`).
- Exact MD3 / Compose / Material Web values: `surface-container-high`, 28dp
  corners, elevation 3, 280–560dp wide, 24dp padding, 16dp gaps after the icon
  and headline, 24dp before the actions, 8dp between actions, centered headline
  under a hero icon. Actions that don't fit stack with the confirming one on
  top. The body scrolls between a pinned headline and actions, with scroll
  dividers that appear only while content is hidden.
- Full-screen dialogs get a 56dp header (✕, `title-large` headline, confirm)
  that tints on scroll, plus a 56dp action bar. `variant="adaptive"` is
  full-screen below 600dp and basic above. `position` places a basic dialog at
  any edge or corner with MD3's 56dp margin. `density="compact"` uses Compose's
  precision-pointer sizing.
- Motion follows Material Web's choreography on Expressive springs: the
  container grows from 35% while sliding into place, then content and actions
  fade in in sequence. Exits take 150ms. `instant` turns it off, and reduced
  motion keeps only the fades.
- Rendered in the browser's top layer with the page made inert and its scroll
  locked. Basic dialogs are `alertdialog` (per MD3) and full-screen ones
  `dialog`, labelled by the headline and described by the supporting text.
  Focus goes to the `autoFocus` action or the first interactive element, Tab
  wraps around, and Escape, the back gesture and a press on the scrim close it
  (`dismissible`). Focus returns to the trigger.
- `onOpenChange(open, { reason, returnValue, cancel })` can veto any change,
  and `onOpenChangeComplete` fires after the motion. Async actions show a
  spinner and keep the dialog open until they settle. `<form method="dialog">`
  closes it with the submitter's `value`. Also `keepMounted`, stacked dialogs
  and the `useDialog()` hook.
- Imperative API: `<DialogHost />` plus `dialog.confirm()` (resolves to a
  boolean), `dialog.alert()` and `dialog.show()` (resolves to the chosen value
  or `null`), and `createDialogStore()` for scoped hosts.
- `--md-comp-dialog-*` tokens for every color, size, shape and motion value.
