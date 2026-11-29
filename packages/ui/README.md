# @chatool/ui

**Material Design 3** React UI components for Chatool apps. Every component
imports `cn` from `@chatool/utils` and is styled with the MD3 design tokens from
`@chatool/core` (`--md-sys-*` → Tailwind utilities).

- **Dependencies:** `@chatool/utils`, `radix-ui`, `class-variance-authority`
- **Peers:** `react` ^19, `react-dom` ^19

> Apps using `@chatool/ui` **must also install `@chatool/core`** and import its
> CSS — without the tokens the components are unstyled. SVG icons live in their own
> package, `@chatool/icons`.

## Install

```bash
pnpm add @chatool/ui @chatool/core @chatool/icons
# react ^19 and react-dom ^19 are peers
```

Then import the styles once in your global CSS (see `@chatool/core`):

```css
@import "tailwindcss";
@import "@chatool/core/styles.css";
@source "../node_modules/@chatool/ui/dist";
```

## Exports

**Subpath-only — there is no `@chatool/ui` root barrel.** Each component is
reached through its own path, so editors auto-import the exact subpath and bundles
stay minimal. `Button` is **Server-Component-safe** (it carries no `"use client"`);
its only client part is the press ripple, a separate island (see
[Accessibility & rendering](#accessibility--rendering)).

| Subpath                         | Exports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@chatool/ui/button`            | `Button` (also `default`), `buttonVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@chatool/ui/icon-button`       | `IconButton` (also `default`), `iconButtonVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@chatool/ui/split-button`      | `SplitButton` (also `default`), `splitButtonVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@chatool/ui/button-group`      | `ButtonGroup` (also `default`), `buttonGroupVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@chatool/ui/fab`               | `Fab` (also `default`), `fabVariants`; types `FabProps`, `FabSize`, `FabColor`, `FabElevation`, `FabPlacement`, `FabWindowClass`, `FabResponsive`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `@chatool/ui/loading-indicator` | `LoadingIndicator` (also `default`), `loadingIndicatorVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@chatool/ui/linear-progress`   | `LinearProgress` (also `default`), `linearProgressVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@chatool/ui/circular-progress` | `CircularProgress` (also `default`), `circularProgressVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@chatool/ui/divider`           | `Divider` (also `default`), `dividerVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@chatool/ui/avatar`            | `Avatar` (also `default`), `avatarVariants`; types `AvatarProps`, `AvatarImageProps`, `AvatarSize`, `AvatarShape`, `AvatarColor`, `AvatarPresence`, and `AvatarPresenceState`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@chatool/ui/avatar-group`      | `AvatarGroup` (also `default`), `avatarGroupVariants`; types `AvatarGroupProps` and `AvatarGroupOverflowRenderProps`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@chatool/ui/badge`             | `Badge` (also `default`), `badgeVariants`, `badgeAnchorVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `@chatool/ui/checkbox`          | `Checkbox` (also `default`), `checkboxVariants`, `checkboxFieldVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `@chatool/ui/radio`             | `Radio` (also `default`), `radioVariants`, `radioFieldVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@chatool/ui/radio-group`       | `RadioGroup` (also `default`), `radioGroupVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@chatool/ui/switch`            | `Switch` (also `default`), `switchVariants`, `switchFieldVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@chatool/ui/slider`            | `Slider` (also `default`), `RangeSlider`, `sliderVariants`; types `SliderProps`, `RangeSliderProps`, `SliderSharedProps`, `SliderClassNames`, `SliderSize`, `SliderOrientation`, `SliderValueIndicator`, `SliderFormat`, `SliderIcon`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@chatool/ui/card`              | `Card` (also `default`) + `CardMedia`, `CardHeader`, `CardContent`, `CardHeadline`, `CardSubhead`, `CardSupportingText`, `CardActions`, `CardPrimaryAction`; `cardVariants`, `cardMediaVariants`, `cardHeadlineVariants`, `cardActionsVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@chatool/ui/tooltip`           | `Tooltip` (also `default`) + `TooltipProvider`, `TooltipAction`; `tooltipVariants`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `@chatool/ui/rich-tooltip`      | `RichTooltip` (also `default`) + `RichTooltipTrigger`, `RichTooltipContent`, `RichTooltipSubhead`, `RichTooltipSupportingText`, `RichTooltipActions`, `RichTooltipAction`; `useRichTooltip`, `useRichTooltipState`; `richTooltipVariants`; types `RichTooltipProps`, `RichTooltipTriggerMode`, `RichTooltipAnchor`, `RichTooltipVirtualAnchor`, `RichTooltipCaret`, `RichTooltipState`, `RichTooltipApi`, `RichTooltipOpenChangeReason`, …                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `@chatool/ui/text-field`        | `TextField` (also `default`), `textFieldVariants`; types `TextFieldProps`, `TextFieldInputProps`, `TextFieldTextareaProps`, `TextFieldLabels`, `TextFieldClassNames`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@chatool/ui/chip`              | `Chip` (also `default`), `chipVariants`; types `ChipProps`, `ChipVariant`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@chatool/ui/chip-set`          | `ChipSet` (also `default`), `chipSetVariants`; types `ChipSetProps`, `ChipSetSelectionMode`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@chatool/ui/tabs`              | `Tabs` (also `default`) + `TabList`, `Tab`, `TabPanels`, `TabPanel`; `tabsVariants`, `tabListVariants`, `tabScrollerVariants`, `tabScrollButtonVariants`, `tabVariants`, `tabContentVariants`, `tabIconVariants`, `tabLabelVariants`, `tabIndicatorVariants`, `tabPanelsVariants`, `tabPanelVariants`; types `TabsProps`, `TabListProps`, `TabProps`, `TabPanelsProps`, `TabPanelProps`, `TabBadge`, `TabsVariant`, `TabsLayout`, `TabsAlignment`, `TabsIconPosition`, `TabsIndicatorMotion`, `TabsActivationMode`, `TabsChangeReason`, `TabsChangeDetails`, `TabPanelsTransition`, `TabListClassNames`, `TabClassNames`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `@chatool/ui/snackbar`          | `Snackbar` (also `default`) + `SnackbarHost`, `SnackbarAction`, `SnackbarDismissAction`; `snackbar()` (global imperative API: `.update`, `.dismiss`, `.clear`, `.promise`, `.queue`), `createSnackbarQueue`, `useSnackbar`; `snackbarVariants`, `snackbarHostVariants`; types `SnackbarProps`, `SnackbarHostProps`, `SnackbarActionProps`, `SnackbarDismissActionProps`, `SnackbarOptions`, `SnackbarData`, `SnackbarHandle`, `SnackbarQueue`, `SnackbarQueueState`, `SnackbarFunction`, `SnackbarDuration`, `SnackbarCloseReason`, `SnackbarStrategy`, `SnackbarSwipeDirection`, `SnackbarPoliteness`, `SnackbarAnchor`, `SnackbarPromiseMessages`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `@chatool/ui/accordion`         | `Accordion` (also `default`), `AccordionItem`, `accordionVariants`; types `AccordionProps`, `AccordionItemProps`, `AccordionHeadingLevel`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `@chatool/ui/list`              | `List` (also `default`) + `ListItem`, `ListItemExpandable`, `ListItemIcon`, `ListItemAvatar`, `ListItemImage`, `ListItemVideo`, `ListItemDragHandle`, `ListDivider`; `listVariants`, `listItemVariants`, `listItemIconVariants`, `listItemAvatarVariants`, `listItemImageVariants`, `listItemVideoVariants`, `listItemDragHandleVariants`; types `ListProps`, `ListItemProps`, `ListItemContentProps`, `ListItemClassNames`, `ListItemExpandableProps`, `ListItemIconProps`, `ListItemAvatarProps`, `ListItemImageProps`, `ListItemVideoProps`, `ListItemDragHandleProps`, `ListDividerProps`, `ListVariant`, `ListDensity`, `ListSelectionMode`, `ListNavigation`, `ListItemControlPosition`, `ListItemAlign`, `ListReorderEvent`, `ListReorderAnnouncements`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@chatool/ui/image-list`        | `ImageList` (also `default`) + `ImageListItem`, `imageListVariants`, `imageListItemVariants`; types `ImageListProps`, `ImageListItemProps`, `ImageListColumns`, `ImageListCaptionPlacement`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `@chatool/ui/tree-view`         | `TreeView` (also `default`), `treeViewVariants` and types `TreeViewProps`, `TreeViewItem`, `TreeViewClassNames`, `TreeViewRenderState`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `@chatool/ui/menu`              | `Menu` (also `default`) + `ContextMenu`, `MenuTrigger`, `ContextMenuTrigger`, `MenuContent`, `MenuItem`, `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, `MenuGroup`, `MenuLabel`, `MenuDivider`, `MenuSub`, `MenuSubTrigger`, `MenuSubContent`; `menuContentVariants`, `menuGroupVariants`, `menuItemVariants`, `menuLabelVariants`, `menuDividerVariants`; types `MenuProps`, `ContextMenuProps`, `MenuTriggerProps`, `ContextMenuTriggerProps`, `MenuContentProps`, `MenuItemProps`, `MenuItemSlots`, `MenuCheckboxItemProps`, `MenuCheckedState`, `MenuRadioGroupProps`, `MenuRadioItemProps`, `MenuGroupProps`, `MenuLabelProps`, `MenuDividerProps`, `MenuSubProps`, `MenuSubTriggerProps`, `MenuSubContentProps`, `MenuVariant`, `MenuLayout`, `MenuDensity`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `@chatool/ui/dialog`            | `Dialog` (also `default`) + `DialogTrigger`, `DialogContent`, `DialogIcon`, `DialogHeadline`, `DialogHeader`, `DialogBody`, `DialogSupportingText`, `DialogActions`, `DialogAction`, `DialogClose`, `DialogCloseButton`, `DialogForm`, `DialogHost`; `dialog` (imperative `confirm` / `alert` / `show` / `close` / `closeAll`), `createDialogStore`, `useDialog`; `dialogLayerVariants`, `dialogScrimVariants`, `dialogSurfaceVariants`, `dialogContainerVariants`, `dialogIconVariants`, `dialogHeadlineVariants`, `dialogHeaderVariants`, `dialogBodyVariants`, `dialogBodyWrapperVariants`, `dialogDividerVariants`, `dialogSupportingTextVariants`, `dialogActionsVariants`, `dialogCloseButtonVariants`; types `DialogProps`, `DialogTriggerProps`, `DialogContentProps`, `DialogIconProps`, `DialogHeadlineProps`, `DialogHeaderProps`, `DialogBodyProps`, `DialogSupportingTextProps`, `DialogActionsProps`, `DialogActionProps`, `DialogCloseProps`, `DialogCloseButtonProps`, `DialogFormProps`, `DialogHostProps`, `DialogApi`, `DialogChangeReason`, `DialogChangeDetails`, `DialogInitialFocus`, `DialogReturnFocus`, `DialogVariant`, `DialogLayout`, `DialogPosition`, `DialogDensity`, `DialogOptions`, `DialogActionOptions`, `DialogConfirmOptions`, `DialogAlertOptions`, `DialogHandle`, `DialogEntry`, `DialogStore` |
| `@chatool/ui/app-bar`           | `AppBar` (also `default`), `AppBarIconButton`, `AppBarSearch`, `appBarVariants`; types `AppBarProps`, `AppBarClassNames`, `AppBarIconButtonProps`, `AppBarSearchProps`, `AppBarScrollBehavior`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@chatool/ui/navigation-bar`    | `NavigationBar` (also `default`) + `NavigationBarItem`; `navigationBarVariants`; types `NavigationBarProps`, `NavigationBarItemProps`, `NavigationBarItemLayout`, `NavigationBarArrangement`, `NavigationBarPosition`, `NavigationItemBadge`, `NavigationResponsive`, `NavigationWindowClass`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@chatool/ui/navigation-rail`   | `NavigationRail` (also `default`) + `NavigationRailItem`, `NavigationRailSection`, `NavigationRailFab`, `NavigationRailMenuButton`, `useNavigationRail`; `navigationRailVariants`, `navigationRailNavVariants`; types `NavigationRailProps`, `NavigationRailItemProps`, `NavigationRailSectionProps`, `NavigationRailFabProps`, `NavigationRailMenuButtonProps`, `NavigationRailArrangement`, `NavigationRailColor`, `NavigationRailIndicator`, `NavigationRailContextValue`, `NavigationItemBadge`, `NavigationResponsive`, `NavigationWindowClass`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `@chatool/ui/adaptive-layout`   | `AdaptiveLayout` (also `default`), `AdaptiveFeed`. Types `AdaptiveLayoutProps`, `AdaptiveFeedProps`, `AdaptiveLayoutPattern`, `AdaptiveLayoutClassNames`, and `AdaptivePane`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `@chatool/ui/data-table`        | `DataTable` (also `default`), `dataTableVariants`; types `DataTableProps`, `DataTableColumn`, `DataTableSelection`, `DataTableSort`, `DataTableSortValue`, `DataTableSortDirection`, `DataTablePage`, `DataTablePagination`, `DataTableRange`, `DataTableMessages`, and `DataTableClassNames`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `@chatool/ui/breadcrumbs`       | `Breadcrumbs` (also `default`), `breadcrumbsVariants`; types `BreadcrumbsProps`, `BreadcrumbItem`, `BreadcrumbLocation`, `BreadcrumbLinkProps`, and `BreadcrumbsClassNames`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `@chatool/ui/pagination`        | `Pagination` (also `default`), `paginationVariants`; types `PaginationProps`, `PaginationLinkProps`, `PaginationMessages`, and `PaginationClassNames`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

> The MD3 button family ships the **common Button**, the **Icon button**, the
> **Button group**, **Split Button**, and the **FAB / extended FAB**.

**`Button`** follows the Material 3 spec — **color is fixed per style**, there is
no free color choice:

| Prop                                               | Values                                                                           |
| -------------------------------------------------- | -------------------------------------------------------------------------------- |
| `variant`                                          | `filled` _(default)_ · `tonal` · `elevated` · `outlined` · `text`                |
| `size`                                             | `xs` · `s` _(default)_ · `m` · `l` · `xl` (32 / 40 / 56 / 96 / 136 dp)           |
| `shape`                                            | `round` _(default, pill)_ · `square` — both morph their corners while pressed    |
| `startIcon` / `endIcon`                            | leading / trailing icon (ignored with `asChild`)                                 |
| `selected` / `selectedIcon`                        | MD3 **toggle**: sets `aria-pressed`, morphs round→square, swaps the leading icon |
| `loading` / `loadingPosition` / `loadingIndicator` | spinner state (`start`·`center`·`end`)                                           |
| `asChild`                                          | render styles onto the child element (e.g. an `<a>`) via Radix `Slot`            |

MD3 press feedback is **built in** and automatic: a pointer **ripple**, the
**state layer** (hover 8% / focus 10% / press 10%), and a **press shape-morph**
(the corner shrinks while pressed, then springs back). No props or setup required.

**`IconButton`** is the **icon-only** family member — a square container holding a
single `@chatool/icons` glyph (passed as `children`). It shares the size scale,
shape-morph, ripple, and state layer with `Button`; **color is fixed per style**:

| Prop                           | Values                                                                         |
| ------------------------------ | ------------------------------------------------------------------------------ |
| `variant`                      | `standard` _(default)_ · `filled` · `tonal` · `outlined`                       |
| `size`                         | `xs` · `s` _(default)_ · `m` · `l` · `xl` (square; 32 / 40 / 56 / 96 / 136 dp) |
| `shape`                        | `round` _(default, circle)_ · `square` — both morph their corners on press     |
| `selected`                     | MD3 **toggle**: sets `aria-pressed`, morphs round→square, swaps `selectedIcon` |
| `selectedIcon`                 | glyph shown while `selected` (defaults to `children`)                          |
| `loading` / `loadingIndicator` | spinner state (non-actionable + `aria-busy`)                                   |
| `asChild`                      | render styles onto the child element (e.g. an `<a>`) via Radix `Slot`          |

> An icon button has **no visible text**, so you **must** pass `aria-label` (or
> `aria-labelledby`) — for a toggle, keep that label constant when `selected` flips.

**`ButtonGroup`** is the MD3 **Expressive** invisible container that arranges its
`Button` / `IconButton` children and adds the group interaction. It owns no
selection state — each child keeps its own `selected` / `aria-pressed`:

| Prop          | Values                                                         |
| ------------- | -------------------------------------------------------------- |
| `variant`     | `standard` _(default)_ · `connected`                           |
| `orientation` | `horizontal` _(default)_ · `vertical`                          |
| `asChild`     | render the group + `role="group"` onto your element via `Slot` |

- **standard** — children stay flexible (equal share); **pressing one expands it
  and compresses its neighbors** (the Expressive squish). Children keep their own
  shape and per-button press morph. ~12dp gap.
- **connected** — a tight **2dp** cluster (no width interaction between buttons).
  Children keep their **own default radius**; per the spec, selection morphs the
  **selected** child's shape — handled by the button's own smooth round→square
  animation. A single- / multi-select segmented control is just a connected group
  of toggle buttons.

> Pass the group an `aria-label` (or `aria-labelledby`) to name the set. The group
> never overrides a child's `border-radius`, so each button keeps its default
> finite shape and the select/deselect morph stays smooth.

**`Fab`** is the MD3 **Expressive** floating action button — the **FAB** _and_
the **extended FAB** in one element, so one can turn into the other (on scroll,
or across window sizes) with a spring morph. Use it for the screen's single most
important, constructive action (create, compose, start); never for minor or
destructive ones, and only one per screen.

| Prop        | Values                                                                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`      | the glyph (a **filled** `@chatool/icons` icon, per MD3). Required for a FAB; optional for an extended FAB                                      |
| `label`     | visible text — makes it an **extended FAB**. 1–2 words; it never wraps or truncates                                                            |
| `expanded`  | `true` _(default)_ · `false`: an extended FAB (with an icon) collapses into a FAB. Responsive                                                  |
| `size`      | `small` · `medium` _(default, MD3's "most recommended")_ · `large` — 56 / 80 / 96 dp. Responsive                                               |
| `color`     | `primary-container` _(default)_ · `secondary-container` · `tertiary-container` · `primary` · `secondary` · `tertiary`                          |
| `elevation` | `default` _(level 3, 4 on hover)_ · `lowered` _(1, 2 on hover)_ · `none` _(flat, for a FAB nested in a bar or rail)_                           |
| `placement` | `bottom-end` · `bottom-center` · `bottom-start`: `position: fixed`, 16dp margins, clear of the safe area, RTL-aware. Omit to place it yourself |
| `visible`   | `true` _(default)_ · `false`: shrinks to its center and fades out, and becomes `inert`. Use it instead of disabling                            |
| `asChild`   | render onto your link (`<Fab asChild …><a href="/new" /></Fab>`); the FAB fills it with its icon, label and ripple                             |

Measurements are the M3 Expressive spec (m3.material.io, Compose `material3`
tokens):

| `size`   | Container | Corner | Icon | Extended padding | Icon↔label | Label type     |
| -------- | --------- | ------ | ---- | ---------------- | ---------- | -------------- |
| `small`  | 56dp      | 16dp   | 24dp | 16dp             | 8dp        | Title Medium   |
| `medium` | 80dp      | 20dp   | 28dp | 26dp             | 12dp       | Title Large    |
| `large`  | 96dp      | 28dp   | 36dp | 28dp             | 16dp       | Headline Small |

- **`small`** is the 56dp FAB / small extended FAB, not MD3's 40dp "small FAB",
  which M3 Expressive no longer recommends and this library doesn't ship. The
  surface color style is left out for the same reason.
- **Responsive props.** `size` and `expanded` also take one value per MD3
  **window size class**: `compact` (the base), `medium` (≥ 600px), `expanded`
  (≥ 840px), `large` (≥ 1200px) and `extraLarge` (≥ 1600px). Each applies from
  its breakpoint up. They resolve in CSS media queries, so they work in Server
  Components with no hydration flash, and every change morphs:
  `size={{ compact: "medium", expanded: "large" }}`,
  `expanded={{ compact: false, expanded: true }}`.
- **Motion** is M3 Expressive's, sampled from Compose's springs: geometry (the
  extended ⇄ collapsed width, padding, corner, size, show/hide scale) rides the
  **fast spatial** spring (damping 0.6, stiffness 800, ~350ms, slight
  overshoot); fades, colors and elevation ride **fast effects** (1 / 3800,
  ~140ms). On collapse the label folds away and the icon glides to the center.
  A FAB pops in from its center when it first renders; re-key it to replay
  that (MD3 hides and re-shows the FAB when switching tabs).
- **Press feedback** (ripple + state layer in the icon color: hover 8%, focus /
  press 10%) is built in.

**`LoadingIndicator`** is the MD3 Expressive indicator for short waits: a looping
morph through seven Material shapes, with Android's own geometry and motion. Pick
it for waits of roughly 200ms–5s; show nothing under 200ms, and a progress
indicator over 5s. Don't transition it into a progress indicator.

| Prop           | Values                                                                                                |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `contained`    | `false` _(default)_ · `true`: adds the `primary-container` circle; use it over content                |
| `size`         | px, clamped to 24–240; defaults to `48`. Any `size-*` utility works too                               |
| `value`, `max` | omit `value` for the loop; set it to scrub the circle → burst morph (pull-to-refresh). `max` is `100` |
| `color`        | `primary` _(default)_ · `inherit`: takes `currentColor`, for use inside buttons                       |

**`LinearProgress`** and **`CircularProgress`** show a process in real time, flat
or with Android's travelling wave. Omit `value` for indeterminate; when `value`
arrives later, the indeterminate motion hands off smoothly to the real value.

| Prop               | Values                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| `shape`            | `wavy` _(default)_ · `flat`. M3 lists flat as its default; use it for very small sizes                   |
| `value`, `max`     | omit `value`, or pass a non-finite one, for indeterminate. `max` is `100`. Changes ease over 500ms       |
| `thickness`        | px; `4` _(default)_, `8` is the M3 thick style. Linear grows to `thickness + 6` tall when wavy           |
| `amplitude`        | `0`–`1`, default `1`. The wave fades in after 10% and out by 95% on its own                              |
| `wavelength`       | px; linear `40` (`20` indeterminate), circular `15`. At large rings try `size / 4` with a thicker stroke |
| `waveSpeed`        | px per second, defaults to `wavelength`; `0` freezes the wave                                            |
| `gap`              | px between the active indicator and the track, default `4`                                               |
| `color`            | `primary` _(default)_ · `inherit`: takes `currentColor`                                                  |
| `animated`         | default `true`; disable when `value` tracks scrubbing or scroll                                          |
| `stop` (linear)    | end-of-track dot, default `true`. M3 requires it unless the track has 3:1 contrast with its surroundings |
| `size` (circular)  | px, clamped to 24–240; defaults to `48` wavy / `40` flat, plus any extra `thickness`                     |
| `track` (circular) | default `true`; set `false` inside buttons                                                               |

`LinearProgress` fills its parent's width and mirrors itself in RTL; `CircularProgress`
never mirrors, per the spec.

**`Divider`** is the MD3 divider: a **1dp `outline-variant` line** that groups
content in lists and containers. MD3 says to use dividers sparingly, only where
open space can't do the grouping, and to group content rather than separate every
item:

| Prop            | Values                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| `orientation`   | `horizontal` _(default)_ · `vertical` (fills the height of a flex row; `1em` tall inline)                    |
| `inset`         | `none` _(default, full-width)_ · `start` (MD3 "inset", 16dp leading) · `end` · `middle` (16dp on both sides) |
| `weight`        | `regular` _(default, 1dp)_ · `heavy` (8dp, MDC-Android's M3 heavy divider, for whole sections)               |
| `children`      | optional label drawn between two line segments ("— or —")                                                    |
| `labelPosition` | `center` _(default)_ · `start` · `end`                                                                       |
| `decorative`    | `true` _(default)_: `role="none"`. `false`: a real separator (`<hr>` or `role="separator"`)                  |
| `asChild`       | render onto your element via `Slot`, e.g. an `<li>` in a list or menu                                        |

- **Full-width** separates larger sections of unrelated content, or the
  interactive part of a card from the rest. **Inset** separates related items in a
  section, like rows in an email list. Use both together to show the hierarchy.
- Insets are **logical** (they flip in RTL). To line a divider up with list text
  after a 40dp avatar, set the start inset to 72px:
  `className="[--md-comp-divider-inset-start:72px]"`.
- Space above and below the line is yours to set with Tailwind (`my-2`, `mx-4`).
- A horizontal divider stretches to its container in block, flex-column and grid
  layouts. Inside a flex **row**, give it `w-full` or wrap it in a column.

**`Badge`** is the MD3 badge: a notification, count or status marker on an icon.
**Small** (no `value`) is a 6dp dot meaning "something new". **Large** (with a
`value`) is a 16dp `label-small` pill that is a circle at one digit and grows to
16×34dp at MD3's four-character limit (`999+`). Wrap the anchor and the badge
places itself **inside the icon's box at the upper trailing corner** with the spec
offsets (small: 6×6dp, large: 14×12dp). Without children it renders inline, for
example at the trailing edge of a drawer item.

| Prop              | Values                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------- |
| `value`           | `number` · `string`. Omit for the small dot                                                                         |
| `max`             | numbers above it show `max+`; default `999` (→ `999+`)                                                              |
| `maxLength`       | strings longer than this are cut with `…`; default `4` (MD3's maximum), `Infinity` to opt out                       |
| `showZero`        | keep a numeric `0` visible; by default `0` hides the badge                                                          |
| `invisible`       | hide it: it shrinks out and leaves the accessibility tree. MD3: hide a nav badge once its destination is selected   |
| `size`            | `small` · `large`; chosen from `value` by default. `small` with a `value` shows a dot but still announces the count |
| `color`           | `error` _(default, MD3)_ · `primary` · `secondary` · `tertiary`                                                     |
| `placement`       | `top-end` _(default)_ · `top-start`; **logical**, so RTL mirrors it                                                 |
| `locale`          | BCP 47 locale for the digits: `"fa"` → `۹۹۹+`, `"ar-EG"` → `٩٩٩+`                                                   |
| `label`           | what screen readers hear; defaults to the full value or `"New notification"`. `""` = decorative                     |
| `children`        | the anchor (usually an icon). Omit for an inline badge                                                              |
| `anchorClassName` | classes for the anchor wrapper (`className` styles the badge itself)                                                |
| `asChild`         | make your single child the anchor (no wrapper `<span>`); it must accept children (not `<img>`/`<svg>`)              |

- **Keep the default color.** MD3 picks `error` so the badge stands out against
  icons and labels. Any custom pair needs at least 3:1 contrast.
- **Small or large?** MD3: use a large badge for counts where there's room (a
  navigation rail); a small one where space is tight (app bars). When an icon with
  a badge is followed by text, put a large badge at the **trailing edge** instead.
- **Don't move it arbitrarily or place it over the icon.** For other anchors
  (avatars), re-tune the offsets with the `--md-comp-badge-*-offset-*` tokens.
- **Expressive motion, CSS-only.** It springs in on mount (`@starting-style`) with
  M3 Expressive's _fast spatial_ spring (damping 0.6, stiffness 800). A changed
  count pops, the dot ⇄ pill change morphs size, radius and offsets together, and
  hiding uses a quick `emphasized-accelerate` exit. `prefers-reduced-motion`
  keeps only the fade.

**`Checkbox`** is the MD3 checkbox with M3 **Expressive** motion, built on a
**native `<input type="checkbox">`**: an 18dp box with 2dp corners and a 2dp
outline, a 40dp circular state layer and a 48dp touch target (the invisible input
covers it). Every visual is driven in CSS from the input's own state (`:checked`,
`:indeterminate`, `:disabled`, `aria-invalid`, `:user-invalid`, `:focus-visible`),
so an uncontrolled checkbox toggles, animates and submits **before hydration and
with no JavaScript**, and `<fieldset disabled>` disables it visually too. Every
prop not listed below (`name`, `value`, `checked`, `defaultChecked`, `onChange`,
`required`, `form`, `aria-*`, `ref`, …) goes straight to the input.

| Prop                                      | Values                                                                                                                                                |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `checked` / `defaultChecked` / `onChange` | the native input API — controlled or uncontrolled                                                                                                     |
| `indeterminate`                           | MD3 mixed state (dash). Sets the native `input.indeterminate` (announced "mixed"). **Controlled** — update it in `onChange`                           |
| `error`                                   | MD3 error colors + `aria-invalid="true"`. `aria-invalid` alone works too, and a `required` box left unchecked turns error by itself (`:user-invalid`) |
| `disabled`                                | MD3 38% treatment; no state layer, no ripple, no motion. A disabled `<fieldset>` has the same effect                                                  |
| `label`                                   | visible label. Renders a `<label>` row: the text names the box, toggles it, and previews its state layer on hover/press                               |
| `supportingText`                          | secondary text under the label, wired to `aria-describedby`; turns `error` color while invalid. Needs `label`                                         |
| `labelPosition`                           | `end` _(default)_ · `start` — logical, so RTL mirrors it                                                                                              |
| `color`                                   | `primary` _(default, MD3)_ · `secondary` · `tertiary` — fixed, contrast-safe container/check pairs                                                    |
| `className`                               | the outermost element: the label row when `label` is set, otherwise the control                                                                       |
| `controlClassName`                        | the 48dp control (the box's touch target) in both cases                                                                                               |
| `style`                                   | the outermost element (not the invisible input)                                                                                                       |

- **States, per MD3 tokens.** Unselected: `on-surface-variant` outline
  (`on-surface` on hover, focus and press). Selected: `primary` container,
  `on-primary` check. Error: `error` / `on-error`. Disabled: `on-surface` at 38%
  with an opaque `surface` check. The state layer is `on-surface` (unselected) /
  `primary` (selected) at 8% hover, 10% focus; **pressing flips it** (`primary`
  when unselected, `on-surface` when selected) so the ripple previews the state
  you are about to land in. Focus adds MD3's 3dp `secondary` indicator.
- **Expressive motion, CSS-only.** Checking **draws** the check from its short tip,
  through the vertex, to its long tip on M3 Expressive's _default spatial_ spring
  (damping 0.8, stiffness 380), like Compose's Checkbox; colors fade in on the
  _default effects_ spring. Checked ⇄ indeterminate **morphs**: the check rotates
  flat while its short leg retracts into the dash. Unchecking fades colors on the
  _fast effects_ spring and snaps the mark away after 100ms. Initially checked
  boxes render still (no animation on page load). `prefers-reduced-motion` keeps
  only the color fades; disabled boxes never animate.
- **Label it.** Use `label`, or for a bare box (tables, list rows) `aria-label`,
  `aria-labelledby` or your own `<label htmlFor>`.
- **Group related boxes** in a `<fieldset>` with a `<legend>` (or
  `role="group"` + `aria-labelledby`).

**`Radio`** is the MD3 radio button with M3 **Expressive** motion, built on a
**native `<input type="radio">`**: a 20dp icon (a ring stroked 2dp and a 10dp dot,
Compose's exact geometry), a 40dp circular state layer and a 48dp touch target
(the invisible input covers it). Every visual is driven in CSS from the input's own
state (`:checked`, `:disabled`, `aria-invalid`, `:user-invalid`,
`:focus-visible`), so same-`name` radios select, animate, move with the arrow keys
and submit **before hydration**. Every prop not listed below (`name`, `value`,
`checked`, `defaultChecked`, `onChange`, `required`, `form`, `aria-*`, `ref`, …)
goes straight to the input.

| Prop                                      | Values                                                                                                                    |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `checked` / `defaultChecked` / `onChange` | the native input API. Inside a `RadioGroup`, use the group's `value` / `defaultValue` / `onValueChange` instead           |
| `value`                                   | what the radio submits and what a `RadioGroup` matches against (native default `"on"`)                                    |
| `error`                                   | `error` ring/dot + `aria-invalid="true"` (an addition — MD3 defines no error radio). `:user-invalid` also triggers it     |
| `disabled`                                | MD3 38% treatment; no state layer, no ripple, no motion. A disabled `<fieldset>` / `RadioGroup` has the same effect       |
| `label`                                   | visible label. Renders a `<label>` row: the text names the radio, selects it, and previews its state layer on hover/press |
| `supportingText`                          | secondary text under the label, wired to `aria-describedby`. Needs `label`                                                |
| `labelPosition`                           | `end` _(default)_ · `start` — logical, so RTL mirrors it. Unset, inherited from the `RadioGroup`                          |
| `color`                                   | `primary` _(default, MD3)_ · `secondary` · `tertiary`. Unset, inherited from the `RadioGroup`                             |
| `className`                               | the outermost element: the label row when `label` is set, otherwise the control                                           |
| `controlClassName`                        | the 48dp control in both cases                                                                                            |

**`RadioGroup`** is the group: a native **`<fieldset role="radiogroup">`** named by its
`<legend>`. It shares a `name` (generated if you don't pass one), the selection and
`required` / `form` with every `Radio` inside it, at any depth.

| Prop                                       | Values                                                                                                                       |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `value` / `defaultValue` / `onValueChange` | controlled (`string`, or `null` for none) or uncontrolled selection; `onValueChange(value, event)` fires when the user picks |
| `name`                                     | the shared native `name` (what the form submits). Generated with `useId` when omitted                                        |
| `label`                                    | the `<legend>` title and the group's accessible name (or pass `aria-label` / `aria-labelledby`)                              |
| `supportingText`                           | text under the options, wired to the group's `aria-describedby`; `error` color while invalid                                 |
| `required`                                 | native "pick one" validation + `aria-required`; a failed submit turns the group `error` by itself (`:user-invalid`)          |
| `error`                                    | `aria-invalid` on the group + `error` colors on every radio and the supporting text                                          |
| `disabled`                                 | a native `<fieldset disabled>`: every radio is out of the tab order, not submitted, and dimmed                               |
| `orientation`                              | `vertical` _(default — MD3)_ · `horizontal` (wraps; MD3 cautions against it, keep it to a few short options)                 |
| `color` / `labelPosition`                  | defaults for every radio inside (a radio's own prop wins)                                                                    |
| `form`                                     | associates every radio with a `<form>` elsewhere, by id                                                                      |
| `className` / `itemsClassName`             | the fieldset / the element wrapping the radios (a flex column or wrapping row)                                               |

- **States, per MD3 tokens.** Unselected: `on-surface-variant` (`on-surface` on
  hover, focus and press). Selected: `primary` ring and dot in every state.
  Disabled: `on-surface` at 38%. The state layer is `on-surface` (unselected) /
  `primary` (selected) at 8% hover, 10% focus; **pressing flips it** so the ripple
  previews the state you are about to land in. Focus adds MD3's 3dp `secondary`
  indicator. Labels stay `on-surface` whatever the state (MD3).
- **Expressive motion, CSS-only, from Compose's `RadioButton`.** Selecting springs
  the dot open on M3 Expressive's _fast spatial_ spring (damping 0.6, stiffness
  800): it overshoots ~9.5% and settles in 348ms. The radio you leave retracts on
  the same spring, cut at its zero-crossing (98ms) — Compose doesn't draw a dot
  below zero radius, so neither do we. Ring and dot colors fade on the _default
  effects_ spring (212ms). Initially selected radios render still;
  `prefers-reduced-motion` keeps only the color fade; disabled radios never animate.
- **MD3 usage.** Radios are for **one** choice from a list of about **five or
  fewer** visible options (more → a menu). List them **vertically**; pre-select an
  option when you can, and since a radio can't be cleared, offer a "None" option
  (or a "Clear selection" action) if opting out is allowed. Every radio needs a
  label, and the label must select it. Don't nest radios.

**`Switch`** is the MD3 switch with M3 **Expressive** motion, built on a **native
`<input type="checkbox" role="switch">`** (the APG and Material Web approach): a
52×32dp track with a 2dp outline, a circular handle that is **16dp off, 24dp on (or
when it carries an icon) and 28dp while pressed or dragged**, a 16dp icon, a 40dp
state layer that travels with the handle and a 48dp touch target (the invisible
input covers it). Every visual is driven in CSS from the input's own state
(`:checked`, `:disabled`, `:active`, `:focus-visible`), so an uncontrolled switch
toggles, animates and submits **before hydration**. Every prop not listed below
(`name`, `value`, `checked`, `defaultChecked`, `onChange`, `required`, `form`,
`aria-*`, `ref`, …) goes straight to the input.

| Prop                                      | Values                                                                                                                        |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `checked` / `defaultChecked` / `onChange` | the native input API (`event.target.checked`)                                                                                 |
| `onCheckedChange`                         | `(checked, event) => void` — Compose's API; fires once per user toggle (click, tap, drag, Space, Enter), after `onChange`     |
| `name` / `value`                          | submitted like a checkbox: `value` (default `"on"`) when on, nothing when off                                                 |
| `icons`                                   | `false` _(default)_ · `"selected"` (a check on the selected handle, rotating in) · `true` (check when on, close "×" when off) |
| `selectedIcon` / `unselectedIcon`         | any node replacing the check / close glyph (e.g. an `@chatool/icons` icon); they imply `icons` when it's unset                |
| `disabled`                                | MD3 treatment (track 12%, handle/icon 38%, selected handle opaque `surface`); no press, drag, ripple or motion                |
| `label`                                   | visible label — what the switch turns **on**. Renders a `<label>` row: the text names it, toggles it, previews its state      |
| `supportingText`                          | secondary text under the label, wired to `aria-describedby`. Needs `label`                                                    |
| `labelPosition`                           | `start` _(default — MD3 settings rows: text, then switch)_ · `end` — logical, so RTL mirrors it                               |
| `color`                                   | `primary` _(default, MD3)_ · `secondary` · `tertiary` — swaps the whole role family (track, handle, hovered handle, icon)     |
| `className`                               | the outermost element: the label row when `label` is set, otherwise the control                                               |
| `controlClassName`                        | the switch control (the track box) in both cases                                                                              |

- **States, per MD3 tokens.** Off: `surface-container-highest` track with an
  `outline` border and an `outline` handle that turns `on-surface-variant` on
  hover, focus and press; icon `surface-container-highest`. On: `primary` track (no
  border), `on-primary` handle that turns `primary-container` on hover, focus and
  press; icon `on-primary-container`. The state layer is `on-surface` (off) /
  `primary` (on) at 8% hover, 10% focus and press, and rides on the handle. Focus
  adds MD3's 3dp `secondary` indicator around the **track**. Labels stay
  `on-surface` whatever the state (MD3).
- **Expressive motion, CSS-only, from Compose's `Switch`.** Toggling slides and
  resizes the handle on M3 Expressive's _fast spatial_ spring (damping 0.6,
  stiffness 800): ~9.5% overshoot, settled in 348ms. Pressing **snaps** the handle
  to 28dp (Compose's `SnapSpec`), and releasing springs it to its new side and size.
  Colors fade in 67ms and icons in 33ms (Material Web); a lone check rotates in from
  −45°. `prefers-reduced-motion` keeps only the fades; disabled switches never
  animate.
- **Drag to toggle** (MD3: "Touch: Tap, Drag"). Past a few pixels the handle follows
  the pointer 1:1, then lands on the side you flicked it towards, or the nearer
  side on a slow release. Releasing on the side it started on changes nothing. A
  vertical swipe still scrolls the page. Each toggle reaches `onChange` exactly
  once, as a normal click.
- **MD3 usage.** Switches turn **one standalone setting on or off, and take effect
  immediately**, with no Save step. For several related options use checkboxes; for
  one choice from a list, radios; for opposing options (list / map), a connected
  button group. Always pair a switch with a short inline label that describes what
  it turns on. Never put text inside the switch, and only use icons whose meaning is
  unambiguous (check / close).

**`Slider`** and **`RangeSlider`** are the MD3 **Expressive** sliders
(m3.material.io/components/sliders), ported from Compose `SliderTokens` /
`SliderDefaults.drawTrack` and MDC-Android's `Widget.Material3Expressive.Slider.*`.
The anatomy is the Expressive one: a **4dp bar handle** with a **6dp gap** to each
track segment, **2dp inside corners** facing the handle, the size's corner on the
track ends, and a **4dp stop dot** that anchors the end of the inactive track.
Pressing, dragging or keyboard-focusing **squeezes the handle to 2dp** and (when
enabled) pops the **value indicator**. Each handle is a **native
`<input type="range">`** (invisible, pointer-inert) that carries focus, the
keyboard, form submission and the accessibility tree; the pointer is handled on the
whole slider. Both live on `@chatool/ui/slider`.

| Size (`size`)  | Track | Handle height | Track corner | Inset icon |
| -------------- | ----- | ------------- | ------------ | ---------- |
| `xs` (default) | 16dp  | 44dp          | 8dp          | —          |
| `s`            | 24dp  | 44dp          | 8dp          | —          |
| `m`            | 40dp  | 52dp          | 12dp         | 24dp       |
| `l`            | 56dp  | 68dp          | 16dp         | 24dp       |
| `xl`           | 96dp  | 108dp         | 28dp         | 32dp       |

| Prop (both)                   | Values                                                                                                                                             |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `min` / `max` / `step`        | defaults `0` / `100` / `1`; `step="any"` is continuous (arrow keys then move 1%)                                                                   |
| `stops`                       | `true` — a stop dot at every step (MD3 "stops" / discrete; handles line up with the dots) · `number[]` — **custom** stops, the only allowed values |
| `endStops`                    | `true` _(default)_ — the 3:1 contrast anchor at the inactive track's end(s); `false` drops it                                                      |
| `largeStep`                   | Page Up / Page Down / Shift+Arrow / Space+Arrow increment; default ≈10% of the range in whole steps                                                |
| `valueIndicator`              | `false` _(default)_ · `true` (while pressed, dragged or keyboard-focused) · `"always"`                                                             |
| `format` / `locale`           | `Intl.NumberFormatOptions` (serializable) or `(value) => string` — the indicator text and `aria-valuetext`                                         |
| `size`                        | `xs` _(default)_ · `s` · `m` · `l` · `xl`                                                                                                          |
| `orientation`                 | `horizontal` _(default)_ · `vertical` (bottom = min; default height 12.5rem, set it with `className="h-64"`)                                       |
| `inverted`                    | max at the start (horizontal) / top (vertical); arrow keys follow the screen                                                                       |
| `disabled`                    | MD3 disabled colors; also disabled inside a `<fieldset disabled>`                                                                                  |
| `haptics`                     | a short vibration per new value while dragging (Vibration API, Android browsers)                                                                   |
| `name` / `form`               | form submission (a range submits both values under `name`); a form reset restores `defaultValue`                                                   |
| `classNames`                  | per-part classes: `track`, `activeTrack`, `inactiveTrack`, `stop`, `thumb`, `handle`, `valueIndicator`, `icon`, `input`                            |
| `className` / `style` / `ref` | the root `<div>` (every other `<div>` prop too)                                                                                                    |

| `Slider` only                                 | Values                                                                                                      |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `value` / `defaultValue` / `onValueChange`    | a `number`; default `min` (the midpoint when `centered`)                                                    |
| `onValueCommit`                               | once per gesture — pointer up or key press (Compose's `onValueChangeFinished`)                              |
| `centered`                                    | MD3 **centered** slider: the active track grows from the middle (a 6dp gap marks the centre)                |
| `icon` / `endIcon`                            | MD3 **inset icons** (M/L/XL; not on centered): a node or `(value) => node`; `endIcon` replaces the end stop |
| `getAriaValueText`                            | `(value) => string`                                                                                         |
| `id` / `autoFocus` / `inputRef`               | the native input (`<label htmlFor={id}>` names it)                                                          |
| `aria-label` / `-labelledby` / `-describedby` | go to the native input                                                                                      |

| `RangeSlider` only                         | Values                                                                                              |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `value` / `defaultValue` / `onValueChange` | `[start, end]`; default `[min, max]`                                                                |
| `onValueCommit`                            | once per gesture                                                                                    |
| `minStepsBetweenThumbs`                    | minimum handle distance in steps (stops, for custom stops); default `0` — they meet but never cross |
| `thumbLabels`                              | the two handles' names; default `["Minimum", "Maximum"]`                                            |
| `getAriaValueText`                         | `(value, index) => string`                                                                          |
| `inputRefs`                                | refs to the two native inputs                                                                       |
| `aria-label` / `aria-labelledby`           | name the `role="group"` root                                                                        |

- **Colors (MD3 + MDC tokens).** Active track and handle `primary`, inactive track
  `secondary-container`; stops `on-primary` on the active track and
  `on-secondary-container` on the inactive one (inset icons the same); value
  indicator `inverse-surface` with `inverse-on-surface` `label-large` text in a
  48×44dp pill. Disabled: active track `on-surface` 38%, inactive 12%, handle 38%
  over `surface`, stops `inverse-on-surface` / `on-surface`. Focus: the 3dp
  `secondary` indicator, 2dp around the squeezed handle.
- **Geometry, exactly as Compose draws it.** The track is inset half a handle at
  each end; a segment ends `handle/2 + 6dp` short of a handle; a segment shorter
  than its corner is dropped (no hairline slivers). With stops, interior values sit
  at `corner + f × (length − 2 × corner)` so the handle lines up with the dots, which
  are inset into the rounded caps; dots under the handle gap are hidden, and dots
  on the active track flip to `on-primary`. A centered slider leaves a 6dp gap at
  the centre.
- **Inset icon hand-off.** The icon sits 10dp inside the active track's start; when
  the active track is shorter than the icon + padding it cross-fades onto the
  inactive track, just past the handle (MD3: "the icon moves to the inactive
  track"). Pass a function to swap it, e.g. volume → mute at 0.
- **Expressive motion.** Value jumps (track click, keys, controlled updates) glide
  on the Expressive **default spatial** spring (0.8 / 380, 412ms); dragging follows
  the pointer 1:1. The handle squeeze and value-indicator pop use the **fast
  spatial** spring (0.6 / 800, 348ms); colors and fades use the effects springs.
  All are CSS `linear()` curves sampled from the Compose springs.
  `prefers-reduced-motion` keeps only the fades.
- **Pointer.** Press anywhere: the nearest handle comes to the pointer (MD3 "select
  jump"); pressing _on_ a handle grabs it without a jump; stacked range handles are
  split by the first drag direction. Touch waits for movement along the track, so
  scrolling the page across a slider never changes it.
- **MD3 usage.** Changes take effect **immediately**. Use **standard** when the
  value starts at zero, **centered** when zero / the default is in the middle,
  **range** for a min–max pair (avoid vertical range sliders). Keep stops few;
  reserve **XL** for hero moments. Inset icons only on M/L/XL standard sliders.

**`Card`** is the MD3 card — a container for content and actions about **one
subject** — with the exact Compose / Material Web tokens and M3 **Expressive**
shape and motion. Three variants, same legibility and function, different
separation: **elevated** (`surface-container-low`, level 1 shadow), **filled**
(`surface-container-highest`, subtle, the default — like Compose's `Card()`) and
**outlined** (`surface` + a 1dp `outline-variant` boundary). The container has a
12dp (`corner-medium`) shape and 16dp padding; parts are composed as children, and
the container is the only required one.

| Prop          | Values                                                                                                                                                                                                                                             |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`     | `filled` _(default)_ · `elevated` · `outlined`                                                                                                                                                                                                     |
| `shape`       | the M3 Expressive corner scale: `none` · `extra-small` · `small` · `medium` _(default, 12dp)_ · `large` · `large-increased` · `extra-large` · `extra-large-increased` · `extra-extra-large` (48dp). Changes morph on the Expressive spatial spring |
| `orientation` | `vertical` _(default)_ · `horizontal` (media beside the content — MD3's compact layout)                                                                                                                                                            |
| `asChild`     | render onto the child: `<article>`, an `<li>` in a collection, or — for a **directly actionable** card — `<a>` / `<button>` / `<label>` / a router `<Link>`                                                                                        |
| `interactive` | hover / pressed / focus states, ripple, pointer cursor. **Auto-detected** for an `asChild` `<a>`, `<button>`, `<label>`, `<summary>` or a child with `href` / `onClick`; a `CardPrimaryAction` needs neither                                       |
| `disabled`    | `<button>` card → native `disabled`; other actionable cards → `aria-disabled`; a container card → `inert`. MD3's disabled container, elevation and outline, content at 38%                                                                         |
| `dragged`     | picked up: dragged elevation (level 4 elevated, 3 filled/outlined) + the 16% dragged state layer, drawn in front of its siblings                                                                                                                   |
| `selected`    | MDC-Android's checked card: `secondary` 16% tint, `secondary` outline (outlined) and state layer, and a 24dp check-circle at the top-end corner. Sets `aria-pressed` on a `<button>` card                                                          |
| `checkIcon`   | the check shown while selected: `true` (built-in), a node, or `false`. Defaults to `true` whenever `selected` is set; pass it for `<label>` / toggle-action cards                                                                                  |

| Part                 | What it is                                                                                                                                                                                                                                                                                                                                                           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CardMedia`          | thumbnail / image / video. **Full-bleed** by default (cancels the padding on every edge it touches, orientation- and position-aware); `inset` keeps the padding with an **optically round** radius (outer − padding); `placement="first"` moves it to the top visually while the DOM keeps the heading first; `asChild` makes the `<img>` / `<video>` itself the box |
| `CardHeader`         | row of `leading` (avatar / thumbnail) · text column (`children`) · `trailing` (overflow-menu `IconButton`, timestamp)                                                                                                                                                                                                                                                |
| `CardContent`        | the text block; it grows, so the actions of equal-height cards line up at the bottom                                                                                                                                                                                                                                                                                 |
| `CardHeadline`       | an `<h3>` in `title-medium` (`size` `small` · `medium` · `large` → `title-*`); `asChild` picks the level; `maxLines` clamps                                                                                                                                                                                                                                          |
| `CardSubhead`        | `<p>`, `body-medium`, `on-surface-variant`; `maxLines`                                                                                                                                                                                                                                                                                                               |
| `CardSupportingText` | `<p>`, `body-medium`, `on-surface-variant`, 8dp below the text above it; `maxLines`                                                                                                                                                                                                                                                                                  |
| `CardActions`        | buttons / icon buttons / chips, pushed to the bottom, wrapping; `align` `end` _(default)_ · `start` · `between` · `stretch`                                                                                                                                                                                                                                          |
| `CardPrimaryAction`  | the **primary action area**: a real `<a href>` (or `<button>`, or `asChild` for a router link) whose `::after` stretches over the card; `disabled`, and `selected` for a toggle `<button>`                                                                                                                                                                           |

- **States, per tokens.** Hover: elevated 1 → 2, filled / outlined 0 → 1, 8%
  `on-surface` state layer. Focus: 10% layer + MD3's 3dp `secondary` indicator 2dp
  outside the container; an outlined card's outline turns `on-surface`. Pressed:
  10% layer, elevated sinks back to level 1, plus a ripple **across** the card
  (state layer and ripple sit above the content, as in Compose, so they cover
  full-bleed media). Dragged: 16% layer. A **container** card has none of these
  (MD3: non-actionable cards don't hover or ripple).
- **Motion.** Elevation, colors and the outline follow Compose's elevation tweens —
  enter 120ms `FastOutSlowIn`, exit 150ms `(0.4, 0, 0.6, 1)`. Corner changes ride
  the M3 Expressive default spatial spring (412ms); the check icon pops in on the
  fast spatial spring (~9.5% overshoot, 348ms) and leaves on a quick
  emphasized-accelerate fade. `prefers-reduced-motion` keeps only the fades.
- **MD3 usage.** One subject per card; don't force content into cards where
  spacing, headlines or dividers would do. Collections are **coplanar** (same
  resting elevation) in a grid, list or carousel, ≤ 8dp apart; filters and sorting
  sit outside the collection. A card is **either** a container holding actions
  **or** directly actionable — never an action on an actionable surface (the
  stretched `CardPrimaryAction` keeps nested controls above it, never under it).
  Cards don't scroll internally: clamp with `maxLines` and expand / navigate for
  the rest. Avoid text over images, or add a scrim. Swipe and drag need a
  single-pointer alternative (e.g. a menu).

### Tooltip (`@chatool/ui/tooltip`)

The MD3 tooltip, **plain** or **rich**, with M3 Expressive motion. It wraps one
element (the **anchor**) and renders nothing else until it shows.

- **Plain** labels an element with no text of its own (icon buttons): an
  `inverse-surface` container, `body-small` `inverse-on-surface` text, 4dp
  corners, 24dp min height, 8dp side padding, 200dp max width. One line is
  centred; wrapped text is start-aligned. It sits **above** the anchor, 4dp away.
- **Rich** explains: a `surface-container` card at elevation 2 with 12dp corners
  and a 320dp max width, an optional `title-small` subhead, `body-medium`
  supporting text and up to two `primary` text buttons. Padding is 12dp top, 16dp
  sides, 8dp bottom (12dp without actions); 4dp between subhead and text, 12dp
  above the 40dp action row. It sits at the anchor's **bottom corner** (MD3: "the
  bottom right of the parent element").

| Prop                                                                          | Values                                                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`                                                                    | the anchor: **one** element that forwards its props and `ref` to a DOM node (`Button`, `IconButton`, any native element)                                                                                                                |
| `content`                                                                     | the message (plain) or supporting text (rich). Empty (`null`, `""`, `false`) renders nothing                                                                                                                                            |
| `variant`                                                                     | `plain` · `rich`. Defaults to `rich` when `title`, `actions` or `persistent` is set                                                                                                                                                     |
| `title`                                                                       | rich subhead (one line)                                                                                                                                                                                                                 |
| `actions`                                                                     | rich actions: up to two `TooltipAction`s. Clicking one closes the tooltip, unless it has `data-tooltip-keep-open`                                                                                                                       |
| `persistent`                                                                  | MD3 **persistent** rich tooltip: opens on the anchor's **click** (not hover / focus) and stays until Escape, a press elsewhere, focus moving away, or an action. `defaultOpen` shows one on page load                                   |
| `caret`                                                                       | Compose's 16×8dp caret pointing at the anchor's centre; follows flips and shifts                                                                                                                                                        |
| `side`                                                                        | `top` _(plain default)_ · `bottom` _(rich default)_ · `start` · `end` (logical) · `left` · `right`                                                                                                                                      |
| `align`                                                                       | `center` _(plain default)_ · `start` · `end` (edges flush) · `after` _(rich default)_ · `before` (beside the anchor, corners touching)                                                                                                  |
| `offset` / `alignOffset`                                                      | px from the anchor (default `4`, MD3; use `8` for text with no visual boundary) / extra shift along the edge                                                                                                                            |
| `collisionPadding` / `flip`                                                   | minimum distance from the viewport edges (default `8`) / flip to the opposite side or mirrored alignment when out of room (default `true`). It also shifts along the edge to stay on screen                                             |
| `open` / `defaultOpen` / `onOpenChange`                                       | controlled or uncontrolled. `onOpenChange(open, { reason, event })`; `reason` is `hover` · `focus` · `blur` · `long-press` · `click` · `press` · `escape` · `outside-press` · `focus-outside` · `action` · `anchor-hidden` · `replaced` |
| `disabled`                                                                    | never show it (the anchor keeps its name)                                                                                                                                                                                               |
| `relationship`                                                                | `description` _(default)_: `aria-describedby` · `label`: the text **names** the anchor (`aria-label`; string `content` only) · `none`: you wire it                                                                                      |
| `interactive`                                                                 | the tooltip has controls: it becomes a non-modal `dialog`, the anchor gets `aria-haspopup` / `aria-expanded`, Tab moves in and out. Defaults to `true` with `actions` or `persistent`                                                   |
| `hoverable`                                                                   | keep it open while the pointer is over it (default `true`, WCAG 1.4.13); `false` makes it ignore the pointer                                                                                                                            |
| `showDelay` / `hideDelay` / `skipDelay` / `touchShowDelay` / `touchHideDelay` | ms; defaults `500` / `1500` / `300` / `500` / `1500` (see Behavior). Any of them can be set app-wide with `TooltipProvider`                                                                                                             |
| `container`                                                                   | where it renders. Default: the anchor's open `<dialog>`, else `<body>`                                                                                                                                                                  |
| `className` / `style` / other `div` props                                     | the tooltip **surface**                                                                                                                                                                                                                 |

| Export            | What it is                                                                                                                                                       |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TooltipProvider` | optional defaults for every tooltip below it: the five timings and `container`. A tooltip's own props win; nested providers inherit what they don't set          |
| `TooltipAction`   | a rich tooltip's action: `Button` with `variant="text"` and the padding the action row is built around (labels line up with the text). Every `Button` prop works |

- **Behavior (MD3).** Hover (mouse / pen) shows it after `showDelay`; while a
  tooltip is showing, or within `skipDelay` after one closed, the next shows at
  once, so scanning a toolbar reads fluently. **Keyboard focus** shows it at once
  (`:focus-visible` only, never a mouse click). **Touch:** a long-press shows it
  and swallows the click that would follow; it stays `touchHideDelay` after
  release. Leaving starts `hideDelay` (MD3: "disappear 1.5 seconds after
  navigating away"); moving onto the tooltip itself keeps it. **Only one** shows
  at a time: a new tooltip closes the previous one. Pressing the anchor, a press
  elsewhere, Escape, blur and the anchor scrolling out of view all close it at
  once.
- **Motion.** Compose's `TooltipBox`: scale 0.8 → 1 on the Expressive
  **fast-spatial** spring (350ms, ~9.5% overshoot), growing out of the point
  nearest the anchor, with a **fast-effects** fade (140ms). Exits fade and shrink
  on fast effects only. `prefers-reduced-motion` keeps the fade and drops the
  scale.
- **Placement.** Rendered in the browser's **top layer** (native Popover API):
  above every stacking context, `overflow` clip and modal `<dialog>`, with no
  `z-index` to manage. Positioned with Floating UI: it flips, shifts to stay
  `collisionPadding` inside the viewport, follows its anchor on scroll and resize,
  and mirrors `start` / `end` in RTL.
- **MD3 usage.** Plain tooltips for icon-only buttons, not for elements that
  already show their label. Keep plain text short; use rich for definitions and
  explanations. Never hide critical information in a tooltip (use a dialog).
  Persistent rich tooltips appear on click or on page load for feature discovery
  (give those a subhead); avoid them on icon buttons.

### Rich tooltip (`@chatool/ui/rich-tooltip`)

MD3's **rich tooltip with button actions** as a dedicated, composable component:
longer, explanatory context for an element, with an optional subhead, inline
links and up to two text buttons. It shares the overlay engine with `Tooltip`
(top layer, Expressive motion, the same interaction controller and one-at-a-time
rule) but is built from parts, so every piece takes its own props, `className`
and `asChild`. `Tooltip variant="rich"` still works for the simple prop-based
case.

- **Anatomy & measurements** (m3.material.io specs, Compose `RichTooltip` /
  `RichTooltipTokens`): `surface-container` container, `corner-medium` (12dp),
  elevation level 2, 320dp max width (40dp min width, 24dp min height); padding
  12dp top, 16dp sides, 8dp bottom with actions (12dp without). `title-small`
  subhead and `body-medium` supporting text in `on-surface-variant`, 4dp apart
  (the subhead baseline lands at Compose's 28dp, the text's 24dp below it); a
  40dp row of `label-large` `primary` text buttons 12dp under the text, their
  labels aligned with it. The five MD3 configurations (subhead / text / one or two
  buttons) all fall out of which parts you render.
- **Placement:** MD3's "bottom right of the parent element" by default (`side
"bottom"`, `align "after"`), `center` for MD3's desktop variant. It flips when
  out of room and shifts **in 8dp steps** (MD3: "adjusts in increments of 8dp to
  avoid going off-screen"; `positionStep`). Never covers its anchor.
- **Motion:** Compose's `TooltipBox`: scale 0.8 → 1 on the Expressive
  fast-spatial spring out of the anchor, fast-effects fade; exits are
  effects-only; reduced motion keeps the fade.

| `RichTooltip` prop                                                            | Values                                                                                                                                                                                                                                                                                                                            |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`                                                                    | **composed:** a `RichTooltipTrigger` + a `RichTooltipContent` · **shorthand** (`supportingText` set): the anchor element itself                                                                                                                                                                                                   |
| `supportingText` / `subhead` / `actions`                                      | shorthand content: the text (switches to shorthand mode), the optional one-line subhead, up to two `RichTooltipAction`s                                                                                                                                                                                                           |
| `contentProps`                                                                | shorthand: props for the generated `RichTooltipContent` (`className`, `style`, `elevation`, `maxWidth`, …)                                                                                                                                                                                                                        |
| `trigger`                                                                     | `hover` _(default)_: MD3's **transient** tooltip (hover after `showDelay`, keyboard focus, touch long-press; leaves 1.5s after the pointer) · `click`: **persistent** (click toggles; stays until Escape, a press elsewhere, focus moving away or an action) · `manual`: only code opens it (Compose's `enableUserInput = false`) |
| `open` / `defaultOpen` / `onOpenChange`                                       | controlled or uncontrolled; `onOpenChange(open, { reason, event })` with `Tooltip`'s reasons plus `programmatic`                                                                                                                                                                                                                  |
| `state`                                                                       | a `useRichTooltipState()` object (Compose's `TooltipState`): `show()` / `dismiss()` / `toggle()` from anywhere. Wins over `open`                                                                                                                                                                                                  |
| `anchor`                                                                      | point at something other than the trigger: an element, a ref, or a **virtual anchor** (`{ getBoundingClientRect, contextElement? }`: a text selection, a click point, a canvas hit). An element anchor with no trigger becomes the trigger                                                                                        |
| `side` / `align`                                                              | `bottom` _(default)_ · `top` · `start` · `end` · `left` · `right` / `after` _(default)_ · `before` · `start` · `center` · `end`                                                                                                                                                                                                   |
| `offset` / `alignOffset` / `collisionPadding` / `flip`                        | px from the anchor (`4`) / along the edge (`0`) / from the viewport edges (`8`) / flip when out of room (`true`)                                                                                                                                                                                                                  |
| `positionStep`                                                                | collision shifts in multiples of this many px (`8`, MD3); `0` = exact                                                                                                                                                                                                                                                             |
| `caret`                                                                       | `true` for Compose's 16×8dp caret, or `{ width, height }` (px or any length)                                                                                                                                                                                                                                                      |
| `interactive`                                                                 | override the automatic detection (actions, links or controls in the content, or a `click` / `manual` trigger → non-modal `dialog`)                                                                                                                                                                                                |
| `announce`                                                                    | live-region announcement when it appears without the user asking at its trigger (page load, code, click, long-press): `true` / `polite` _(default)_ · `assertive` · `false`                                                                                                                                                       |
| `hoverable` / `disabled` / `container`                                        | stay open under the pointer (`true`, WCAG 1.4.13; forced on with controls) / never show / where to render                                                                                                                                                                                                                         |
| `showDelay` / `hideDelay` / `skipDelay` / `touchShowDelay` / `touchHideDelay` | ms, `500` / `1500` / `300` / `500` / `1500`; app-wide via `TooltipProvider` from `@chatool/ui/tooltip`                                                                                                                                                                                                                            |

| Part                        | What it is                                                                                                                                                                                                                                            |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RichTooltipTrigger`        | wraps **one** ref-forwarding element (no DOM of its own) and gives it the listeners and ARIA; its props go to the child                                                                                                                               |
| `RichTooltipContent`        | the surface (portalled, top layer). `elevation` `0`–`5` (default `2`), `maxWidth` (px or length), `className` / `style` / `div` props                                                                                                                 |
| `RichTooltipSubhead`        | `title-small` subhead; labels an interactive tooltip. `asChild` to render your own heading                                                                                                                                                            |
| `RichTooltipSupportingText` | `body-medium` text; inline `<a href>` links are `primary`, underlined, focusable. `asChild` for your own element                                                                                                                                      |
| `RichTooltipActions`        | the action row (start-aligned, 8dp gap, wraps only if it must)                                                                                                                                                                                        |
| `RichTooltipAction`         | MD3's `primary` text button (`Button`, every prop). `closeOnClick` (default `true`; `event.preventDefault()` keeps it open once). **Async:** return a promise from `onClick` → spinner, tooltip held open, closes on resolve, stays on reject (retry) |
| `useRichTooltipState()`     | `{ open, show, dismiss, toggle, setOpen }` for the `state` prop; options `defaultOpen`, `onOpenChange`                                                                                                                                                |
| `useRichTooltip()`          | inside the content: `{ open, interactive, dismiss(event?), hold() }` for custom parts (your own close button, a form that holds the tooltip open while saving)                                                                                        |

- **MD3 usage.** Rich tooltips are for definitions, explanations and feature
  discovery, not critical information (use a dialog). Keep the subhead to one
  line; give one whenever the tooltip opens on its own. At most two short buttons,
  side by side. Avoid persistent (`click`) rich tooltips on icon buttons. One
  transient tooltip at a time; persistent ones stay until the person interacts
  elsewhere.

### Text field (`@chatool/ui/text-field`)

The MD3 text field, **filled** or **outlined**, with M3 Expressive motion. One
component covers MD3's single-line field, growing **multi-line** field and fixed
**text area**, over the real `<input>` / `<textarea>`.

- **Anatomy & sizes** (Compose `FilledTextFieldTokens` / `OutlinedTextFieldTokens`
  v0_210 + `TextFieldImpl.kt`, Material Web `md-*-field`). 56dp tall; 16dp
  top/bottom padding, or 8dp + the 16dp floated-label line + 24dp of input + 8dp
  for a filled field with its label inside. 16dp start/end; an icon is a 24dp
  glyph in a 48dp target flush with the edge (12dp in), 16dp from the text.
  Prefix / suffix sit 2dp from the text. Supporting text and the counter are
  body-small, 4dp below and 16dp in, 16dp apart. Corners: extra-small (4dp), top
  only when filled. Default width 280dp (Compose's `MinWidth`); `className="w-full"`
  to fill. **Density** `-1`…`-4` removes 4dp per step (56 → 40dp).
- **Colors.** Filled: `surface-container-highest` container, `on-surface-variant`
  1dp active indicator, 8% `on-surface` hover state layer (indicator →
  `on-surface`). Outlined: 1dp `outline` (hover `on-surface`), transparent
  container. Focused: 2dp `primary` indicator / outline, `primary` label and
  caret. Error: `error` label, indicator, trailing icon, supporting text and
  caret; hovering an unfocused error field shifts label / indicator / trailing
  icon to `on-error-container`. Disabled: content `on-surface` 38%, filled
  container 4%, outline 12%, no motion. Read-only looks like enabled (MD3).
- **Label.** Rests in the middle (body-large, aligned with the text) and floats on
  focus, once there's a value, on autofill, or always (`alwaysFloatLabel`,
  date/time types): to the top of a filled container, or into a **notch** in the
  outline (4dp padding each side) at 16dp, above a leading icon. The notch is
  CSS-only (an invisible copy of the floated label sizes it), so it's exact for
  any font. An outlined field with a label reserves 8dp above itself so the
  floated label never overlaps what's above (Compose does the same).
  `labelPosition="above"` puts a body-small label above the container instead.
- **Motion (Expressive).** The label moves **and resizes** (body-large →
  body-small — the real font size, as Compose lerps the text style) on the
  fast-spatial spring (0.6 / 800, 348ms, ~9.5% overshoot); the indicator /
  outline thickens on the same spring and the notch opens from its centre with
  it. Colors use fast effects (137ms); the placeholder fades in on slow effects
  (299ms) when an empty field gains focus. `prefers-reduced-motion` keeps the
  fades only.

| Prop                                         | Values                                                                                                                                                                                                           |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                                    | `filled` _(default)_ · `outlined` — same function, different emphasis; don't mix them in one region                                                                                                              |
| `label`                                      | the label (every field should have one). A real `<label for>`; omit only when an adjacent label names the field (then pass `aria-label` / `aria-labelledby`)                                                     |
| `labelPosition`                              | `attached` _(default: inside / in the outline)_ · `above` (Compose's `TextFieldLabelPosition.Above`)                                                                                                             |
| `alwaysFloatLabel`                           | keep the inside label floated while empty, so `placeholder`, `prefix` and `suffix` stay visible                                                                                                                  |
| `placeholder`                                | hint text; with an inside label it shows only while focused (MD3)                                                                                                                                                |
| `required` / `requiredIndicator`             | native `required` + MD3's asterisk after the label (part of the accessible name). `requiredIndicator` replaces `"*"`; `null` hides it                                                                            |
| `supportingText` / `supportingTextOnFocus`   | helper text under the field (`aria-describedby`), `error`-colored while invalid; optionally only while focused (space stays reserved)                                                                            |
| `error`                                      | `true` forces the error state + `aria-invalid`; `false` suppresses it (a form library owns validation); `undefined` _(default)_ also shows it for native constraint failures after interaction (`:user-invalid`) |
| `errorText`                                  | replaces `supportingText` while invalid (MD3: swap, don't stack); announced with `role="alert"` when `error` turns on                                                                                            |
| `errorIcon`                                  | `true` _(default)_: MD3's trailing error glyph in the error state, only when there's no `trailingIcon`. A node replaces it, `false` turns it off                                                                 |
| `leadingIcon` / `trailingIcon`               | an icon or `IconButton`, each in a 48dp box; mirror in RTL. Decorative SVGs follow the icon colors                                                                                                               |
| `prefix` / `suffix`                          | text before / after the input (`$`, `kg`, `@gmail.com`), shown with the floated label, added to `aria-describedby`                                                                                               |
| `clearable` / `clearIcon`                    | MD3's clear icon button, only while there's editable text; **Escape** clears too. Fires `onChange` like typing, keeps focus, stays out of the Tab order                                                          |
| `passwordToggle`                             | `type="password"` gets a show / hide button by default (`false` to remove); relabels itself and re-hides the password on form submit / reset                                                                     |
| `counter`                                    | MD3 character counter, automatic with `maxLength` (`n/max`, spoken "n of max characters"); `true` without `maxLength` shows a count; `false` hides it                                                            |
| `multiline` / `minRows` / `maxRows` / `rows` | a `<textarea>`: grows from `minRows` _(1)_ to `maxRows` (then scrolls); with `rows`, a fixed-height MD3 **text area**                                                                                            |
| `density`                                    | `"0"` _(default)_ · `"-1"` · `"-2"` · `"-3"` · `"-4"` (−4dp each). MD3: let users opt into density, don't default to it                                                                                          |
| `color`                                      | focus accent: `primary` _(default, MD3)_ · `secondary` · `tertiary`                                                                                                                                              |
| `labels`                                     | localized strings: `clear`, `showPassword`, `hidePassword`, `error`, `characterCount` (`{count}` / `{max}` template)                                                                                             |
| `asChild` + `children`                       | render your own control (masked input, autocomplete input) as the field; it gets the classes, `id`, `placeholder`, `aria-*`                                                                                      |
| `classNames`                                 | extra classes per part: `container`, `input`, `label`, `leadingIcon`, `trailingIcon`, `prefix`, `suffix`, `supportingText`, `counter`                                                                            |
| `className` / `style`                        | the **root** (width, margins, token overrides)                                                                                                                                                                   |
| everything else                              | the native control: `name`, `type`, `value` / `defaultValue`, `onChange`, `maxLength`, `pattern`, `autoComplete`, `inputMode`, `disabled`, `readOnly`, `aria-*`, `ref`, …                                        |

- **MD3 usage.** Every field gets a label (short, never truncated or wrapped).
  Swap supporting text for error text instead of adding a line; describe how to
  fix the error. Mark required fields with `*` and explain it once (supporting
  text or a note at the top of the form). Prefer a fixed-height text area to a
  growing multi-line field on the web. Use clear icons only when there's text.
  Don't span the full width of large screens; don't make dense fields the
  default.

### Chips (`@chatool/ui/chip`, `@chatool/ui/chip-set`)

MD3 chips — **assist**, **filter**, **input** and **suggestion** — with M3
Expressive shape morph and motion, plus `ChipSet`, the keyboard / selection
container MD3 asks for ("chips appear as a group").

- **Variants (pick by purpose and author).** _Assist_: a smart, contextual action
  (start with a verb: "Add to calendar"). _Filter_: a tag that filters a
  collection; selecting it adds a leading checkmark. _Input_: a piece of
  information the person entered (a contact, a tag), with a remove action.
  _Suggestion_: a dynamically generated suggestion (a quick reply). Chips aren't
  buttons: use them for contextual, supplemental options, in a set — never alone
  and never to finish or progress a task.
- **Anatomy & sizes** (m3.material.io specs, Compose `*ChipTokens` v7_0_1 +
  `Chip.kt`, Material Web v34). 32dp tall, `label-large`, 18dp icons, a 24dp round
  avatar. Compose's exact spacing: 16dp | label | 16dp with no icon; 8dp | icon |
  8dp | label | 16dp with a leading icon; input chips 4dp | avatar | 8dp; a
  trailing icon / remove action sits 8dp after the label with 8dp end padding.
  Labels truncate with an ellipsis (MD3: ≤ 20 characters). Every chip has a 48dp
  touch target (the remove action too: 48 × 48dp), even though it's 32dp tall.
- **Colors.** Flat chips are transparent with a 1dp `outline-variant` outline
  (`on-surface` / `on-surface-variant` when focused); `elevated` chips (over
  images or busy backgrounds) are `surface-container-low` with elevation 1 → 2 on
  hover. Labels: assist `on-surface`, the others `on-surface-variant`. Leading
  icons `primary` (an input chip's is `on-surface-variant` and turns `primary` on
  hover / focus / press). Selected filter / input chips fill with
  `secondary-container` and drop the outline (`on-secondary-container` content);
  a selected flat filter chip rises to elevation 1 on hover. State layers 8% /
  10% / 10% / 16% (hover / focus / press / drag) of the label color; 3dp
  `secondary` focus ring 2dp outside. Disabled: content `on-surface` 38%,
  outline 12%, a selected or elevated container `on-surface` 12%.
- **M3 Expressive (default).** From Compose's `ChipsTokens` (v37) and the
  `@material3expressive` `FilterChip` / `InputChip(shapes = …)` overloads: the
  container **morphs** — 12dp corners at rest, a **full pill when selected**,
  8dp **while pressed** — on the fast-spatial spring (0.6 / 800, 348ms, ~9.5%
  overshoot). The checkmark is **revealed from the start edge** on the same
  spring (Compose's `expandHorizontally`) and fades on default effects (212ms);
  a chip with its own icon cross-fades the icon into the check. Filter / input
  chips tighten the icon ⇄ label spacing to 4dp, and an unselected filter chip's
  icon is the tonal `on-surface-variant`. `expressive={false}` gives the
  baseline spec: a static 8dp corner, 8dp spacing, a `primary` icon.
  `prefers-reduced-motion` keeps the fades only.
- **`ChipSet`.** A `role="toolbar"` (WAI-ARIA APG toolbar, like Material Web's
  `md-chip-set`) with a **single Tab stop**, ←/→ (mirrored in RTL) through every
  chip action with wrap-around (`loop`), Home / End, and selection:
  `selectionMode="single"` (an alternative to segmented buttons / radios) or
  `"multiple"`, controlled or uncontrolled, `required`, and `name` to submit the
  selection with a form. `layout="wrap"` _(default)_ breaks onto new lines (8dp
  gaps); `layout="scroll"` is one horizontally scrolling row.

**`Chip` props**

| Prop                                                    | Values                                                                                                                                                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                                               | `assist` _(default)_ · `filter` · `input` · `suggestion`                                                                                                                                    |
| `children`                                              | the label (the chip's accessible name)                                                                                                                                                      |
| `icon`                                                  | leading 18dp icon (decorative). A filter chip swaps it for the checkmark while selected                                                                                                     |
| `avatar`                                                | input chips: a 24dp round image or initials (wins over `icon`)                                                                                                                              |
| `trailingIcon`                                          | decorative trailing icon inside the chip (e.g. a menu arrow on a filter chip); ignored when the chip is removable                                                                           |
| `selected` / `defaultSelected` / `onSelectedChange`     | filter / input chips: controlled or uncontrolled selection (`aria-pressed`). Inside a selectable `ChipSet` the set's value wins                                                             |
| `selectedIcon`                                          | filter chips: the selected leading icon (default: a checkmark); `false` for color-only selection                                                                                            |
| `value`                                                 | the chip's identity inside a `ChipSet` (selection and `onRemove`)                                                                                                                           |
| `removable` / `onRemove` / `removeLabel` / `removeIcon` | a remove action ("Remove {label}", 48dp target), also on Backspace / Delete. Implied by `onRemove`, `removeOnly`, or an input chip in a set with `onRemove`. `removeLabel` = localized name |
| `removeOnly`                                            | input chips whose only action is removal: the whole chip is **one** remove button                                                                                                           |
| `elevated`                                              | assist / filter / suggestion chips over images or busy backgrounds                                                                                                                          |
| `expressive`                                            | `true` _(default)_: M3 Expressive shape morph + spacing + tonal icon · `false`: the baseline spec                                                                                           |
| `loading`                                               | a spinner replaces the leading icon; `aria-busy`, keeps its colors, ignores activation                                                                                                      |
| `disabled` / `softDisabled`                             | native `disabled` (skipped by the keyboard) / `aria-disabled` (same look, still focusable)                                                                                                  |
| `dragged`                                               | drag-and-drop feedback: elevation 4 + the 16% dragged layer                                                                                                                                 |
| `href` / `target` / `rel` / `download` / …              | a link chip (`<a>`); links can't be disabled                                                                                                                                                |
| `asChild`                                               | put the chip's primary action on your element (e.g. Next's `<Link>`); its own text becomes the label                                                                                        |
| `className` / `style`                                   | the **container** (layout, `--md-comp-chip-*` overrides)                                                                                                                                    |
| `actionClassName`                                       | the primary action element                                                                                                                                                                  |
| everything else                                         | the primary action: `onClick`, `id`, `type`, `aria-*`, `data-*`, …                                                                                                                          |

**`ChipSet` props**

| Prop                                       | Values                                                                                                                        |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| `aria-label` / `aria-labelledby`           | the set's accessible name (always give one)                                                                                   |
| `selectionMode`                            | `none` _(default)_ · `single` · `multiple`                                                                                    |
| `value` / `defaultValue` / `onValueChange` | single: `string \| null`; multiple: `string[]`. Chips join by their `value`                                                   |
| `required`                                 | keep at least one chip selected                                                                                               |
| `name` / `form`                            | submit the selection: one hidden `<input name value>` per selected chip                                                       |
| `onRemove`                                 | `(value) => void`; makes the set's input chips removable                                                                      |
| `disabled`                                 | disables every chip                                                                                                           |
| `layout`                                   | `wrap` _(default)_ · `scroll` (one row that scrolls sideways; focus rings and touch targets aren't clipped, scrollbar hidden) |
| `loop`                                     | arrow keys wrap around (default `true`)                                                                                       |
| `role`                                     | `toolbar` _(default)_; override for a different grouping                                                                      |
| everything else                            | the root `<div>`                                                                                                              |

- **MD3 usage.** Show chips in a set (never one alone). Don't mix single- and
  multi-select sets on one page. Filter chips wrap; past two rows consider
  `layout="scroll"`. Show that chips are interactive (a label like "Select type"
  before the set, page context, or `--md-comp-chip-outline-color: outline` for a
  3:1 boundary). Keep elevated chips for images / busy backgrounds. Don't make
  dense chips the default (let users opt in by overriding
  `--md-comp-chip-container-height`).

### Tabs (`@chatool/ui/tabs`)

MD3 tabs — "organize content across different screens and views" — as five
composable parts on one subpath: `Tabs` (state), `TabList` (the row), `Tab`,
`TabPanels` (the content area) and `TabPanel`.

- **Variants.** _Primary_ tabs (default) are the main destinations, placed under
  the top app bar: selected `primary`, a **3dp** indicator with `3,3,0,0`
  corners that spans the content, **inset 2dp** on each side, **≥ 24dp**.
  _Secondary_ tabs are a second level inside a content area (always below
  primary tabs): selected `on-surface`, a **2dp full-width** indicator.
- **Anatomy & sizes** (m3.material.io specs, Compose
  `{Primary,Secondary}NavigationTabTokens` + `Tab.kt` / `TabRow.kt`, Material Web
  v34, MDC-Android `Widget.Material3.TabLayout`). 48dp container, **64dp** with an
  icon stacked above the label (`iconPosition="top"`, default) or 48dp inline
  (`"start"`, 8dp gap). 24dp icons, `title-small` labels, 16dp side padding,
  `surface` container and a 1dp `outline-variant` divider **inside** the height.
  Unselected labels are `on-surface-variant`, `on-surface` while hovered /
  focused / pressed. State layers 8 / 10 / 10% (`primary` when selected and for
  an unselected primary press, else `on-surface`); the ripple is always the
  selected color (Compose). Focus: 3dp `secondary`, drawn **inward** with 8dp
  corners, stopping 1dp above the indicator.
- **Layouts.** `fixed` (default) divides the row into equal sections (MD3: avoid
  more than four); labels may wrap to two lines, then truncate. On wide windows
  `alignment="center"` / `"start"` sizes every tab to the widest one and aligns
  the group (MD3 responsive layout). `scrollable` sizes tabs to their labels
  (min 90dp), offsets the first tab 52dp from the leading edge, springs the
  selected tab to the center (Compose) and keeps a keyboard-focused tab in view;
  `scrollButtons` (`true` / `"auto"` = fine pointers only) adds chevrons that
  page the row.
- **Badges.** `badge={true}` (small dot), a count (`12`, `999+`) or your own
  `<Badge />`. On stacked and icon-only tabs it overlaps the icon by **6dp**;
  otherwise it follows the label by **4dp** (MD3 specs). Clear it once the tab
  has been seen (MD3).
- **M3 Expressive motion.** The selected indicator **travels** from wherever the
  previous one is (mid-flight included). `indicatorMotion="elastic"` (default)
  runs its two edges on separate Expressive springs — the leading edge on
  **default spatial** (0.8 / 380, 412ms) and the trailing edge on **slow
  spatial** (0.8 / 200, 567ms) — so it stretches toward its target and settles
  with a soft overshoot (MDC-Android's `elastic` mode, on Compose's springs). The
  edges are animated as registered `<length>` properties, so the 3dp corners
  never distort. `"slide"` moves both edges together (Compose `TabRow`),
  `"fade"` cross-fades (MDC). Colors fade **in** on default effects (212ms) and
  **out** on fast effects (137ms) (Compose `TabTransition`); scrolling uses the
  default-spatial spring. Reduced motion fades and jumps.
- **Panels.** `TabPanels` shows the selected panel with MD3's **shared axis X**
  enter (30dp + fade from the side of travel; `transition="fade"` / `"none"`),
  never on first paint. `keepMounted` keeps inactive panels in the DOM. With
  `swipeable` the content area is a scroll-snapping pager (MD3 "swipe within the
  content area"): the indicator follows the finger with the elastic
  interpolation and the tab is selected when the swipe settles; selecting a tab
  springs the pager to its panel.
- **Route tabs.** `<Tab value="/billing" asChild><Link href="/billing">Billing</Link></Tab>`
  renders the tab as your link; drive `value` from the current route.

**`Tabs` props**

| Prop             | Values                                                                              |
| ---------------- | ----------------------------------------------------------------------------------- |
| `value`          | controlled selected tab value                                                       |
| `defaultValue`   | uncontrolled initial value (else the first enabled tab is selected after mount)     |
| `onValueChange`  | `(value, { reason: "pointer" \| "keyboard" \| "swipe" \| "programmatic" }) => void` |
| `activationMode` | `manual` _(default, MD3: arrows focus, Space / Enter select)_ · `automatic` (APG)   |

**`TabList` props** (plus every `<div>` prop — name it with `aria-label` / `aria-labelledby`)

| Prop              | Values                                                                   |
| ----------------- | ------------------------------------------------------------------------ |
| `variant`         | `primary` _(default)_ · `secondary`                                      |
| `layout`          | `fixed` _(default)_ · `scrollable`                                       |
| `alignment`       | `fill` _(default)_ · `center` · `start` (fixed tabs)                     |
| `iconPosition`    | `top` _(default, stacked 64dp)_ · `start` (inline 48dp)                  |
| `indicatorMotion` | `elastic` _(default)_ · `slide` · `fade`                                 |
| `divider`         | `true` _(default)_ · `false`                                             |
| `scrollButtons`   | `false` _(default)_ · `true` · `"auto"` (scrollable; fine pointers only) |
| `loop`            | `true` _(default)_ — arrow keys wrap                                     |
| `classNames`      | `{ scroller, scrollButton }`                                             |

**`Tab` props** (plus every `<button>` prop)

| Prop           | Values                                                             |
| -------------- | ------------------------------------------------------------------ |
| `value`        | required; matches `Tabs.value` and a `TabPanel`                    |
| `children`     | the label                                                          |
| `icon`         | 24dp icon; `selectedIcon` swaps in while selected                  |
| `iconPosition` | per-tab override of the list's                                     |
| `badge`        | `true` · number · string · `<Badge />` · `null`                    |
| `disabled`     | skipped by the arrow keys, can't be selected                       |
| `asChild`      | render as the single child (a link); its children become the label |
| `classNames`   | `{ content, icon, label, indicator, badge }`                       |

**`TabPanels` / `TabPanel` props**: `TabPanels` takes `swipeable` and
`transition` (`slide` _(default)_ · `fade` · `none`); `TabPanel` takes `value`
(required) and `keepMounted`.

### Snackbar (`@chatool/ui/snackbar`)

MD3 snackbars "show short updates about app processes at the bottom of the
screen", built from the live MD3 spec / guidelines / accessibility pages, Compose
`Snackbar.kt` + `SnackbarHost.kt` + `SnackbarTokens` (v0_103), MDC-Android
(`BaseTransientBottomBar`, `SnackbarManager`, `SwipeDismissBehavior`) and
MDC-web. Three layers on one subpath:

- **`snackbar(…)`**: the imperative API, callable from any **client** code (event
  handlers, mutation callbacks, stores, non-React code). Returns a handle whose
  `result` promise settles with why it closed (`"action"` = Compose's
  `ActionPerformed`), plus `update()` / `dismiss()`. `snackbar.promise(p, {
loading, success, error })` updates one snackbar in place;
  `snackbar.update(id, …)`, `snackbar.dismiss(id?)`, `snackbar.clear()`.
- **`SnackbarHost`**: Compose's `SnackbarHost`. Render one near the root; it shows
  its queue **one at a time** (MD3: "Only one snackbar may be displayed at a
  time"), times, animates, announces and positions them.
  `createSnackbarQueue()` + `<SnackbarHost queue>` give independent scoped hosts;
  `useSnackbar()` returns the nearest wrapping host's queue (else the global one).
- **`Snackbar`**: the surface alone (Compose's `Snackbar(…)`), for a host's
  `renderSnackbar` or your own layout, with `SnackbarAction` (the text button) and
  `SnackbarDismissAction` (the ✕ with its "Dismiss" tooltip).

The spec, as implemented:

- **Container.** `inverse-surface`, `corner-extra-small` (4dp), elevation 3;
  **48dp** for one line, **68dp** for two (14dp text padding above and below
  `body-medium` 20dp lines), max **600dp**. Supporting text `inverse-on-surface`;
  16dp before the text, 8dp after it (`TextEndExtraSpacing`), 8dp at the end
  (with the action's own 12dp, the spec's 16dp).
- **Action.** One `inverse-primary` text button (40dp, 12dp padding,
  `label-large`); never filled / elevated (MD3). **Close affordance**: a 48dp
  target with a 24dp ✕ in `inverse-on-surface`, flush at the end.
- **Action on a new line.** `actionOnNewLine` `"auto"` _(default)_ follows
  MDC-Android: on a compact window, a **wrapping** message next to an action wider
  than **128dp** moves the action under the text (aligned end, 4dp from the
  bottom). `true` / `false` force it.
- **Width.** Under 600dp (the host is a size container) snackbars span the width
  minus a 12dp margin (Compose's padding). From 600dp they fit their content
  between 20rem (MDC `sw600dp` 320dp) and 600dp, placed `align` start / center
  _(default)_ / end (MD3: "left-aligned or center-aligned … consistently").
- **Timing.** Without an action: `duration` `"short"` 4s _(default)_ · `"long"`
  10s · `"auto"` (reading time, clamped to MD3's 4–10s) · ms · `"indefinite"`.
  **With an action: `"indefinite"`** (MD3: "Snackbars with actions should remain
  on the screen until the user takes an action … or dismisses it"); an indefinite
  snackbar shows the ✕ by default (Compose's advice). The clock pauses while the
  snackbar is hovered, focused or being swiped, and while the window is blurred or
  hidden (WCAG 2.2.1).
- **Queue.** New snackbars wait (`strategy="queue"`, Compose) or replace the
  current one at once (`"replace"` / per call `replace: true`, MDC; MD3: "a
  snackbar with updated information can immediately replace an outdated
  snackbar"). Showing an existing `id` updates it in place (timer restarts).
- **Motion (M3 Expressive).** Compose's `FadeInFadeOutWithScale`: scale **0.8 → 1**
  on the **fast spatial** spring (0.6 / 800, ~9.5% overshoot) with a **fast
  effects** fade (1 / 3800); leaving reverses both. A replacement **crossfades**
  over the outgoing one in the same spot. Reduced motion: fade only. Other
  components never move with it (MD3).
- **Swipe to dismiss** (MDC `SwipeDismissBehavior`): `swipeDirection` `"end"`
  _(default, start → end, mirrored in RTL)_ · `"start"` · `"up"` · `"down"` · an
  array · `false`. Past **50%** of the width or a flick throws it off; it fades
  from **10%** to **60%** of the width; otherwise it springs back.
- **Placement.** `side` `bottom` _(default)_ · `top`; `fullWidth` (MDC FullWidth:
  edge to edge, square); `offset`; `anchor` (ref / element / selector) keeps it
  **above a FAB, bottom bar or docked toolbar** (MDC `setAnchorView`; MD3:
  "Snackbars should appear above FABs"), tracked as it moves; `contained` pins it
  inside the nearest positioned ancestor; safe-area insets are respected. The
  host renders in the **top layer** (`popover="manual"`) and moves itself into an
  open modal `<dialog>` so snackbars stay usable above it (`container` to choose).

**`snackbar()` / `SnackbarOptions`**

| Option                                                             | Values                                                                                          |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `message`                                                          | the supporting text (string or node); or call `snackbar("text", opts)`                          |
| `action`                                                           | the action label (or any node); `onAction(event)` runs first                                    |
| `withDismissAction`                                                | show the ✕ (default: only when indefinite)                                                      |
| `duration`                                                         | `short` · `long` · `auto` · `indefinite` · ms                                                   |
| `id`                                                               | same id = update in place                                                                       |
| `replace`                                                          | show now, replacing the current one                                                             |
| `politeness`                                                       | `polite` _(default, MD3)_ · `assertive`                                                         |
| `announcement`                                                     | what screen readers hear (default: message + action text)                                       |
| `onClose(reason)`                                                  | `action` · `dismiss` · `timeout` · `swipe` · `escape` · `replaced` · `programmatic` · `cleared` |
| `render(data)`                                                     | render this one yourself (`data.performAction()`, `data.dismiss()`)                             |
| `actionOnNewLine`, `maxLines`, `dismissLabel`, `className`, `data` | per-snackbar overrides / payload                                                                |

`onAction` may call `event.preventDefault()` to keep the snackbar open.

**`SnackbarHost` props** (plus every `<section>` prop)

| Prop                                            | Values                                                                |
| ----------------------------------------------- | --------------------------------------------------------------------- |
| `queue`                                         | default: the global queue `snackbar()` uses                           |
| `strategy`                                      | `queue` _(default)_ · `replace`                                       |
| `duration`                                      | default for snackbars without an action (`short`)                     |
| `side` / `align`                                | `bottom` · `top` / `start` · `center` _(default)_ · `end`             |
| `fullWidth` / `contained`                       | edge-to-edge square / inside the positioned parent                    |
| `offset` / `anchor`                             | extra edge distance (px or CSS length) / element to sit above         |
| `container`                                     | portal target (default in place; auto-moves into a modal `<dialog>`)  |
| `label` / `hotkey`                              | landmark name (`Notifications`) / `["altKey", "KeyG"]` · `false`      |
| `swipeDirection`                                | `end` _(default)_ · `start` · `up` · `down` · array · `false`         |
| `pauseOnHover` / `pauseOnFocusLoss`             | `true` _(default)_                                                    |
| `actionOnNewLine` / `maxLines` / `dismissLabel` | defaults for every snackbar                                           |
| `renderSnackbar(data)` / `snackbarClassName`    | custom surface / classes for every surface                            |
| `children`                                      | optional: wraps them so `useSnackbar()` resolves to this host's queue |

**`Snackbar` props** (plus every `<div>` prop): `children` (text), `action`
(label or node) + `onAction`, `withDismissAction` + `onDismiss`, `dismissLabel`,
`actionOnNewLine` (`"auto"` · `true` · `false`), `maxLines` (line clamp with an
ellipsis). `SnackbarAction` is `Button` (text, `s`) with the snackbar colors;
`SnackbarDismissAction` takes `label`, `tooltip` and icon-button props.

### Image List (`@chatool/ui/image-list`)

Use an Image List when the images are how people identify and compare items.
Google's [Image List guidance](https://m2.material.io/guidelines/components/grid-lists.html)
defines four layouts. Chatool styles them with
[Material 3 Expressive](https://design.google/library/expressive-material-design-google-research)
shape, tonal color, typography, and interaction states. The Expressive
treatment is Chatool's adaptation of the Material 2 layouts.

| Layout     | Use it for                                            | Geometry                                                                                 |
| ---------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `standard` | Items of equal importance, such as product thumbnails | Uniform tiles, square by default, in row-major order                                     |
| `quilted`  | Editorial galleries with a few featured images        | Explicit row and column spans on square tracks. Captions overlay by default              |
| `woven`    | Browsing peer items with a more rhythmic layout       | Alternates square and 5:7 crops, centering the tiles within their row                    |
| `masonry`  | Images whose original framing matters                 | Native image proportions in balanced CSS columns, read from top to bottom in each column |

**`ImageList`** accepts native `ul` props, including `ref` and `aria-labelledby`.

| Prop                 | Default and behavior                                                                                                  |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `variant`            | `standard`, `quilted`, `woven`, or `masonry`                                                                          |
| `columns`            | One integer for a fixed count, or a partial object with `base`, `compact`, `medium`, and `expanded`                   |
| `gap`                | `8px`. Pass a number in pixels or a nonnegative CSS length                                                            |
| `aspectRatio`        | `1 / 1` for standard and the square slot in woven, and intrinsic for masonry. Pass a ratio to frame an entire gallery |
| `shape`              | `large` (16dp). Also `square`, `small`, `medium`, and `extra-large`                                                   |
| `captionPlacement`   | `below` by default and `overlay` for quilted. Overlay uses protected white text over the Material scrim               |
| `containerClassName` | Sizes, spaces, or positions the outer query container. `className` styles the inner list                              |

Column defaults are 1 under 18rem, 2 from 18rem, 3 from 32rem, and 4 from
48rem, measured against the gallery's available width. Counts are constrained
to 1–12. In quilted layouts, a column span is capped at the available count
and both spans become 1 in a single column. Place wide tiles where they will
fit in the expected column counts. Sparse grid placement preserves reading
order even when it leaves an open cell. For predictable sequential navigation,
choose standard, quilted, or woven. A masonry gallery moves top to bottom
through each lane, which works best for independent images.

**`ImageListItem`** accepts native `li` props. Pass an `img`, `picture`, or
framework image as its children.

| Prop                                  | Behavior                                                                                             |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `caption` / `actions`                 | Optional text and independent controls. Use short captions over images and put longer captions below |
| `captionPlacement`                    | Overrides the gallery default for one item                                                           |
| `columnSpan` / `rowSpan`              | Track counts for a quilted tile, each defaulting to 1 and capped at 12                               |
| `aspectRatio`                         | Per-item frame ratio in standard, woven, or masonry                                                  |
| `mediaAsChild`                        | Applies the frame to one child, such as a router link or a native button                             |
| `mediaClassName` / `captionClassName` | Style the frame and caption bar independently                                                        |

```tsx
import ImageList, { ImageListItem } from "@chatool/ui/image-list";

<ImageList
  aria-label="Travel photographs"
  variant="quilted"
  columns={{ compact: 2, medium: 4 }}
  shape="extra-large"
>
  <ImageListItem
    mediaAsChild
    columnSpan={2}
    rowSpan={2}
    caption="Sandstone at dawn"
  >
    <a href="/travel/sandstone" aria-label="Explore Sandstone at dawn">
      <img
        src="/photos/sandstone-960.webp"
        srcSet="/photos/sandstone-480.webp 480w, /photos/sandstone-960.webp 960w"
        sizes="(min-width: 48rem) 50vw, 100vw"
        width={960}
        height={960}
        alt=""
        decoding="async"
      />
    </a>
  </ImageListItem>
  <ImageListItem caption="Cedar trail">
    <img
      src="/photos/cedar-trail.webp"
      width={640}
      height={800}
      alt="A narrow path through fog and moss-covered cedar roots"
      loading="lazy"
      decoding="async"
    />
  </ImageListItem>
</ImageList>;
```

#### Customization

Set these CSS variables on the gallery or a surrounding theme. Use
`mediaClassName` and `captionClassName` to style an individual tile.

- Set geometry with `--md-comp-image-list-gap`, `--md-comp-image-list-shape`,
  `--md-comp-image-list-aspect-ratio`, `--md-comp-image-list-woven-aspect-ratio`,
  and `--md-comp-image-list-quilt-row-size`.
- Set the media surface and fitting with `--md-comp-image-list-media-color` and
  `--md-comp-image-list-object-fit`. Use `object-position` on the image to
  keep its subject in frame.
- Set caption colors with `--md-comp-image-list-caption-container-color`,
  `--md-comp-image-list-caption-color`, `--md-comp-image-list-overlay-color`,
  and `--md-comp-image-list-on-overlay-color`. Check contrast across bright and
  dark photos when overriding the overlay colors.
- Set the focus outline with `--md-comp-image-list-focus-color` and
  `--md-comp-image-list-focus-width`.

#### Accessibility and rendering

- Supply a concise alternative for informative images. For a linked
  thumbnail, give the link a name that describes the destination. Use
  `alt=""` when the linked image is redundant or decorative. Give every
  icon-only action its own name. See the
  [W3C image alternatives decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/).
- Tab follows the native controls in source order. Place secondary controls
  in `actions` so they remain siblings of the media link or button. The
  gallery clips the image and retains a visible focus outline around the
  control. Motion-sensitive users get immediate states and forced-color
  users get system-colored captions and focus outlines.
- Both components are Server Components. Layout, hover, and focus work
  before hydration. Inside a client tree, the app can supply an image
  button, checkbox, or other control with app-owned state.
- Supply intrinsic dimensions and appropriate `srcSet`/`sizes` or use your
  framework's image component. Reserve lazy loading for offscreen media and
  let the app prioritize its LCP image. In masonry, use an intrinsically
  sized image or set a per-item ratio for positioned media such as Next.js
  `Image` with `fill`. See [responsive image guidance](https://web.dev/learn/design/responsive-images).

### Tree View (`@chatool/ui/tree-view`)

Use Tree View for file explorers, nested catalogs, and other interfaces where
people repeatedly explore and act on a hierarchy. Google's Material 3 catalog
has no standalone Tree View. This component adapts the 2px segmented gaps,
shape changes, and tonal selection of the Expressive List. It uses tonal
contrast for hierarchy and a fast spatial spring for the disclosure indicator.
[Material 3 Expressive List](https://m3.material.io/components/lists/overview),
[Material motion](https://m3.material.io/styles/motion).

```tsx
import TreeView, { type TreeViewItem } from "@chatool/ui/tree-view";

const items: readonly TreeViewItem[] = [
  {
    id: "projects",
    label: "Projects",
    selectable: false,
    children: [
      { id: "brief", label: "Design brief", supportingText: "Updated today" },
      { id: "notes", label: "Research notes" },
    ],
  },
  { id: "archive", label: "Archive", disabled: true },
];

<TreeView
  aria-label="Workspace files"
  items={items}
  defaultExpandedIds={["projects"]}
  defaultSelectedIds={["brief"]}
  selectionMode="single"
/>;
```

| Prop                                      | Behavior                                                                                                                                                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`                                   | Nested `TreeViewItem` data. Use stable IDs unique across the tree and replace arrays and items when updating them. Items support decorative `icon` and `trailing` slots, `supportingText`, and `current` for the current destination. |
| `variant`, `density`                      | `segmented` (default) or `standard`. Choose `comfortable` (default) or `compact`. Rows in both densities retain 48px targets when a coarse pointer is present.                                                                        |
| `selectionMode`                           | `none` (default), `single`, or `multiple`. Selection applies to individual items. Use `selectable: false` to exclude organizational folders.                                                                                          |
| `expandedIds` / `defaultExpandedIds`      | Control expansion or set its initial state. `onExpandedChange` receives the next branch IDs.                                                                                                                                          |
| `selectedIds` / `defaultSelectedIds`      | Control selection or set its initial state. `onSelectionChange` receives the next IDs. Selection persists when a branch is collapsed.                                                                                                 |
| `onItemAction`                            | Row click and Enter call this for enabled items. A selectable row also updates selection. A branch with neither selection nor an action handler toggles when activated. The chevron is a separate pointer target for expansion.       |
| `renderLabel`, `classNames`, `showGuides` | Render a custom visible label with access to the item's level, selection, expansion, and disabled state. Target parts with `classNames` or their `data-slot` attributes. Set `showGuides={false}` to hide guide lines.                |
| `getLoadingMessage`, `emptyState`         | Localize the live announcement for a loading branch. Render an explanation or action beside an empty tree.                                                                                                                            |
| Native `ul` props                         | Pass an accessible name, `ref`, `dir`, `lang`, and standard event props. Call `preventDefault()` in a custom `onKeyDown` to override a built-in shortcut.                                                                             |

#### Accessibility and rendering

- Name the tree with `aria-labelledby` or `aria-label`. The item's `label`
  provides its accessible name and typeahead text. Supporting text provides its
  description. Keep row slots presentational and put independent controls in
  a toolbar or details pane.
- Tab enters at the first visible selected item or the first row, then returns
  to the most recently focused visible row. Up and Down move through visible
  items without changing selection. Right opens a branch or moves to its first
  child. Left closes a branch or moves to its parent. These keys mirror in RTL.
  Home and End jump to the first or last row. Type a label prefix to move focus,
  repeat a letter to cycle through matches, or press `*` to open sibling branches.
- Space selects a row or toggles a branch without selection. In multiple mode,
  Shift with Up, Down, Space, or click selects a visible range. Ctrl/Cmd+A adds
  all selectable visible rows. Disabled items can receive focus so users can
  discover them. Actions on them and their descendants are disabled.
  [WAI-ARIA Tree View pattern](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/).
- Use `hasChildren: true` before a branch's children are available. Start the
  request from `onExpandedChange`, set `loading` on that branch, and replace its
  `children` when the data arrives. Clear `hasChildren` if an empty result should
  become a leaf. The application owns fetching, caching, and recovery.
- The client component renders its initial visible tree during server rendering.
  Pass event handlers and render callbacks from a client component. Collapsed
  descendants leave the DOM. If an update hides the row with keyboard focus,
  focus moves to the closest visible ancestor or a visible row.

#### Customization

Apply the suffixes below to `--md-comp-tree-view-` on the root or a containing
element. Colors follow the active Material light or dark scheme.

| Part     | Token suffixes                                                                                                                                                                                                                |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Geometry | `indent`, `max-indent`, `disclosure-target-size`, `row-height`, `supporting-row-height`, `segmented-gap`                                                                                                                      |
| Shapes   | `inner-shape`, `outer-shape`, `hover-shape`, `active-shape`                                                                                                                                                                   |
| Color    | `container-color`, `label-color`, `supporting-text-color`, `selected-container-color`, `selected-label-color`, `disclosure-color`, `expanded-disclosure-color`, `focus-color`, `guide-color`, `disabled-opacity` (percentage) |
| Motion   | `spatial-duration`, `spatial-easing`, `effects-duration`, `effects-easing`                                                                                                                                                    |

### Accordion (`@chatool/ui/accordion`)

Use an accordion to reveal related, independently headed sections in place.
The default **segmented** style adapts Material 3 Expressive's grouped corners,
2dp gaps, and rounded disclosure indicator. The **standard** style uses flush
rows with subtle dividers. Both use the Material expanded-list surface and
indicator roles, 56dp single-line or 72dp two-line minimum trigger heights, and
the Expressive fast spatial spring for expansion, shape, and rotation. Panel
padding and support for arbitrary panel content are Chatool design choices.
[Material 3 Lists](https://m3.material.io/components/lists/overview)
· [Expanded-list tokens](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/ExpandedListTokens.kt)
· [Material motion](https://m3.material.io/styles/motion/overview/how-it-works)

```tsx
import Accordion, { AccordionItem } from "@chatool/ui/accordion";

<Accordion defaultValue={["delivery"]} headingLevel={3}>
  <AccordionItem
    value="delivery"
    label="Delivery"
    supportingText="Times and shipping options"
  >
    Standard orders ship within two business days.
  </AccordionItem>
  <AccordionItem value="returns" label="Returns">
    Start a return within 30 days of delivery.
  </AccordionItem>
</Accordion>;
```

| Root prop               | Behavior                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`               | `"segmented"` (default) or `"standard"`.                                                                                                    |
| `type`                  | `"multiple"` (default) for independent panels, or `"single"` to show at most one panel at a time.                                           |
| `value`, `defaultValue` | Controlled or initial open items. Use a string array in multiple mode, or a string or `null` in single mode.                                |
| `onValueChange`         | Receives the next array in multiple mode, or a string or `null` in single mode.                                                             |
| `collapsible`           | In single mode, defaults to `true`. Set to `false` to lock the current panel open. Provide an initial value if one panel should start open. |
| `headingLevel`          | Default native heading level for the items, from 1 to 6. Defaults to 3.                                                                     |
| `asChild`               | Compose the root with a single child element, such as a labelled `section`.                                                                 |

| Item prop                     | Behavior                                                                                                                                           |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`, `label`              | Stable unique value within a group and visible trigger name.                                                                                       |
| `supportingText`, `leading`   | Optional text below the label and decorative leading content.                                                                                      |
| `trailingAction`, `indicator` | Independent control beside the heading and optional decorative replacement for the chevron.                                                        |
| `disabled`, `headingLevel`    | Disable the trigger or override the heading level for the item.                                                                                    |
| `region`                      | Add a named landmark for a substantial or nested panel.                                                                                            |
| `lazy`                        | Mount children on first expansion and preserve them on subsequent closes.                                                                          |
| `triggerProps`, `panelProps`  | Customize the native button and panel, including their IDs and classes. Calling `preventDefault()` from `triggerProps.onClick` cancels the toggle. |

#### Accessibility and rendering

- Each native heading contains one button. **Enter** and **Space** toggle its
  panel. **Tab** and **Shift+Tab** follow the document order through the expanded
  content. `aria-expanded` and `aria-controls` link each trigger to its panel.
  An open, non-collapsible trigger remains focusable and exposes `aria-disabled`.
  [WAI-ARIA Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/)
- Give the trigger a short, descriptive label. Keep interactive controls inside
  the panel or in `trailingAction`. Use `region` sparingly when many panels can
  open simultaneously. Focus returns to the trigger when its panel closes while
  focus is inside. The component supports RTL, reduced motion, and forced colors.
- Collapsed panels are inert. Their children stay mounted by default, preserving
  input values across toggles. Mounted form controls still participate in form
  submission and validation. For a form split across panels, open the panel
  containing a validation error before moving focus to the field.
- Use the default multiple mode when readers need to compare answers or revisit
  form sections. Use single mode when the task calls for viewing one section at a
  time. Keep information everyone needs visible on the page.
  [HTML grouping guidance](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-details-element)
  · [Nielsen Norman Group accordion usability research](https://www.nngroup.com/articles/accordions-on-desktop/)
- Accordion is a Client Component with server-rendered initial markup. Render
  it from an App Router Server Component with static props and server-rendered
  children. Supply controlled state and event handlers from a Client Component.

#### Customization

Set these suffixes on `--md-comp-accordion-*` on the root or an ancestor. The
root, item, trigger, and panel also accept `className`.

| Part      | Token suffixes                                                                                                             |
| --------- | -------------------------------------------------------------------------------------------------------------------------- |
| Container | `container-color`, `expanded-container-color`, `divider-color`, `container-shape`, `inner-shape`, `gap`                    |
| Trigger   | `label-color`, `supporting-color`, `state-layer-color`, `focus-color`, `inline-space`, `trigger-height`, `two-line-height` |
| Indicator | `indicator-color`, `expanded-indicator-color`, `indicator-icon-color`                                                      |
| Panel     | `panel-color`, `panel-inline-space`, `panel-top-space`, `panel-bottom-space`                                               |
| Motion    | `spatial-easing`, `spatial-duration`                                                                                       |

### List (`@chatool/ui/list`)

MD3 **Expressive lists** — "continuous, vertical indexes of text and images" —
built from the live m3.material.io specs / guidelines / accessibility pages,
Compose `ListItem.kt` + `ListItemDefaults.kt` (the `@material3expressive`
overloads, `segmentedShapes`), `ListTokens` v29 + `ReorderListTokens`, Compose's
`ListSamples.kt`, Material Web (`md-list`, `md-comp-list-expand`,
`md-comp-list-reorder`) and MDC-Android `listitem/` (`ListItemLayout`, the
`m3_list_item_*` state selectors). One subpath, composable parts:

- **`List`** — the container: `role="list"`, or the MD3 web **listbox**
  (`role="listbox"` of `option`s) when `selectionMode` is set.
- **`ListItem`** — one row, a **Server Component**. Its props pick the MD3 kind:
  non-interactive (default) · **single-action** (`href`, `onClick`, `type`, or
  `asChild` for a router link — the whole row is the target) · **multi-action**
  (plus raised secondary actions in `trailing`, e.g. an `IconButton`) ·
  **selection control** (`control={<Checkbox />}` / `<Radio />` / `<Switch />` —
  the row is the control's native `<label>`) · **option** (`value` inside a
  listbox).
- **`ListItemExpandable`** — MD3 Expressive **expand & collapse** over native
  `<details>` (works with zero JS).
- Leading media: **`ListItemIcon`** (20dp), **`ListItemAvatar`** (40dp),
  **`ListItemImage`** (56dp), **`ListItemVideo`** (100×56 / 114×64dp);
  **`ListItemDragHandle`** for reordering; **`ListDivider`** (the `Divider` as an
  `<li>`).

The spec, as implemented:

- **Styles** (`variant`, MD3: "a visual choice, they don't affect a list's
  behavior"). `standard` _(default)_: flush rows, **transparent** at rest
  (MDC-Android), so a list drops onto any surface. `segmented`: **2dp** gaps
  between filled `surface-container` rows (Compose samples + spec art; the token
  default is `surface`), **16dp outer / 4dp inner** corners, computed from the
  rows' positions (`ListDivider`s don't break them).
- **Shape morph (M3 Expressive).** Rest 4dp (`corner-extra-small`) → hovered
  **12dp** (`corner-medium`) → focused / pressed / selected / dragged **16dp**
  (`corner-large`), picked in Compose's order (pressed › dragged › selected ›
  focused › hovered), on the **fast spatial** spring (0.6 / 800, 348ms); colors
  on **default effects** (1 / 1600, 212ms), the state layer on fast effects.
- **Layout.** 16dp leading / trailing space, **12dp** between slots, **10dp**
  top / bottom; min height **56 / 72 / 88dp** for one / two / three lines;
  three-line rows hang their leading / trailing content from the top (Compose's
  alignment breakpoint). Headline `body-large` `on-surface`; supporting text
  `body-medium`, overline and trailing text `label-small`, icons **20dp**, all
  `on-surface-variant`.
- **States.** Selected: `secondary-container` / `on-secondary-container` (every
  role). Dragged: `tertiary-container` / `on-tertiary-container` + a 16% layer at
  **elevation 4**, drawn in front. Disabled: content `on-surface` 38%, no state
  layer; selected + disabled keeps an 8% `on-surface` tint. State layer
  `on-surface` (hover 8%, focus 10%, pressed 10%) under the content; focus is a
  **3dp `secondary` ring drawn inward** (never spills into a 2dp gap).
- **Selection controls.** "The selected state applies to the entire list item":
  a checked control selects its row (`selected={false}` opts out, e.g. a settings
  switch). The control collapses its 48dp target to its visual size (the row is
  the target, as in Compose), its own state layer / ripple / focus ring defer to
  the row's, and pressing the row presses a switch handle.
- **Expand & collapse.** The row is a `<summary>` painted like any item, with
  Material Web's expressive indicator (a chevron in a `corner-full` container,
  `surface` → `surface-container`, turning over on the fast spatial spring); the
  open row takes the expanded container (`surface`); its children spring open
  (`::details-content` + `interpolate-size`; older browsers open instantly) and
  continue the segmented corners.
- **Reorder** (`reorderable` + `onReorder`). Drag a `ListItemDragHandle`: the row
  lifts into the dragged state and follows the pointer, its siblings slide aside,
  the vacated slot shows a `surface-container-low` **drop zone**, the page
  scrolls at the edges, and the drop FLIPs into place. Keyboard: Space / Enter
  pick up, ↑ / ↓ move, Space / Enter / Tab drop, Escape cancels; Alt + ↑ / ↓
  moves any focused row. Every step is announced (`reorderAnnouncements`
  localizes the messages).
- **Density** (`density` `0` · `-1` · `-2` · `-3`, 4dp per step) and **dividers**
  (`dividers` — MD3: only in uncontained lists).
- **Swipe-to-reveal** is intentionally absent: MD3 marks it "only available on
  Android Views".

**`List` props** (plus every `<ul>` prop)

| Prop                                | Values                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| `variant`                           | `standard` _(default)_ · `segmented`                                              |
| `selectionMode`                     | `none` _(default, `role="list"`)_ · `single` · `multiple` (`role="listbox"`)      |
| `value` / `defaultValue`            | single: `string \| null` · multiple: `string[]`                                   |
| `onValueChange`                     | single: `(value: string \| null) => void` · multiple: `(value: string[]) => void` |
| `required`                          | keep one selected; an empty required list blocks form submission                  |
| `selectionFollowsFocus`             | single: arrows move the selection too                                             |
| `name` / `form`                     | submit the selection (one hidden input per value)                                 |
| `navigation`                        | `roving` _(default, MD3: one Tab stop, arrow keys)_ · `tab` (native Tab order)    |
| `loop`                              | wrap at the ends (`true`, MD3)                                                    |
| `reorderable` / `onReorder`         | drag / keyboard reordering; `onReorder({ from, to, value, source })`              |
| `reorderAnnouncements`              | `{ grab, move, drop, cancel, instructions }` overrides                            |
| `density` / `dividers` / `disabled` | `0`–`-3` / 1dp dividers / disable everything                                      |
| `asChild`                           | render onto your own `<ol>` / list element                                        |

**`ListItem` props** (plus every `<li>` prop)

| Prop                                    | Values                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------- |
| `children` / `headline`                 | the label text (`body-large`)                                                         |
| `overline` / `supportingText`           | above / below the headline                                                            |
| `trailingSupportingText`                | meta text at the end (price, count, shortcut)                                         |
| `leading` / `trailing`                  | icon, avatar, image, video, badge, `IconButton` (secondary action), drag handle, …    |
| `href` / `onClick` / `type` / `asChild` | make the row a link / button / your link component                                    |
| `actionProps`                           | extra props for the action element (`aria-*`, `target`, `rel`, `ref`, …)              |
| `control` / `controlPosition`           | `<Checkbox />` · `<Radio />` · `<Switch />` / `start` _(default)_ · `end`             |
| `selected` / `disabled` / `dragged`     | MD3 states (`selected` sets `aria-current` on link / button rows)                     |
| `value` / `textValue`                   | listbox option identity / plain-text label for typeahead + announcements              |
| `lines` / `align`                       | `1` · `2` · `3` (derived) / `auto` · `center` · `top`                                 |
| `headlineLines` / `supportingTextLines` | clamp with an ellipsis (MD3: 1–3 lines of supporting text)                            |
| `classNames`                            | `content`, `leading`, `text`, `overline`, `headline`, `supportingText`, `trailing`, … |

`ListItemExpandable` takes the same content props plus `headline` (required),
`children` (the nested items), `open` / `defaultOpen` / `onOpenChange`,
`expandIcon` (`false` hides it) and `disabled`. `ListItemAvatar` / `ListItemImage`
/ `ListItemVideo` take `src` + `alt` (default `""`, decorative) or children
(`ListItemVideo` also `size` `small` · `large`); `ListItemIcon` is decorative by
default (`decorative={false}` exposes it); `ListItemDragHandle` takes `label`
(default `"Reorder"`) and `icon`; `ListDivider` takes `inset` (`middle` default,
Compose's 16dp / 16dp) · `none` · `start` · `end`, `weight` and `decorative`.

### Split Button (`@chatool/ui/split-button`)

Split Button pairs one clearly labeled primary command with a menu of related
alternatives. Use a short action label such as “Export PDF” so people know
what the leading button will do. The trailing chevron opens the alternatives.
Choose a menu button for workflows that begin by choosing from peer actions.
[Material Design guidance](https://m3.material.io/components/split-button/guidelines)

```tsx
"use client";

import DownloadOutlined from "@chatool/icons/DownloadOutlined";
import { MenuItem } from "@chatool/ui/menu";
import SplitButton from "@chatool/ui/split-button";

export function ExportButton({
  exportFile,
}: {
  exportFile: (format: "pdf" | "csv" | "json") => void;
}) {
  return (
    <SplitButton
      startIcon={<DownloadOutlined />}
      actionProps={{ onClick: () => exportFile("pdf") }}
      menuLabel="More export formats"
      menu={
        <>
          <MenuItem onSelect={() => exportFile("csv")}>Export CSV</MenuItem>
          <MenuItem onSelect={() => exportFile("json")}>Export JSON</MenuItem>
        </>
      }
    >
      Export PDF
    </SplitButton>
  );
}
```

| Prop                                  | Default              | Behavior                                                                                            |
| ------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------- |
| `variant`                             | `"filled"`           | `"elevated"`, `"filled"`, `"tonal"`, `"outlined"`                                                   |
| `size`                                | `"s"`                | `xs` / `s` / `m` / `l` / `xl`, with 32 / 40 / 56 / 96 / 136dp visual heights                        |
| `children`, `startIcon`               | —                    | Primary action label and optional decorative icon                                                   |
| `menuLabel`                           | required             | Localized, action-specific accessible name for the trigger and, by default, its menu                |
| `menu`                                | required             | Related actions composed with `MenuItem`, groups, dividers, radio or checkbox items, and submenus   |
| `actionProps`                         | —                    | Native button props and ref, including `type`, `formAction`, `onClick`, `disabled`, and `className` |
| `triggerProps`                        | —                    | Menu button props and ref, including `disabled`, `className`, and additional event handlers         |
| `menuProps`                           | —                    | Popup layout, variant, positioning, portal container, and focus callbacks                           |
| `open`, `defaultOpen`, `onOpenChange` | uncontrolled, closed | Control or observe menu visibility                                                                  |
| `disabled`                            | `false`              | Disables both buttons and closes an open menu                                                       |
| `loading`, `loadingIndicator`         | `false`, spinner     | Blocks only the primary action while preserving the action's accessible name and dimensions         |
| `dir`                                 | inherited            | Sets placement, shape, icon motion, and submenu direction for RTL or LTR                            |

Remaining HTML attributes and `ref` go to the group wrapper. The primary
button defaults to `type="button"`. Use `actionProps={{ type: "submit" }}` for
a form submission.

#### Customization

Set `--md-comp-split-button-*` CSS variables on the group or in your theme.
Paint overrides are `container-color`, `label-text-color`, `outline-color`,
`state-layer-color`, and `focus-color`. Geometry overrides are `gap`, `height`,
`inner-corner`, and `trailing-width`. `shape-duration`, `shape-easing`,
`chevron-duration`, and `chevron-easing` customize motion. If you override the
height below 48px, set `menuProps.sideOffset` to keep the 4px gap from the
painted edge. The popup is portalled, so use `menuProps.className` or global
Menu theme tokens to style it.

#### Accessibility and rendering

- Both native buttons expose separate keyboard stops and at least 48 × 48px
  hit targets at the default root font size. Give an icon-only action an
  `actionProps["aria-label"]`.
- Enter, Space, and Arrow Down open the menu at its first item. Arrow Up
  opens at its last item. The popup supports the Menu keyboard model,
  including arrow navigation, typeahead, and submenus. Escape returns focus to
  the trigger. Tab and Shift+Tab close the menu and continue from the trigger
  in the page's tab order.
- The trailing button exposes `aria-haspopup="menu"` and `aria-expanded`.
  While open, the trailing visual rounds off and the chevron turns 180°.
  Forced colors preserve segment boundaries and keyboard focus. Reduced
  motion applies shape and icon changes immediately and suppresses ripples.
- Split Button is a Client Component that can render from a Server Component.
  Place callback props in a Client Component, or pass a form Server Action via
  `actionProps.formAction`.
  [Material accessibility guidance](https://m3.material.io/components/split-button/accessibility)
  · [WAI-ARIA menu button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/)

### Menu (`@chatool/ui/menu`)

MD3 **Expressive vertical menus** — "a list of choices on a temporary surface" —
built from the live m3.material.io specs / guidelines / accessibility pages,
Compose `Menu.kt` + `MenuDefaults.kt` (the `@material3expressive`
`DropdownMenuPopup`, `DropdownMenuGroup`, `CheckableDropdownMenuItem`,
`SelectableDropdownMenuItem`), `SegmentedMenuTokens` / `StandardMenuTokens` /
`VibrantMenuTokens`, Compose's `MenuSamples.kt`, Material Web's
`md-comp-menus{,-standard,-vibrant}` tokens and pixel-sampled spec art, on top of
**Radix `DropdownMenu` / `ContextMenu`** (the WAI-ARIA APG menu button + menu).
One subpath, composable parts:

- **`Menu`** — the root (Radix `DropdownMenu`); **`ContextMenu`** — the same menu
  opened by a secondary click / long press at the pointer (Radix `ContextMenu`).
  Every part below works under both.
- **`MenuTrigger`** (`asChild` → your `Button` / `IconButton` / chip) and
  **`ContextMenuTrigger`** (the region).
- **`MenuContent`** — the popup surface; **`MenuSub`** + **`MenuSubTrigger`** +
  **`MenuSubContent`** — cascading submenus.
- **`MenuItem`** (action), **`MenuCheckboxItem`** (multi-select),
  **`MenuRadioGroup`** + **`MenuRadioItem`** (single-select).
- **`MenuGroup`** (optionally labelled; a separate surface in a grouped menu),
  **`MenuLabel`**, **`MenuDivider`**.

The spec, as implemented:

- **Surface.** `corner-large` (16dp), elevation 2, 2dp vertical padding; shrink-
  wraps its widest item (112–280dp items). **Color mappings** (`variant`):
  `standard` _(default)_ = `surface-container-low`; `vibrant` = `tertiary-
container` with `on-tertiary-container` content and `tertiary` icons on
  interaction — "more prominent, use sparingly".
- **Items.** 44dp high, label-large; inset **4dp on every side** (4dp from the
  container edge, 2dp above and below — a 48dp pitch, the touch target); 12dp
  side padding (16dp from the container); 20dp icons; icon ↔ text 8dp for touch,
  12dp for a fine pointer (Compose's precision-pointer sizing / the web token).
  Corners 4dp, with 12dp outer corners on the first / last item of each group
  (concentric with the 16dp container). Anatomy slots: `leadingIcon`, label,
  `supportingText` (body-small), `badge`, `trailingText` (a shortcut, label-
  large), `trailingIcon`; `inset` reserves the icon room.
- **Selected state** (checked checkbox / radio items, or `selected`): the
  tertiary container (vibrant: `tertiary` / `on-tertiary`) and 12dp corners,
  morphing on the Expressive fast-spatial spring (colors on fast effects), plus a
  check that **expands into** the leading slot when the item has no icon
  (Compose's `expandHorizontally + fadeIn`; a dash when indeterminate), or an
  icon swap (`selectedLeadingIcon`). MD3: "multi-select menus stay open until the
  person dismisses the menu" — checkbox items keep it open, radio items close it
  (`closeOnSelect` overrides either).
- **States.** State layer in `on-surface` (vibrant `on-tertiary-container`):
  hover 8%, focus 10% + a 3dp `secondary` focus ring drawn inward, pressed 10% +
  ripple, and **active** (a submenu trigger whose submenu is open) 8%. Disabled
  = 38% content; selected + disabled keeps its roles at 38%. MD3: **"disabled
  menu items can receive focus but aren't selectable"** — the default
  (`focusableWhenDisabled`); `false` gives Radix's skip behavior.
- **Layouts** (`layout`). `standard` _(default)_: one surface — separate items
  with `MenuDivider` (1dp `outline-variant`, 12dp side / 2dp vertical padding).
  `grouped`: each direct `MenuGroup` is its own surface **2dp** apart, with
  Compose's group shapes (16dp top / 8dp bottom for the first, 8dp for the
  middle, 8dp top / 16dp bottom for the last) — a group may take its own
  `variant`. MD3: limit gaps to one or two, never in scrolling menus.
- **Group labels** (`MenuGroup label` / `MenuRadioGroup label` / `MenuLabel`):
  32dp, label-large `on-surface-variant`, lined up with the item text.
- **Submenus** open beside their item ("without overlapping it"): 2dp past the
  parent's edge with the first item level with the trigger, flipping when there's
  no room. **Shape morph**: "as focus moves between submenus, the corners of the
  focused submenu become more rounded, while the unfocused submenu becomes less
  rounded" — the menu holding focus keeps 16dp, one the user has left relaxes to
  8dp (`corner-small`, Compose's inactive group shape).
- **Motion.** Opens by scaling from 0.8 out of the trigger (the transform origin
  Radix computes, like Compose's `calculateTransformOrigin`) on the fast-spatial
  spring while fading in on fast effects; closes on fast effects. `instant` on the
  root skips it ("desktop menus can open instantly"); reduced motion keeps only
  the fade.
- **Density** (`density` 0 … -3, MD3 web): each step takes 4dp off every item.
- **Placement.** Below the trigger, start-aligned, no gap (Compose); flips /
  shifts 8dp from the viewport edges; scrolls inside the remaining height with a
  persistent scrollbar. `matchTriggerWidth` makes it at least as wide as the
  trigger (select-style). Portalled into the trigger's open `<dialog>` /
  fullscreen element / shadow root, else `<body>`, and promoted into the
  browser's **top layer** (`popover="manual"`), so no `z-index` is needed.
- **Trigger.** MD3: "when a menu is opened, the corresponding button … should
  remain the same visually, with the addition of a pressed state" —
  `MenuTrigger` keeps the button family's state layer at 10% while open.

| `Menu` / `ContextMenu` prop             | Values                                                                        |
| --------------------------------------- | ----------------------------------------------------------------------------- |
| `open` / `defaultOpen` / `onOpenChange` | controlled / uncontrolled open state (`ContextMenu`: `onOpenChange` only)     |
| `modal`                                 | `true` _(default)_ — outside is inert and scroll-locked; `false` for toolbars |
| `dir`                                   | `ltr` · `rtl` (submenus open to the inline end)                               |
| `focusableWhenDisabled`                 | `true` _(default, MD3)_ · `false`                                             |
| `instant`                               | skip open / close motion (this menu and its submenus)                         |

| `MenuContent` / `MenuSubContent` prop           | Values                                                                         |
| ----------------------------------------------- | ------------------------------------------------------------------------------ |
| `variant`                                       | `standard` _(default)_ · `vibrant` (a submenu inherits its parent's)           |
| `layout`                                        | `standard` _(default)_ · `grouped`                                             |
| `density`                                       | `0` _(default)_ · `-1` · `-2` · `-3` (inherited by submenus)                   |
| `matchTriggerWidth`                             | at least as wide as the trigger (`MenuContent` only)                           |
| `side` / `align` / `sideOffset` / `alignOffset` | Radix placement (`MenuContent`: `bottom` / `start` / `0`; submenus `6` / `-4`) |
| `collisionPadding` / `loop` / `container`       | `8` / `true` (arrow keys wrap) / the portal root                               |

| Item prop (`MenuItem`, `MenuCheckboxItem`, `MenuRadioItem`, `MenuSubTrigger`)                      | Values                                                                                            |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `children`                                                                                         | the label (`asChild`: your element; its children are the label)                                   |
| `leadingIcon` / `selectedLeadingIcon`                                                              | 20dp icon / icon while selected (`false`: no indicator)                                           |
| `supportingText` / `trailingText` / `trailingIcon` / `badge` / `inset`                             | anatomy slots (`MenuSubTrigger`: `submenuIcon` instead of `trailingIcon`)                         |
| `disabled` / `onSelect` / `closeOnSelect` / `textValue`                                            | state / choice handler (`preventDefault()` keeps it open) / close after choosing / typeahead text |
| `selected` / `href` / `target` / `rel` (`MenuItem`)                                                | visual selected state / render a link                                                             |
| `checked` / `defaultChecked` / `onCheckedChange` (`MenuCheckboxItem`)                              | `true` · `false` · `"indeterminate"`                                                              |
| `value` (`MenuRadioItem`); `value` / `defaultValue` / `onValueChange` / `label` (`MenuRadioGroup`) | single-select                                                                                     |

### Dialog (`@chatool/ui/dialog`)

MD3 **dialogs** — "a modal window that appears in front of app content to
provide critical information or ask for a decision" — built from the live
m3.material.io overview / specs / guidelines / accessibility pages, Compose
`AlertDialog.kt` + `DialogTokens`, Material Web's `md-dialog` (layout, scroll
dividers, `form method="dialog"`, open / close choreography) and
`md-comp-dialog` / `md-comp-full-screen-dialog` tokens, MDC-Android's M3
**Expressive** alert-dialog layout, the WAI-ARIA APG dialog + alertdialog
patterns, and pixel-sampled spec art. It is a **native `<dialog>`** opened with
`showModal()`: the browser's **top layer** (no `z-index`, no portal), the page
made inert, Escape and the Android back gesture delivered as the native
`cancel` event. One subpath, composable parts:

- **`Dialog`** — the root (open state, no element); **`DialogTrigger`**
  (`asChild` → your `Button` / `IconButton` / `Fab`).
- **`DialogContent`** — the `<dialog>`: scrim + surface. Shorthand props
  (`icon`, `headline`, `supportingText`, `actions`, `closeButton`) build the
  common layout in one line.
- **`DialogIcon`** (hero icon), **`DialogHeadline`**, **`DialogBody`** (the
  scrolling region with MD3's dividers), **`DialogSupportingText`**,
  **`DialogActions`** + **`DialogAction`** (text `Button`s),
  **`DialogCloseButton`** (✕ `IconButton`), **`DialogClose`** (any element),
  **`DialogHeader`** (full-screen header), **`DialogForm`** (`<form
method="dialog">`).
- **`DialogHost`** + **`dialog.confirm()` / `dialog.alert()` / `dialog.show()`**
  — promise-based imperative dialogs; **`useDialog()`** — `open`, `layout`,
  `close()`, `hold()` inside a dialog.

The spec, as implemented:

- **Basic dialog.** Container `surface-container-high`, **28dp** corners
  (`corner-extra-large`), elevation 3, **280–560dp** wide (fit-content), never
  closer than 24dp to the window edges. **24dp** padding on every side; hero
  icon 24dp `secondary`, **16dp** to the headline; headline `headline-small`
  `on-surface`, **16dp** to the body; supporting text `body-medium`
  `on-surface-variant`; **24dp** body → actions. With an icon the headline
  centers; without one everything start-aligns.
- **Actions.** Text buttons (`label-large` in `primary`, 40dp, M3 Expressive),
  **8dp** apart, aligned to the trailing edge (labels land 40dp from the edge,
  as in the spec art). Write them in reading order — dismissive first, the
  confirming one last, "always closest to the edge" (mirrored in RTL). When they
  don't fit, they **stack with the confirming action on top** (`layout="auto"`,
  Compose's flipped `FlowRow`); `layout="stacked"` / `"row"` and `justify`
  (`end` · `start` · `center` · `between` · `stretch`) override. MD3: at most two
  actions; a single one only as an acknowledgement; disable a confirm until a
  choice is made — never a dismissive action.
- **Scrolling.** Only `DialogBody` scrolls ("the dialog title is pinned at the
  top, with buttons pinned at the bottom"), with `overscroll-behavior: contain`
  and the page scroll locked. MD3's **dividers** fade in at the body's top /
  bottom edge while content is scrolled away beneath them (`dividers="auto"`;
  `always` / `never`).
- **Full-screen dialog** (`variant="full-screen"`). The whole window in
  `surface`, 0dp corners, safe-area aware. `DialogHeader`: **56dp**, the ✕
  (24dp glyph 16dp from the edge — "the only navigation option"), a
  `title-large` one-line headline starting at 56dp, and the confirm (`Save`) at
  the end; it turns `surface-container` once the body scrolls. `DialogActions`
  becomes MD3's 56dp bottom action bar. MD3: "for compact breakpoints only".
- **Adaptive** (`variant="adaptive"`): full-screen below 600dp, basic from
  600dp, switching live (MD3: "a full-screen dialog can change into a basic
  dialog at larger breakpoints"). `useDialog().layout` lets parts adapt (e.g.
  the confirm moves from the header to `DialogActions`).
- **Position** (basic): `center` _(default)_, `top`, `bottom`, `start`, `end`
  and the four corners — MD3's custom positioning, kept **56dp** from the window
  edges on medium+ windows; logical, so RTL mirrors them.
- **Density.** `compact` = Compose's precision-pointer (desktop) sizing: 20dp
  padding, 16dp body → actions, a 20 / 26 headline.
- **Motion** — Material Web's dialog choreography on M3 **Expressive** springs:
  the dialog slides 50px into place while its container grows from 35% to full
  height on the **default spatial** spring (`spring(0.8, 380)`, 412ms); the
  container fades in over 50ms, headline + body fade in after 50ms (200ms),
  actions after 150ms (150ms); the scrim fades to 32% on **slow effects**
  (299ms). Bottom positions rise from below. Exits get out of the way in 150ms
  (`emphasized-accelerate`, no bounce). Full-screen slides up 56dp. `instant`
  skips it; reduced motion keeps only the fades.
- **Behavior.** Light dismiss: Escape / back and a press that starts **and**
  ends on the scrim (`dismissible`, or `closeOnEscape` / `closeOnScrimClick`;
  `false` for a "required action" dialog). Escape inside a tooltip / menu only
  closes that first. Every change goes through `onOpenChange(open, { reason,
returnValue, event, cancel })` — `cancel()` vetoes it (a "Discard changes?"
  guard works uncontrolled too); `onOpenChangeComplete` fires after the motion.
  Async actions **hold** the dialog (no light dismiss) until they settle.
  `keepMounted` keeps form state across closes; dialogs **stack** (a basic
  dialog over a full-screen one, MD3's discard confirmation).

| `Dialog` prop                           | Values                                                                      |
| --------------------------------------- | --------------------------------------------------------------------------- |
| `open` / `defaultOpen` / `onOpenChange` | controlled / uncontrolled; `(open, { reason, returnValue, event, cancel })` |
| `onOpenChangeComplete`                  | `(open)` after the enter / exit motion                                      |

| `DialogContent` prop                                                        | Values                                                                                                                                  |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`                                                                   | `basic` _(default)_ · `full-screen` · `adaptive`                                                                                        |
| `position`                                                                  | `center` _(default)_ · `top` · `bottom` · `start` · `end` · `top-start` · `top-end` · `bottom-start` · `bottom-end`                     |
| `density`                                                                   | `default` · `compact`                                                                                                                   |
| `role`                                                                      | `alertdialog` (basic default, per MD3) · `dialog` (full-screen default; pickers, forms)                                                 |
| `dismissible` / `closeOnEscape` / `closeOnScrimClick`                       | light dismiss (default `true`)                                                                                                          |
| `initialFocus`                                                              | `auto` _(default: `autoFocus` action › first interactive › surface)_ · `first` · `surface` · ref · `() => element`                      |
| `returnFocus`                                                               | `true` _(trigger, else previous focus)_ · `false` · ref · `() => element`                                                               |
| `trapFocus` / `instant` / `keepMounted` / `describe` / `container`          | Tab cycles (default `true`) / no motion / stay mounted closed / `aria-describedby` the supporting text (default `true`) / portal target |
| `onEscapeKeyDown` / `onScrimClick` / `onOpenAutoFocus` / `onCloseAutoFocus` | `preventDefault()` to veto                                                                                                              |
| `icon` / `headline` / `supportingText` / `actions` / `closeButton`          | shorthand parts (`closeButton`: `true` or its label)                                                                                    |
| `dialogRef` / `layerClassName` / `scrimClassName` / `containerClassName`    | the native `<dialog>` / its classes / scrim / inner column; `className` + `ref` + rest go to the surface                                |

| Part prop                                             | Values                                                                                                        |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `DialogAction` `value` / `closeOnClick` / `autoFocus` | return value / close after click (default `true`; async `onClick` holds) / initial focus; every `Button` prop |
| `DialogActions` `layout` / `justify`                  | `auto` · `row` · `stacked` / `end` · `start` · `center` · `between` · `stretch`                               |
| `DialogBody` `dividers` / `wrapperClassName`          | `auto` · `always` · `never`                                                                                   |
| `DialogCloseButton` `label` / `tooltip`               | accessible name (`"Close"`) / plain tooltip; every `IconButton` prop                                          |
| `DialogClose` `value` / `asChild`                     | return value / merge onto your element                                                                        |
| `DialogHeadline` / `DialogSupportingText` `asChild`   | choose the element (heading level, rich content)                                                              |
| `DialogForm` `layoutBox`                              | keep the form's box (default `display: contents`)                                                             |
| `DialogHost` `store` / `labels`                       | scoped store / localized `confirm` · `dismiss` · `acknowledge` · `close` labels                               |

### App Bar (`@chatool/ui/app-bar`)

Material 3 Expressive App Bars show where people are and give them access to
navigation and one or two essential actions. Use the small variant when the
title should share a row with the controls. A flexible variant gives a page
headline its own row and room to wrap. Use the search variant when discovery
is the primary entry point. [Material Design App Bars](https://m3.material.io/components/app-bars/)

| Variant           | Minimum height                       | Headline                | Subtitle     |
| ----------------- | ------------------------------------ | ----------------------- | ------------ |
| `small`           | 64 px                                | Title Large             | Label Medium |
| `medium-flexible` | 112 px, or 136 px with a subtitle    | Headline Medium         | Label Large  |
| `large-flexible`  | 120 px, or 152 px with a subtitle    | Display Small           | Title Medium |
| `search`          | 64 px, including a 56 px search pill | Body Large search label |              |

Heights use rem units so the component can grow with the user's font settings.
The surface changes to Surface Container when content scrolls underneath a
sticky bar. The search pill moves from Surface Container High to Surface
Container Highest. [Compose App Bar tokens](https://github.com/androidx/androidx/tree/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens)

```tsx
import AppBar, { AppBarIconButton } from "@chatool/ui/app-bar";
import ArrowBackOutlined from "@chatool/icons/ArrowBackOutlined";

<AppBar
  variant="large-flexible"
  headline="Field notes"
  subtitle="Pacific Northwest"
  scrollBehavior="exit-until-collapsed"
  navigation={
    <AppBarIconButton asChild aria-label="Back to library">
      <a href="/library">
        <ArrowBackOutlined className="rtl:-scale-x-100" />
      </a>
    </AppBarIconButton>
  }
/>;
```

| App Bar prop            | Use                                                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `variant`               | `small` (default), `medium-flexible`, `large-flexible`, or `search`                                                                 |
| `headline`, `subtitle`  | Plain text for title variants. A single heading stays accessible through the compact transition.                                    |
| `headlineAs`            | `h1` (default) through `h6`, or `span`. Select the level from the page outline.                                                     |
| `align`, `wrap`         | Start or center the headline. Flexible headlines wrap by default. Compact titles ellipsize.                                         |
| `navigation`, `actions` | Slots for links, labelled icon buttons, avatars, or a menu trigger. Keep secondary actions in an overflow menu when space is tight. |
| `search`                | Required for the search variant. Pass an `AppBarSearch` trigger or your own search UI.                                              |
| `supportingContent`     | Optional row below the primary content. In a native header, `children` also supplies this row.                                      |
| `scrollBehavior`        | `none` (default), `pinned`, `enter-always`, or `exit-until-collapsed`                                                               |
| `scrollContainer`       | ID of the enclosing scrollable element. Omitting it uses document scroll.                                                           |
| `scrolled`, `safeArea`  | Override the tonal state or opt into the browser's top and horizontal safe-area insets.                                             |
| `classNames`            | Slot overrides for `frame`, `row`, `navigation`, `actions`, `headline`, `subtitle`, `expanded`, `search`, and `supporting`.         |
| `asChild`               | Compose onto a single host element such as `<div />`. Use `supportingContent` for the optional row.                                 |

`AppBarIconButton` uses the same variants and toggle props as `IconButton`.
It renders a 24 px icon in a 40 px visual button with a 48 px pointer target.
Give icon-only controls an accessible name and choose a link for navigation.

`AppBarSearch` is a button with a required `label`, optional decorative
`leadingIcon` and `trailingIcon`, and `align="start" | "center"`. Use
`asChild` with an anchor to link to a search page. For in-place search, use
it inside `<DialogTrigger asChild>` and give the expanded search view its own
labelled input. The app supplies the query, results, and search view layout.
Use the App Bar's outer action slot for an independent action.
[Compose App Bar with Search](https://developer.android.com/reference/kotlin/androidx/compose/material3/AppBarWithSearch.composable)

#### Scrolling and accessibility

Place a sticky App Bar first in the scroll container with its content below.
Use `pinned` for a constant-height bar. `exit-until-collapsed` condenses a
flexible bar into a small title row and expands it as the scroll position
approaches the start. `enter-always` reveals a small or search bar, or
re-expands a flexible bar, as soon as the user scrolls back. The visual
transition preserves the content's scroll position. Keyboard focus reveals
a hidden compact bar, and reduced-motion preferences keep the bar pinned.
Set scroll padding on the enclosing scroller when a sticky bar could cover
anchor targets or focused content.

The native `header` supplies a banner landmark at page level and ordinary
header semantics inside a section. Controls keep their native tab order and
keyboard behavior. The compact duplicate title is hidden from assistive
technology. All parts are Server Components, with client islands for the
button ripple and the optional scroll observer.
[WAI-ARIA Landmark Regions](https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/)

#### Customization

Override any of these CSS variables on the root or an ancestor.

- Surface and text roles use `--md-comp-app-bar-container-color`,
  `--md-comp-app-bar-scrolled-container-color`,
  `--md-comp-app-bar-headline-color`, `--md-comp-app-bar-subtitle-color`,
  `--md-comp-app-bar-navigation-color`, and `--md-comp-app-bar-action-color`.
- Search uses `--md-comp-app-bar-search-container-color`,
  `--md-comp-app-bar-scrolled-search-container-color`,
  `--md-comp-app-bar-search-label-color`, `--md-comp-app-bar-search-height`,
  and `--md-comp-app-bar-search-max-width`.
- Layout uses `--md-comp-app-bar-row-height`,
  `--md-comp-app-bar-expanded-row-height`, `--md-comp-app-bar-edge-padding`,
  `--md-comp-app-bar-title-inset`, `--md-comp-app-bar-title-bottom-padding`,
  and `--md-comp-app-bar-sticky-offset`. Use `classNames.frame` for direct
  surface styling and `className` for the outer layout and stacking order.

### Navigation bar & rail (`@chatool/ui/navigation-bar`, `@chatool/ui/navigation-rail`)

MD3 **Expressive** navigation — the **flexible navigation bar** (Compose
`ShortNavigationBar`) for compact / medium windows and the **collapsed /
expanded / modal navigation rail** (Compose `WideNavigationRail` /
`ModalWideNavigationRail`) for medium and larger ones (MD3: never both at once).
Built from the live m3.material.io guidelines / specs (and their measured spec
art) / accessibility pages, Compose `NavigationItem.kt` + `NavigationBar*` /
`NavigationRail*` tokens, Material Web `md-comp-nav-bar*` / `md-comp-nav-rail*`
tokens and MDC-Android's Expressive styles. Both render **one shared navigation
item** whose layout comes from inherited CSS locals, so the same server-rendered
markup is a bar's vertical or horizontal item or a rail's collapsed or expanded
item, and **morphs** between them.

| element                   | bar · vertical           | bar · horizontal          | rail · collapsed         | rail · expanded          |
| ------------------------- | ------------------------ | ------------------------- | ------------------------ | ------------------------ |
| container                 | 64dp tall                | 64dp tall                 | 96dp wide                | 220–360dp (fits items)   |
| item                      | 6 / 6dp pad              | 12 / 12dp pad             | 64dp, 4dp apart          | 56dp, no gap             |
| active indicator          | 56 × 32dp                | hug × 40dp                | 56 × 32dp                | hug × 56dp, from 20dp    |
| icon ↔ label / label type | 4dp below / label-medium | 4dp beside / label-medium | 4dp below / label-medium | 8dp beside / label-large |

- **Item** (`NavigationBarItem` / `NavigationRailItem`, Server Components):
  `icon` (outlined) + `selectedIcon` (filled — Material Symbols font icons also
  animate `FILL`), `label` (required), `selected` (→ `aria-current`, the
  indicator grows from the center on the default spatial spring), `badge`
  (`true` dot · number / string count · full `Badge` props — on the icon, and
  beside the label in an expanded rail), `disabled`, `href` (link) / no `href`
  (button) / `asChild` (router link), `current`, `wrapperClassName`. The press
  ripple is clipped to the indicator and fires from anywhere on the full-width
  target.
- **`NavigationBar`** (Server Component): `itemLayout` (`vertical` /
  `horizontal`, or per window class — default vertical, horizontal from 600px),
  `arrangement` (`auto` · `equal` · `centered`: Compose's 60–90% for 3–6
  items), `position` (`static` · `fixed` · `sticky`), `hideOnScroll` (+
  `scrollContainer`), `visible`, `safeArea`.
- **`NavigationRail`** (server wrapper over a client root): `expanded` /
  `defaultExpanded` / `onExpandedChange`, `modal` (or per window class) +
  `hideOnCollapse` + `collapseOnSelect`, `header`, `arrangement` (`top` ·
  `center` · `bottom`), `expandedWidth` (`auto` = widest item within
  220–360dp), `collapsedLabels`, `indicator` (`hug` · `fill`), `color`
  (`surface` · `surface-container` · `transparent`), `divider`, `elevated`,
  `layoutClassName` (the box that takes space; `className` styles the `<nav>`).
- **`NavigationRailMenuButton`** (client): the menu ⇄ menu-open toggle with
  `aria-expanded` / `aria-controls`, `expandLabel` / `collapseLabel` (+ tooltip),
  `icon` / `expandedIcon`. **`NavigationRailFab`**: a flat 56dp FAB that becomes
  an **extended FAB** when the rail expands. **`NavigationRailSection`**: a
  titled group of secondary destinations revealed by the expanded rail
  (`visibility` `expanded` · `always`). **`useNavigationRail()`**: the rail's
  `expanded` / `setExpanded` / `toggle` / `modal` / `navId` for your own
  controls.

| `NavigationBar` prop               | Values                                                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `itemLayout`                       | `vertical` · `horizontal` · `{ compact, medium, expanded, large, extraLarge }` (default `{ compact: "vertical", medium: "horizontal" }`) |
| `arrangement`                      | `auto` _(default)_ · `equal` · `centered`                                                                                                |
| `position`                         | `static` _(default)_ · `fixed` · `sticky`                                                                                                |
| `hideOnScroll` / `scrollContainer` | slide away scrolling down, back scrolling up (never while focused) / CSS selector (window)                                               |
| `visible` / `safeArea`             | `false` slides it out + `inert` / bottom + side `env(safe-area-inset-*)` padding (default `true`)                                        |
| `aria-label`                       | landmark name (default `"Main"`)                                                                                                         |

| `NavigationRail` prop                               | Values                                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `expanded` / `defaultExpanded` / `onExpandedChange` | expansion (controlled / uncontrolled)                                                      |
| `modal`                                             | `false` _(default)_ · `true` · per window class, e.g. `{ compact: true, expanded: false }` |
| `hideOnCollapse` / `collapseOnSelect`               | modal only: hidden until opened / collapse after choosing (default `true`)                 |
| `header`                                            | `NavigationRailMenuButton`, `NavigationRailFab`, a logo                                    |
| `arrangement`                                       | `top` _(default)_ · `center` · `bottom`                                                    |
| `expandedWidth`                                     | `auto` _(default)_ · px number · CSS length                                                |
| `collapsedLabels` / `indicator`                     | `true` _(default)_ · `false` (icon-only) / `hug` _(default)_ · `fill`                      |
| `color` / `divider` / `elevated`                    | `surface` _(default)_ · `surface-container` · `transparent` / edge divider / level 1       |
| `layoutClassName` / `className`                     | the layout box / the `<nav>`                                                               |

### Breadcrumbs (`@chatool/ui/breadcrumbs`)

Use Breadcrumbs below the main navigation and above the page heading on pages
with a meaningful hierarchy. Supply the canonical root-to-parent path from your
route metadata or domain data. For dynamic segments, resolve human-readable
names in the same locale as the page. Keep labels short and recognizable, and
include ancestors with a destination. [NN/g breadcrumb usability research](https://www.nngroup.com/articles/breadcrumbs/)

```tsx
import Breadcrumbs from "@chatool/ui/breadcrumbs";

<Breadcrumbs
  items={[
    { href: "/", label: "Workspace" },
    { href: "/library", label: "Library" },
    { href: "/library/color", label: "Color" },
  ]}
  current={{ label: "Spring palette" }}
/>;
```

In Next.js App Router, the server page can build the path and render Next Link.
The adapter also applies to links inside the overflow menu. With React Router,
map `href` to `to` and forward the remaining props to `Link`. A custom link
must forward its ref and received props to the underlying anchor for menu focus,
keyboard activation, and native link features such as opening in a new tab.
[Next.js Link](https://nextjs.org/docs/app/api-reference/components/link),
[React Router Link](https://reactrouter.com/api/components/Link)

```tsx
import Link from "next/link";
import Breadcrumbs from "@chatool/ui/breadcrumbs";

<Breadcrumbs
  items={[{ href: "/projects", label: "Projects" }]}
  current={{ label: project.name }}
  renderLink={(props) => <Link {...props} />}
/>;
```

| Prop            | Behavior                                                                                                                                                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`         | Ancestor links in order, each with `href`, `label`, optional decorative `icon`, and optional `id` for repeated URLs. Empty hides the landmark.                                          |
| `current`       | Final page with `label` and optional decorative `icon`.                                                                                                                                 |
| `variant`       | `tonal` (default) emphasizes the current page with secondary-container color. `standard` uses semibold text on the surrounding surface.                                                 |
| `size`          | `s` (default) or `m`. Both keep a 48 CSS px target at the default root font size.                                                                                                       |
| `collapse`      | `responsive` (default) condenses deep trails below **34rem of container width**. `always` condenses at every width. `never` keeps every ancestor inline.                                |
| `maxItems`      | Number of visible slots when collapsed, including the overflow and current page. Defaults to and is clamped to at least four. Trails at or under the item limit keep all items visible. |
| `separator`     | Decorative node between items. Defaults to a rounded Material chevron that mirrors in RTL. Use `null` to omit it.                                                                       |
| `overflowLabel` | Accessible name for the overflow trigger. Defaults to `Show more breadcrumb levels`.                                                                                                    |
| `renderLink`    | Optional `(props, item) => ReactElement` adapter for ancestor links.                                                                                                                    |
| `classNames`    | Classes for `list`, `item`, `link`, `current`, `label`, `icon`, `separator`, `overflowTrigger`, `overflowContent`, and `overflowItem`.                                                  |

The root also forwards native `nav` props, including `ref`, `className`,
`aria-label`, `aria-labelledby`, `lang`, and `dir`. Translate the landmark
name and `overflowLabel` alongside the labels. Use distinct landmark names if
your page contains more than one different trail.

**Accessibility and rendering.** A named `nav` contains an ordered list with
native ancestor links, decorative separators hidden from assistive technology,
and a final text item with `aria-current="page"`. The trail is a Server
Component. Deep trails progressively enhance through a private client boundary
for the overflow menu. With JavaScript unavailable, all links remain visible.
When compact, the root, nearest ancestor, and current page stay visible. The
overflow menu opens with Enter, Space, or Down Arrow. Arrow keys, Home, End,
and typeahead move through ancestor destinations. Escape closes and returns to
the trigger. Tab and Shift+Tab continue through the page. At very narrow widths
or when labels are long, the trail can wrap to preserve the full labels and
avoid horizontal scrolling. [WAI-ARIA Breadcrumb](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/),
[WAI-ARIA Navigation Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-links/),
[WCAG Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

**Customization.** Set `--md-comp-breadcrumbs-link-color`,
`--md-comp-breadcrumbs-focus-color`, `--md-comp-breadcrumbs-separator-color`,
`--md-comp-breadcrumbs-current-color`, `--md-comp-breadcrumbs-current-text-color`,
`--md-comp-breadcrumbs-shape`, `--md-comp-breadcrumbs-gap`,
`--md-comp-breadcrumbs-pill-height`, and `--md-comp-breadcrumbs-target-size` on
the root or an ancestor. The target-size token can increase the hit area. The
portalled popup uses the shared `--md-comp-menu-*` tokens and inherits
direction and language from its trigger. Apply `classNames.overflowContent` or
set menu tokens on a shared ancestor of the trail and its portal.

**Design rationale.** Google’s Material 3 catalog has no standalone Breadcrumbs
specification. Chatool uses Material's utilitarian label and title roles,
tonal emphasis, full corners, and color state layers for feedback. The
Expressive Menu uses spring motion to reveal the hidden destinations. The
34rem breakpoint and visible-item budget are Chatool defaults. The middle
overflow follows the hierarchy treatment used by Carbon and Spectrum. The
links remain legible when the containing layout or translation demands more
space. [Material 3 catalog](https://m3.material.io/components),
[Google's Expressive UX research](https://design.google/library/expressive-material-design-google-research),
[Material color roles](https://m3.material.io/styles/color/the-color-system),
[Material motion](https://m3.material.io/styles/motion),
[Material touch targets](https://support.google.com/accessibility/android/answer/7101858?hl=en),
[Carbon Breadcrumb](https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb/guidelines),
[Spectrum Breadcrumbs](https://spectrum.adobe.com/web/rsp/components/breadcrumbs)

### Pagination (`@chatool/ui/pagination`)

Use Pagination for search results, archives, and other collections split into
pages. The connected style draws on Material 3 Expressive button groups. A
primary-colored current page, tonal chevrons, and a spring-driven corner morph
make the current location and available actions easy to distinguish. Google’s
Material 3 catalog has no standalone numbered Pagination specification.
[Material 3 components](https://m3.material.io/components)
· [Expressive button groups](https://developer.android.com/develop/ui/compose/components/button-group)
· [Material motion](https://m3.material.io/styles/motion)

**URL navigation.** Derive the current page from the URL and preserve active
filters and sort parameters when building each destination. Use an optional
`renderLink` to integrate a router that renders a real anchor.

```tsx
import Pagination from "@chatool/ui/pagination";

const hrefForPage = (page: number) => {
  const params = new URLSearchParams({
    query: "typography",
    page: String(page),
  });
  return `/articles?${params}`;
};

<Pagination
  aria-label="Article results"
  page={7}
  pageCount={24}
  getPageHref={hrefForPage}
/>;
```

**In-place navigation.** Use `onPageChange` to request a page inside a Client
Component. Keep `page` in sync with the displayed results. For async requests,
set `loading` while pending and update the page when the response is committed.
For a cursor API, use `hasNextPage` and retain the cursors needed to navigate back.

```tsx
"use client";

import { useState } from "react";
import Pagination from "@chatool/ui/pagination";

export function ArchivePager() {
  const [page, setPage] = useState(1);
  return (
    <>
      <p role="status">Showing archive page {page} of 24</p>
      <Pagination
        aria-label="Archive pages"
        page={page}
        pageCount={24}
        onPageChange={setPage}
      />
    </>
  );
}
```

| Props                           | Behavior                                                                                                                                                                                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `page`, `pageCount`             | Controlled, one-based page and total page count. The displayed page is clamped to the available range. A zero count renders nothing.                                                                                                                              |
| `hasNextPage`                   | Use instead of `pageCount` for an unknown total. Shows the current page and sequential controls.                                                                                                                                                                  |
| `getPageHref`, `renderLink`     | Real anchor destinations. Return `undefined` for an unavailable destination. An optional router renderer forwards the supplied anchor props and children.                                                                                                         |
| `onPageChange`                  | Use instead of `getPageHref`. Renders native buttons and requests a destination other than the current page.                                                                                                                                                      |
| `layout`                        | `responsive` by default. Uses numbered navigation when its own container reaches 34rem and a compact page summary below that width. Set `numbered` to keep direct jumps at any width or `compact` for sequential navigation. Controls wrap when space is limited. |
| `boundaryCount`, `siblingCount` | One boundary page at each end and one sibling on each side by default. Customize up to five each in numbered layouts. The component fills nearby slots at the ends and represents gaps of two or more pages with an ellipsis.                                     |
| `variant`, `size`               | `connected` (default) or `standard`. `xs`, `s` (default), or `m` with 32, 40, or 56px visual heights. Interactive targets are at least 48 × 48 CSS px with default typography.                                                                                    |
| `disabled`, `loading`           | Block navigation. Loading preserves the visual hierarchy and marks the landmark busy.                                                                                                                                                                             |
| `showOnSinglePage`              | Show the page and unavailable controls when only one page exists.                                                                                                                                                                                                 |
| `locale`, `messages`, `dir`     | Format digits with `locale` (default `en`), translate labels and summaries with `messages`, and mirror chevrons with inherited direction or `dir="rtl"`.                                                                                                          |
| `className`, `classNames`       | Style the landmark, or target `list`, `control`, `indicator`, `ellipsis`, and `summary` separately. Native `nav` props are forwarded.                                                                                                                             |

**Accessibility and rendering.** Pagination is a named navigation landmark with a
list and `aria-current="page"`. Navigation uses normal Tab order and native Enter
or Space behavior for the corresponding element. Ellipses are decorative. End
controls keep their positions and become unavailable at the edge. The current
page and focus indicator have forced-colors treatments, and interaction motion
respects reduced-motion preferences. Give separate paginators distinct landmark
labels when they control different collections.
[WAI landmarks](https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/)
· [GOV.UK pagination](https://design-system.service.gov.uk/components/pagination/)
· [USWDS pagination](https://designsystem.digital.gov/components/pagination/)

In App Router, URL mode can render from a Server Component. Link navigation works
before hydration, and the shared ripple hydrates separately. For in-place updates,
announce the resulting range or page with a status message or manage focus when
the content requires it. Reset the page when filters or page size change. Tailor
the document title to the page for full navigation.

**Customization.** Set `--md-comp-pagination-*` on the landmark or a parent.
Available suffixes are `page-color`, `on-page-color`, `current-color`,
`on-current-color`, `direction-color`, `on-direction-color`, `focus-color`,
`current-radius`, `gap`, and `spatial-easing`.

### Adaptive layout (`@chatool/ui/adaptive-layout`)

Use a **list–detail** layout for a collection and the selected item, a **supporting-pane**
layout for primary content and contextual tools, or a **feed** for a browsable
collection of cards. `pattern="split"` gives the two leading panes equal
flexible tracks. `AdaptiveLayout` with only children uses a single flexible pane.

| Available inline size | Class       | Default pane arrangement                             | Inline inset |
| --------------------- | ----------- | ---------------------------------------------------- | ------------ |
| < 600px               | Compact     | One column                                           | 16px         |
| 600–839px             | Medium      | One column. Set `twoPaneAt="medium"` for two.        | 24px         |
| 840–1199px            | Expanded    | Up to two side-by-side panes                         | 24px         |
| 1200–1599px           | Large       | Up to two side-by-side panes                         | 24px         |
| ≥ 1600px              | Extra-large | Two panes, or three when a tertiary pane is supplied | 24px         |

The breakpoints follow Material's width classes in CSS pixels and apply to the
scaffold's **own content-box width**. An embedded scaffold or one beside a
navigation rail can therefore enter a smaller size class than the viewport.
The 24px side-by-side spacer separates sibling panes. List–detail uses a
leading fixed track and a flexible detail track. Supporting pane puts the
flexible track first. The fixed track targets 360px at expanded and 412px
at large and extra-large sizes. The medium opt-in targets up to 320px, capped
at 45% of the available grid width so the main flow still has room. The tertiary
track targets 400px and can shrink when needed.

| Prop                                | Behavior                                                                                                                                                                                                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `children`, `secondary`, `tertiary` | Render in reading order. Slot keys remain stable across changes in width or active pane. Pass `null` to remove a slot.                                                                                                                                                   |
| `pattern`                           | `list-detail` (default), `supporting-pane`, or `split`.                                                                                                                                                                                                                  |
| `activePane`                        | `primary` (default), `secondary`, or `tertiary`. A missing destination falls back to the first provided pane.                                                                                                                                                            |
| `overflow`                          | `switch` (default) shows the active pane below the two-column threshold. With two columns, activating the tertiary pane puts it beside the first pane. `stack` keeps all supplied content visible, reflowing the third pane below the first row until three columns fit. |
| `twoPaneAt`                         | `medium` (600px), `expanded` (840px, default), or `large` (1200px).                                                                                                                                                                                                      |
| `inset`                             | `material` (default) or `none` when the parent already supplies horizontal spacing.                                                                                                                                                                                      |
| `appearance`                        | `plain` (default) or `tonal` for Material surface roles and extra-large corners on the pane wrappers.                                                                                                                                                                    |
| `animate`                           | Adds an entrance using Material's emphasized deceleration. Runs on browsers that support `@starting-style` and when reduced motion is off.                                                                                                                               |
| `className`, `classNames`           | Style the root or the `grid`, `primary`, `secondary`, and `tertiary` wrappers. Put content padding on the pane or its children.                                                                                                                                          |

```tsx
import AdaptiveLayout, { AdaptiveFeed } from "@chatool/ui/adaptive-layout";

<AdaptiveLayout
  appearance="tonal"
  activePane={selectedProject ? "secondary" : "primary"}
  secondary={
    <article className="p-6">
      <a
        href="/projects"
        className="[display:var(--md-comp-adaptive-layout-single-pane-display)]"
      >
        All projects
      </a>
      {selectedProject ? (
        <ProjectBrief project={selectedProject} />
      ) : (
        <p>Choose a project</p>
      )}
    </article>
  }
>
  <ProjectList projects={projects} />
</AdaptiveLayout>;

<AdaptiveLayout
  pattern="supporting-pane"
  appearance="tonal"
  overflow="stack"
  secondary={<ReviewChecklist />}
>
  <ProjectBrief project={project} />
</AdaptiveLayout>;

<AdaptiveFeed minItemSize="16rem" maxColumns={4}>
  {projects.map((project) => (
    <ProjectCard key={project.id} project={project} />
  ))}
</AdaptiveFeed>;
```

`AdaptiveFeed` uses an intrinsic grid. It adds columns when the cards fit,
stays within the configured column limit, and lets a single track shrink to
fit narrow containers. Its defaults are a 240px preferred minimum, a 16px
gap, and up to four columns. For a featured card, use a column span at a size
where the required columns are available. Keep cards in reading order so
their keyboard order matches their visual flow.

#### Application integration

- Keep selection and the current pane in application state or the route. For
  a collection, keep an empty detail state on wide layouts and show the list
  on narrow layouts until a selection is made. Route-based selection makes
  deep links, refreshes, and browser Back work naturally.
- `--md-comp-adaptive-layout-single-pane-display` resolves to `inline-flex`
  below the two-column threshold and to `none` when the companion pane is
  visible beside it. Use it for compact Back actions with `overflow="switch"`.
  When changing panes hides the focused trigger, focus the destination heading
  (with `tabIndex={-1}`). When returning to a list, restore focus to the
  selected item. The Storybook example demonstrates both transitions.
- Give panes meaningful content landmarks and headings. The scaffold uses
  unlabelled wrappers, and CSS-hidden panes leave the accessibility tree and
  tab order. It keeps their React state mounted. A portal renders outside
  these wrappers, so close open overlays before hiding their originating pane.
- Use document scrolling by default. For an app shell with independent scroll,
  bound the grid's height and set `min-h-0 overflow-auto` on the specific pane
  wrappers. Constrain wide data tables and code blocks inside their own
  scrollable elements. Floating or modal content can use `Dialog` as a separate
  component with its own focus and dismissal behavior.
- The root establishes inline-size containment. Give it a track that can
  grow (for example, a flex child with `flex-1 min-w-0`). Logical spacing and
  grid positioning follow `dir`. Styling renders before hydration with the
  same Tailwind setup as other Chatool components.

Geometry can be themed on the root with `--md-comp-adaptive-layout-` followed
by `compact-inset`, `wide-inset`, `compact-gap`, `wide-gap`,
`medium-pane-size`, `expanded-pane-size`, `large-pane-size`, or
`extra-pane-size`. Set `--md-comp-adaptive-feed-gap` on the feed to change
both the rendered spacing and the intrinsic column calculation.

#### Design references

- Material's pane guidance covers fixed and flexible tracks, optional third
  panes, and showing, hiding, or reflowing content as the available space
  changes. [Scaffold panes](https://m3.material.io/foundations/layout/scaffold/panes)
  · [Width classes and sizing](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes)
- The canonical patterns distinguish changing a selection, working with
  contextual tools, and browsing a card collection. Those relationships
  determine what stays visible and what moves underneath or becomes a
  separate destination. [List–detail](https://developer.android.com/develop/adaptive-apps/guides/list-detail)
  · [Supporting pane](https://developer.android.com/develop/adaptive-apps/guides/build-a-supporting-pane-layout)
  · [Feed](https://m3.material.io/foundations/layout/canonical-examples/feed)
- Google's Expressive research identifies color, shape, size, motion, and
  containment as tools for directing attention. The tonal variant applies
  those roles to content hierarchy and the Storybook examples reserve stronger
  color for selection and the next action. [Material 3 Expressive research](https://design.google/library/expressive-material-design-google-research)
- The web implementation uses named container queries and preserves source
  order as it reflows. Validate the full page at 320 CSS pixels and verify
  that focus follows a meaningful sequence after navigation or resize.
  [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)
  · [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
  · [WCAG focus order](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)

### Data Table (`@chatool/ui/data-table`)

Use a data table to compare values across records. Chatool uses the structure
and default 56px header / 52px row heights from Google's
[Material data-table guidance](https://m2.material.io/go/design-data-tables/),
with [Material 3 color roles](https://m3.material.io/styles/color/the-color-system),
Expressive shape, typography and motion. The
[Material Web roadmap](https://github.com/material-components/material-web/blob/main/docs/roadmap.md)
lists Data Table among its unbuilt components.

```tsx
"use client";

import DataTable, { type DataTableColumn } from "@chatool/ui/data-table";

type Order = { id: string; vendor: string; items: number };

const columns: DataTableColumn<Order>[] = [
  {
    id: "vendor",
    header: "Vendor",
    rowHeader: true,
    cell: (order) => order.vendor,
    sort: (order) => order.vendor,
  },
  {
    id: "items",
    header: "Items",
    numeric: true,
    cell: (order) => order.items,
    sort: (order) => order.items,
  },
];

export default function OrdersTable({ orders }: { orders: Order[] }) {
  return (
    <DataTable
      caption="Purchase orders"
      rows={orders}
      columns={columns}
      getRowId={(order) => order.id}
      defaultSort={{ columnId: "items", direction: "descending" }}
      selection={{ getRowLabel: (order) => `order ${order.id}` }}
      pagination={{ pageSizeOptions: [10, 25, 50] }}
      stickyHeader
      maxHeight={440}
    />
  );
}
```

| Prop                                                   | Behavior                                                                                                                                                                                                                                                |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caption`, `hideCaption`, `toolbar`                    | The caption always names the table. Hide its visible copy with `hideCaption`. The toolbar accepts search, filters, export, or other persistent controls.                                                                                                |
| `rows`, `columns`, `getRowId`                          | Supply data and a unique, stable string ID for each row. Columns have a unique `id`, a `header`, and a `cell(row)` renderer. Use `headerLabel` for icon-only headings and `rowHeader` for each row's identifying cell.                                  |
| Column presentation                                    | `numeric` enables tabular figures and end alignment. `align` overrides alignment. `width`, `nowrap`, `headerClassName`, and `cellClassName` customize individual columns.                                                                               |
| `sort`, `defaultSort`, `onSortChange`, `manualSorting` | Use a controlled sort or initialize built-in state. Click, Enter, or Space toggles between ascending and descending. `sortFirstDirection` sets the initial direction per column. Pass controlled `sort={null}` to restore the order supplied in `rows`. |
| `selection`                                            | Adds native checkboxes. Provide `getRowLabel` and optionally `isRowSelectable`, `selectedIds` or `defaultSelectedIds`, `onChange`, and `actions(ids)`. The contextual toolbar shows the count and lets users clear the full selection.                  |
| `pagination`                                           | Opt in with `{}` for built-in 10-row pages. Set `defaultState` or pass `state` with `onChange`. Page indexes start at zero. Supply `pageSizeOptions: []` to hide the size selector.                                                                     |
| `appearance`, `density`                                | `filled` (default) or `outlined`. Body row minimums are `compact` (48px), `standard` (52px, default) and `comfortable` (64px). Content can wrap and increase row height.                                                                                |
| `stickyHeader`, `maxHeight`, `minWidth`                | Bound the scroll area with `maxHeight` for a vertically sticky header. `minWidth` can preserve readable column widths on narrow screens. The toolbar and footer wrap and stay outside the scroll area.                                                  |
| `loading`, `error`, `emptyState`                       | Loading shows indeterminate progress and keeps supplied rows visible. Pass error or empty content as JSX, including recovery controls. Clear an error when retrying.                                                                                    |
| `locale`, `messages`, `dir`                            | `locale` defaults to `en` for deterministic formatting and collation. Override messages to translate controls, status and ranges. Use `dir="rtl"` to mirror alignment and pagination. Format individual cell values in their renderers.                 |
| `className`, `classNames`, `tableProps`                | Style the root or individual slots and pass native table attributes such as `id` and `aria-describedby`.                                                                                                                                                |

**Sorting and pagination.** Provide a column `sort(row)` accessor that returns the
raw value. Text uses locale-aware natural sorting, ties retain input order, and
missing or invalid values come last in either direction. An explicit
`sort: { compare: (a, b) => number }` controls comparison. Local sorting runs
before page slicing and resets local pagination to the first page. A shrinking
dataset clamps an out-of-range local page. Filter `rows` in the application and
reset a controlled page when its query changes.

Use `pagination={{ mode: "server", state: page, onChange: setPage, totalRows }}`
when the backend returns a page. Supply the full result count when known, or
`hasNextPage` for an unknown total. Server pagination automatically preserves the
server's sorting and row order. Declare sortable server columns with `sort: true`,
and handle `sort` / `onSortChange` in the query owner. When a sort or filter changes,
request page zero and commit the returned rows and page metadata together.
`manualSorting` also supports externally ordered data without server pagination.

**Selection and accessibility.** The header checkbox toggles eligible rows on the
visible page. The mixed state means only some eligible rows on that page are
selected. IDs persist across pages and filters. A controlled owner can reconcile
selection after mutations or explicitly clear it on a dataset change. Keep custom
controls keyboard operable and handle focus when removing rows that contain the
currently focused element. The table uses native `caption`, `th`, and `td`, one
`aria-sort` attribute on the active column header, and a labeled scroll region
when it overflows. Loading, range, and selection updates are announced without
moving focus. See the WAI
[sortable table example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)
and [reflow guidance](https://www.w3.org/WAI/WCAG22/Understanding/reflow).

**Rendering.** Data Table is a client component with server-rendered initial
markup. In the Next.js App Router, define column renderers and event callbacks in
a client wrapper and pass the wrapper serializable data from the server.

**Customization.** Override these properties on the root, with the prefix
`--md-comp-data-table-`:

| Property suffix                                                                 | Purpose                                                                          |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `container-color`, `container-shape`, `text-color`                              | Container surface, radius and content color.                                     |
| `header-color`, `header-text-color`, `header-height`                            | Header roles and minimum height. Use an opaque header color with `stickyHeader`. |
| `row-min-height`, `cell-inline-padding`, `cell-block-padding`                   | Row geometry and cell insets.                                                    |
| `selection-color`, `selection-text-color`                                       | Contextual toolbar colors.                                                       |
| `selected-row-color`, `selected-row-text-color`, `divider-color`, `focus-color` | Selected row, separators and focus indicator.                                    |

### Avatar and Avatar Group

`Avatar` represents a person, team, or other identity. The default is a 40dp
circle with Material's primary-container color pair and title-medium type,
following the [Material Web list avatar tokens](https://github.com/material-components/material-web/blob/main/docs/components/list.md#avatar-list-item).
Photos use a centered cover crop. The optional `cookie` and `sunny` contours use
the normalized curves of Compose's `Cookie4Sided` and `Sunny` shapes. The
Expressive shapes, scale and tonal choices let you give a prominent identity
more visual weight while keeping dense lists quiet.
[Google's Expressive research](https://design.google/library/expressive-material-design-google-research)
· [Compose MaterialShapes](https://developer.android.com/reference/kotlin/androidx/compose/material3/MaterialShapes)

Google's public Material references provide the list avatar baseline and shape
library. Standalone sizes beyond 40dp, presence symbols, and Avatar Group's
layout and overflow are Chatool design choices. The compact group follows the
leading-first visual hierarchy and exact overflow count used in identity
summaries. Use the wrapping row for individual profile destinations.
[Fluent 2 Avatar Group](https://fluent2.microsoft.design/components/web/react/core/avatargroup/usage/)
· [Atlassian Avatar Group](https://atlassian.design/components/avatar-group/code)

```tsx
import Avatar from "@chatool/ui/avatar";
import AvatarGroup from "@chatool/ui/avatar-group";

<Avatar
  name="Mina Farzan"
  src="/members/mina.webp"
  shape="cookie"
  size="l"
  presence={{ state: "online", label: "Available to chat" }}
/>;

<AvatarGroup
  aria-label="Project collaborators"
  size="s"
  maxVisible={3}
  total={7}
  overflowHref="/projects/design/members"
>
  <Avatar name="Mina Farzan" src="/members/mina.webp" />
  <Avatar name="Renée Okafor" color="secondary" />
  <Avatar name="Alex Kim" color="tertiary" />
</AvatarGroup>;

<Avatar asChild name="Mina Farzan" size="xs">
  <a href="/members/mina" aria-label="Open Mina Farzan’s profile" />
</Avatar>;
```

#### Avatar props

| Prop                                    | Behavior                                                                                                                                                                                                                   |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `aria-label`, `aria-labelledby` | Name the identity once. `name` also supplies the first and last word's initials.                                                                                                                                           |
| `src`, `imgProps`                       | Native responsive image options such as `srcSet`, `sizes`, `loading`, `fetchPriority`, `onError`, and crop positioning through `style.objectPosition`. Give above-the-fold images normal or eager loading.                 |
| `fallback`, `children`, `initials`      | Fallback order is custom content in `fallback` or `children`, explicit or derived initials, then the Material person icon. Give an explicit `initials` for a preferred monogram or `""` for the person icon.               |
| `size`                                  | `xs`, `s`, `m`, `l`, `xl` at 24, 32, 40, 56, 80px with a 16px root font. Defaults to the group's size or `m`.                                                                                                              |
| `shape`                                 | `round`, `square` (rounded corners), `cookie`, `sunny`. Defaults to the group's shape or `round`. Browsers without [CSS shape()](https://developer.chrome.com/blog/css-shape) use the round outline for Expressive shapes. |
| `color`                                 | `primary` (default), `secondary`, `tertiary`, `neutral`. Each fallback uses a matched foreground and container.                                                                                                            |
| `presence`                              | Optional `{ state, label? }` with `online`, `away`, `busy`, or `offline`. Presence uses distinct glyphs, paired colors, and an accessible description.                                                                     |
| `decorative`                            | Suppresses the graphic's identity and presence when the same information is already visible nearby.                                                                                                                        |
| `asChild`                               | Use a single link, native button, or ref-forwarding adapter as the host. Style, focus ring and minimum 48px target apply to the host. Put `type="button"` and `disabled` on a native button as needed.                     |

#### Avatar Group props

| Prop                                 | Behavior                                                                                                                                                                                                                            |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`                           | One keyed avatar element per member, in priority order. Arrays work directly.                                                                                                                                                       |
| `layout`                             | `stack` (default) uses logical overlap and a surface-colored separator. `row` adds space between members and wraps.                                                                                                                 |
| `size`, `shape`                      | Group defaults inherited by each Avatar through CSS. An Avatar's explicit variants take precedence.                                                                                                                                 |
| `maxVisible`, `total`                | Show up to `maxVisible` identities (default 4), then add a counter for the remainder. `Infinity` shows every supplied avatar. `total` can include additional members from a server response. `maxVisible={0}` shows only the count. |
| `locale`, `overflowLabel`            | Localize the digits with a BCP 47 locale. To localize the spoken label, supply text or `(count, formattedCount) => string`.                                                                                                         |
| `overflowHref`, `renderOverflow`     | Link to the full member directory or render a custom control for a menu or dialog. With neither prop, the overflow is a passive count.                                                                                              |
| `itemClassName`, `overflowClassName` | Style the identity and overflow list items. Give the list an `aria-label` or `aria-labelledby` when context needs it.                                                                                                               |

For an overflow dialog, use the supplied visual and accessible label with the
existing Material dialog. Put actions on a native button or link.

```tsx
<AvatarGroup
  aria-label="Project collaborators"
  maxVisible={3}
  renderOverflow={({ label, visual, triggerClassName }) => (
    <DialogTrigger asChild>
      <button type="button" className={triggerClassName} aria-label={label}>
        {visual}
      </button>
    </DialogTrigger>
  )}
>
  {members.map((member) => (
    <Avatar key={member.id} name={member.name} src={member.photo} />
  ))}
</AvatarGroup>
```

Render this group and the full member list's `DialogContent` inside the same
`Dialog`. For an action, use a label that describes the destination or
disclosure when the count alone is ambiguous.

**Accessibility and rendering.** A passive Avatar has image semantics when
named. Photo, initials, and presence glyphs are visual layers behind one
accessible identity. Use `decorative` beside equivalent text, and put
individual profile actions in a non-overlapping row. A slotted link or button
keeps its native keyboard behavior. Presence stays outside the clipped photo
and uses logical positioning in RTL. For critical presence, show the localized
meaning in nearby text as well. The group uses a native list and renders
visible members only. Links and text fallbacks work before hydration.
[WAI image alternatives](https://www.w3.org/WAI/tutorials/images/decision-tree/)
· [WAI target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

Both public entries are Server Component safe. The private image component
reconciles cached, loading and failed image requests. The browser can request
the photo directly from server HTML. The fallback is visible until the photo
is ready after hydration, and remains visible if JavaScript is unavailable.
Only pass event handlers from a client caller. The photo fade respects
reduced motion.

**Customization.** Apply these CSS custom properties on the root or a themed
ancestor. For a stack on a tonal background, match the separator to its
containing surface. Focus and forced-colors styling stay visible on native
controls.

| Prefix                    | Suffixes                                                                                                                                                                |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--md-comp-avatar-`       | `size`, `shape`, `clip-path`, `container-color`, `label-text-color`, `label-size`, `icon-size`, `presence-size`, `presence-outline-color`, `target-size`, `focus-color` |
| `--md-comp-avatar-group-` | `overlap`, `gap`, `separator-width`, `separator-color`, `overflow-color`, `overflow-text-color`                                                                         |

## Usage

```tsx
import Button from "@chatool/ui/button";
import ArrowForwardOutlined from "@chatool/icons/ArrowForwardOutlined";

export function Example() {
  return (
    <>
      <Button variant="tonal" endIcon={<ArrowForwardOutlined />}>
        Next
      </Button>
      <Button loading>Saving…</Button>
    </>
  );
}
```

```tsx
import IconButton from "@chatool/ui/icon-button";
import FavoriteOutlined from "@chatool/icons/FavoriteOutlined";
import FavoriteFilled from "@chatool/icons/FavoriteFilled";

export function Like({ liked }: { liked: boolean }) {
  return (
    <IconButton
      variant="tonal"
      aria-label="Add to favorites"
      selected={liked}
      selectedIcon={<FavoriteFilled />}
    >
      <FavoriteOutlined />
    </IconButton>
  );
}
```

```tsx
import Fab from "@chatool/ui/fab";
import EditFilled from "@chatool/icons/EditFilled";

// FAB (icon only): name the action.
<Fab icon={<EditFilled />} aria-label="Compose" placement="bottom-end" />;

// Extended FAB that collapses on scroll (`scrolledDown` from your own state).
<Fab
  icon={<EditFilled />}
  label="Compose"
  expanded={!scrolledDown}
  placement="bottom-end"
/>;

// A FAB on phones, a large extended FAB from expanded windows up.
<Fab
  icon={<EditFilled />}
  label="Compose"
  size={{ compact: "medium", expanded: "large" }}
  expanded={{ compact: false, expanded: true }}
/>;
```

```tsx
import ButtonGroup from "@chatool/ui/button-group";
import Button from "@chatool/ui/button";

export function Range({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <ButtonGroup variant="connected" aria-label="Range">
      {["Day", "Week", "Month"].map((v) => (
        <Button
          key={v}
          variant={value === v ? "filled" : "tonal"}
          selected={value === v}
          onClick={() => onChange(v)}
        >
          {v}
        </Button>
      ))}
    </ButtonGroup>
  );
}
```

Loading and progress:

```tsx
import Button from "@chatool/ui/button";
import CircularProgress from "@chatool/ui/circular-progress";
import LinearProgress from "@chatool/ui/linear-progress";
import LoadingIndicator from "@chatool/ui/loading-indicator";

export function Example({ uploaded }: { uploaded?: number }) {
  return (
    <>
      <LoadingIndicator aria-label="Loading news article" />
      <LoadingIndicator contained aria-label="Refreshing feed" />

      {/* Indeterminate until `uploaded` is known, then it hands off smoothly. */}
      <LinearProgress value={uploaded} aria-label="Uploading photo" />
      <CircularProgress value={uploaded} aria-label="Uploading photo" />

      {/* Inside a button: flat, no track, and the label's own color. */}
      <Button
        loading
        loadingIndicator={
          <CircularProgress
            shape="flat"
            color="inherit"
            track={false}
            size={24}
            thickness={3}
          />
        }
      >
        Saving
      </Button>
    </>
  );
}
```

Dividers:

```tsx
import { Fragment } from "react";
import Divider from "@chatool/ui/divider";

export function Inbox({ mails }: { mails: { id: string; from: string }[] }) {
  return (
    <ul aria-label="Inbox">
      {mails.map((mail, i) => (
        <Fragment key={mail.id}>
          <li className="px-4 py-3">{mail.from}</li>
          {/* An inset divider, rendered as a valid <li>. */}
          {i < mails.length - 1 && (
            <Divider asChild inset="start">
              <li />
            </Divider>
          )}
        </Fragment>
      ))}
    </ul>
  );
}

// Elsewhere:
<Divider />                                  // full-width, decorative
<Divider inset="middle">or</Divider>         // labelled
<Divider orientation="vertical" />           // between items in a flex row
<Divider decorative={false} />               // a thematic break: native <hr>
```

Badges:

```tsx
import Badge from "@chatool/ui/badge";
import IconButton from "@chatool/ui/icon-button";
import MailOutlined from "@chatool/icons/MailOutlined";
import NotificationsOutlined from "@chatool/icons/NotificationsOutlined";

export function AppBarActions({ unread }: { unread: number }) {
  return (
    // aria-label names the button; aria-describedby adds the badge: "Inbox, button, 12".
    <IconButton aria-label="Inbox" aria-describedby="inbox-badge">
      <Badge id="inbox-badge" value={unread}>
        <MailOutlined />
      </Badge>
    </IconButton>
  );
}

// A navigation destination: the name states the count, the badge is decorative
// and hides once the destination is selected.
<a href="/inbox" aria-label={`Inbox, ${unread} new`} aria-current={selected ? "page" : undefined}>
  <Badge value={unread} invisible={selected} label="">
    <MailOutlined />
  </Badge>
  Inbox
</a>

// Elsewhere:
<Badge><NotificationsOutlined /></Badge>          // small dot: "New notification"
<Badge value={1500}><MailOutlined /></Badge>      // 999+, announced as "1500"
<Badge value={5} size="small">…</Badge>           // a dot that still announces "5"
<Badge value={24} />                              // inline, at a row's trailing edge
<Badge value={7} locale="fa" label="۷ پیام جدید">…</Badge>
```

Checkboxes:

```tsx
import Checkbox from "@chatool/ui/checkbox";

// Uncontrolled — works in a Server Component and submits with the form.
<form action={save}>
  <Checkbox name="updates" label="Send me product updates" defaultChecked />
  <Checkbox
    name="terms"
    required
    label="I agree to the terms"
    supportingText="Required." // turns error color once the user skips it
  />
</form>

// Controlled, with the APG parent/child (tri-state) pattern.
const all = checked.every(Boolean);
const some = checked.some(Boolean);
<Checkbox
  label="All channels"
  checked={all}
  indeterminate={some && !all}
  onChange={() => setChecked(checked.map(() => !all))}
/>

// Bare box: name it yourself.
<Checkbox aria-label="Select row" checked={selected} onChange={toggle} />

// Settings row: text first, box at the end.
<Checkbox label="Wi-Fi only" labelPosition="start" className="w-full justify-between" />
```

Radios:

```tsx
import Radio from "@chatool/ui/radio";
import RadioGroup from "@chatool/ui/radio-group";

// Uncontrolled — works from a Server Component and submits `contact=email|phone`.
<form action={save}>
  <RadioGroup name="contact" label="Preferred contact method" defaultValue="email" required>
    <Radio value="email" label="Email" />
    <Radio value="phone" label="Phone" supportingText="We'll only call about orders." />
  </RadioGroup>
</form>

// Controlled (in a client component).
const [shipping, setShipping] = useState<string | null>("standard");
<RadioGroup label="Shipping" value={shipping} onValueChange={setShipping}>
  <Radio value="standard" label="Standard" supportingText="Free" />
  <Radio value="express" label="Express" supportingText="$9.99" />
</RadioGroup>

// Settings list: text first, full-width rows.
<RadioGroup label="Download quality" defaultValue="high" labelPosition="start">
  <Radio value="high" label="High" className="w-full justify-between" />
  <Radio value="saver" label="Data saver" className="w-full justify-between" />
</RadioGroup>

// No group component: same `name` is a native group (name your container).
<div role="radiogroup" aria-label="Size">
  <Radio name="size" value="s" aria-label="Small" />
  <Radio name="size" value="m" aria-label="Medium" defaultChecked />
</div>
```

Switches:

```tsx
import Switch from "@chatool/ui/switch";

// Uncontrolled, from a Server Component: works (and submits) with no JS.
<Switch name="wifi" label="Wi-Fi" defaultChecked className="w-full justify-between" />
<Switch name="bt" label="Bluetooth" supportingText="Visible to nearby devices." />

// Controlled, Compose-style.
<Switch label="Dark theme" checked={dark} onCheckedChange={setDark} />

// MD3 icon configurations, or your own glyphs.
<Switch label="Airplane mode" icons="selected" />
<Switch label="Sync" icons />
<Switch
  label="Sound"
  selectedIcon={<VolumeUpRounded />}
  unselectedIcon={<VolumeOffRounded />}
/>

// Bare: name it yourself, and keep the name constant.
<Switch aria-label="Photo album access" />
```

Sliders:

```tsx
import Slider, { RangeSlider } from "@chatool/ui/slider";

// Uncontrolled, from a Server Component (it server-renders in place).
<Slider aria-label="Volume" name="volume" defaultValue={40} />

// Controlled; onValueCommit fires once per gesture.
<Slider aria-label="Brightness" value={v} onValueChange={setV} onValueCommit={save} />

// Sizes, stops, value indicator + Intl formatting.
<Slider aria-label="Opacity" size="s" min={0} max={1} step={0.1} stops
  valueIndicator format={{ style: "percent" }} />

// Custom (non-uniform) stops.
<Slider aria-label="Storage" max={256} stops={[0, 16, 32, 64, 128, 256]} format={(v) => `${v} GB`} />

// Centered (zero in the middle).
<Slider aria-label="Exposure" centered min={-50} max={50} />

// Inset icon (M / L / XL), swapping to mute at 0.
<Slider aria-label="Volume" size="m"
  icon={(v) => (v === 0 ? <VolumeOffRounded /> : <VolumeUpRounded />)} />

// Range with named handles.
<RangeSlider aria-label="Price" thumbLabels={["Minimum price", "Maximum price"]}
  min={0} max={1000} step={50} minStepsBetweenThumbs={2} defaultValue={[200, 700]} />

// Vertical (bottom = min).
<Slider aria-label="Level" orientation="vertical" className="h-64" />
```

Cards:

```tsx
import Card, {
  CardActions,
  CardContent,
  CardHeader,
  CardHeadline,
  CardMedia,
  CardPrimaryAction,
  CardSubhead,
  CardSupportingText,
} from "@chatool/ui/card";

// A container card (Server Component). Its buttons are the tab stops.
<Card variant="elevated">
  <CardHeader
    leading={<Avatar />}
    trailing={<IconButton aria-label="More options"><MoreVertRounded /></IconButton>}
  >
    <CardHeadline>Alpine lakes</CardHeadline>
    <CardSubhead>Shared by Ana · 2 days ago</CardSubhead>
  </CardHeader>
  <CardMedia className="aspect-video">
    <img src="/lake.jpg" alt="Turquoise lake below snowy peaks" />
  </CardMedia>
  <CardContent>
    <CardSupportingText maxLines={3}>A short guide to the clearest lakes…</CardSupportingText>
  </CardContent>
  <CardActions>
    <Button variant="outlined">Save</Button>
    <Button>Read</Button>
  </CardActions>
</Card>

// The whole card clickable — the accessible way: a stretched primary action.
// The link's name is just its text; the heart stays its own button.
<Card asChild variant="outlined">
  <li>
    <CardMedia className="aspect-[3/2]"><img src="/lake.jpg" alt="" /></CardMedia>
    <CardHeader trailing={<FavoriteToggle />}>
      <CardHeadline>
        <CardPrimaryAction asChild>
          <Link href="/lakes">Alpine lakes</Link>
        </CardPrimaryAction>
      </CardHeadline>
      <CardSubhead>Travel</CardSubhead>
    </CardHeader>
  </li>
</Card>

// A card that *is* the control (short, phrasing-only content; no nested actions).
<Card asChild variant="filled">
  <a href="/docs">
    <span className="text-title-medium">Documentation</span>
    <span className="text-body-medium">Guides and API reference</span>
  </a>
</Card>

// Selectable cards with zero JS: a <label> over a visually-hidden radio.
<fieldset>
  <legend>Plan</legend>
  <Card asChild variant="outlined" checkIcon>
    <label>
      <input type="radio" name="plan" value="plus" className="sr-only" />
      <CardHeadline asChild><span>Plus</span></CardHeadline>
      <CardSubhead asChild><span>$9 / month</span></CardSubhead>
    </label>
  </Card>
</fieldset>

// Toggle cards, horizontal layout, Expressive shape, inset media.
<Card asChild variant="outlined" selected={on}>
  <button type="button" onClick={toggle}>…</button>
</Card>
<Card orientation="horizontal">
  <CardMedia className="w-32"><img src="/lisbon.jpg" alt="" /></CardMedia>
  <CardContent>…</CardContent>
</Card>
<Card shape="extra-large-increased">
  <CardMedia inset className="aspect-[2/1]">…</CardMedia>
</Card>

// Drag and drop: wire `dragged` from your DnD library.
<Card dragged={isDragging}>…</Card>
```

```tsx
import Tooltip, { TooltipAction, TooltipProvider } from "@chatool/ui/tooltip";

// Plain: the text names an icon button (no separate aria-label needed).
<Tooltip content="Add to favorites" relationship="label">
  <IconButton><StarOutlined /></IconButton>
</Tooltip>

// Plain, describing an element that already has a name.
<Tooltip content="Permanently removes the file for everyone">
  <Button variant="outlined">Delete</Button>
</Tooltip>

// Rich, with a subhead and an action (bottom corner by default).
<Tooltip
  title="Paint tool"
  content="Add annotations and highlights with the paint tool."
  actions={<TooltipAction>Learn more</TooltipAction>}
>
  <IconButton aria-label="Paint tool"><EditOutlined /></IconButton>
</Tooltip>

// Persistent rich tooltip, shown on page load with a caret (feature discovery).
<Tooltip
  persistent
  defaultOpen
  caret
  align="center"
  title="New: collections"
  content="Save anything you find here and get back to it from any device."
  actions={<TooltipAction>Got it</TooltipAction>}
>
  <Button>Collections</Button>
</Tooltip>

// Controlled (in a client component), with the reason for each change.
<Tooltip open={open} onOpenChange={(next, { reason }) => setOpen(next)} content="Saved">
  <Button>Save</Button>
</Tooltip>

// App-wide timing: here a snappier desktop feel than MD3's 500ms / 1.5s.
<TooltipProvider showDelay={200} hideDelay={0}>{children}</TooltipProvider>
```

```tsx
import RichTooltip, {
  RichTooltipAction,
  RichTooltipActions,
  RichTooltipContent,
  RichTooltipSubhead,
  RichTooltipSupportingText,
  RichTooltipTrigger,
  useRichTooltip,
  useRichTooltipState,
} from "@chatool/ui/rich-tooltip";

// Shorthand: transient (hover / focus / long-press) with two button actions.
<RichTooltip
  subhead="Paint tool"
  supportingText="Add annotations and highlights with the paint tool."
  actions={
    <>
      <RichTooltipAction>Learn more</RichTooltipAction>
      <RichTooltipAction>Try it</RichTooltipAction>
    </>
  }
>
  <Button variant="tonal">Paint</Button>
</RichTooltip>

// Composed + persistent (click), every part customizable.
<RichTooltip trigger="click" caret align="center">
  <RichTooltipTrigger>
    <Button startIcon={<ShareOutlined />}>Share</Button>
  </RichTooltipTrigger>
  <RichTooltipContent elevation={3} maxWidth={280}>
    <RichTooltipSubhead asChild><h2>Share links</h2></RichTooltipSubhead>
    <RichTooltipSupportingText>
      Anyone with the link can view. <a href="/help/sharing">Learn more</a>
    </RichTooltipSupportingText>
    <RichTooltipActions>
      <RichTooltipAction onClick={copyLink}>Copy link</RichTooltipAction>
      <RichTooltipAction closeOnClick={false} onClick={openSettings}>Settings</RichTooltipAction>
    </RichTooltipActions>
  </RichTooltipContent>
</RichTooltip>

// Feature discovery on page load (announced politely).
<RichTooltip trigger="click" defaultOpen caret subhead="New: collections"
  supportingText="Save anything and get back to it from any device."
  actions={<RichTooltipAction>Got it</RichTooltipAction>}>
  <Button>Collections</Button>
</RichTooltip>

// Driven from code (a tour, a help button), with an async action.
const tip = useRichTooltipState();
<RichTooltip state={tip} trigger="manual" subhead="Turn on backups" supportingText="…"
  actions={<RichTooltipAction onClick={() => api.enableBackups()}>Turn on</RichTooltipAction>}>
  <Button variant="outlined">Backups</Button>
</RichTooltip>
<Button onClick={tip.show}>What's new?</Button>

// Anchored to a point (virtual anchor), e.g. the last click.
<RichTooltip trigger="manual" open={point !== null}
  onOpenChange={(open) => !open && setPoint(null)}
  anchor={{ getBoundingClientRect: () => new DOMRect(x, y, 0, 0) }}
  supportingText="Anchored to your click." />

// A custom part inside the content.
const CloseButton = () => {
  const { dismiss } = useRichTooltip();
  return <IconButton aria-label="Close" onClick={() => dismiss()}><CloseOutlined /></IconButton>;
};
```

```tsx
import TextField from "@chatool/ui/text-field";
import SearchOutlined from "@chatool/icons/SearchOutlined";

// Uncontrolled, native validation: works in a Server Component, no JS needed.
<TextField
  name="email"
  type="email"
  label="Email"
  autoComplete="email"
  required
  supportingText="We'll never share it"
  errorText="Enter a valid email address"
/>

// Outlined, icons, clear button, counter.
<TextField
  variant="outlined"
  label="Search"
  leadingIcon={<SearchOutlined />}
  clearable
  maxLength={40}
/>

// Controlled (in a client component), with a state-driven error.
<TextField
  label="Handle"
  prefix="@"
  value={handle}
  onChange={(e) => setHandle(e.target.value)}
  error={!valid}
  errorText="Only a–z, 0–9 and _"
/>

// Password with show / hide; growing multi-line; fixed text area.
<TextField label="Password" type="password" autoComplete="current-password" />
<TextField multiline label="Message" maxRows={6} />
<TextField multiline variant="outlined" label="Bio" rows={4} maxLength={280} />
```

```tsx
import Chip from "@chatool/ui/chip";
import ChipSet from "@chatool/ui/chip-set";
import CalendarTodayOutlined from "@chatool/icons/CalendarTodayOutlined";

// Assist chips in a set (works in a Server Component).
<ChipSet aria-label="Suggested actions">
  <Chip icon={<CalendarTodayOutlined />}>Add to calendar</Chip>
  <Chip elevated>Directions</Chip>
</ChipSet>

// Multi-select filter chips, submitted with a form as `cuisine=…`.
<ChipSet aria-label="Cuisine" selectionMode="multiple" name="cuisine" defaultValue={["ramen"]}>
  <Chip variant="filter" value="ramen">Ramen</Chip>
  <Chip variant="filter" value="pizza">Pizza</Chip>
</ChipSet>

// Controlled single select (in a client component).
<ChipSet aria-label="Sort" selectionMode="single" required value={sort} onValueChange={setSort}>
  <Chip variant="filter" value="new">Newest</Chip>
  <Chip variant="filter" value="top">Top rated</Chip>
</ChipSet>

// Removable input chips: × button, Backspace or Delete; focus moves on.
<ChipSet aria-label="Recipients" onRemove={(email) => remove(email)}>
  {emails.map((email) => (
    <Chip key={email} variant="input" value={email} avatar={<img src={avatarOf(email)} alt="" />}>
      {email}
    </Chip>
  ))}
</ChipSet>

// A standalone toggle, a menu chip, a link chip, a loading assist chip.
<Chip variant="filter" defaultSelected>Open now</Chip>
<Chip variant="filter" trailingIcon={<KeyboardArrowDownOutlined />}>Price</Chip>
<Chip asChild><Link href="/help">Help center</Link></Chip>
<Chip loading>Saving…</Chip>
```

Tabs:

```tsx
import Tabs, { Tab, TabList, TabPanel, TabPanels } from "@chatool/ui/tabs";

// Primary tabs with panels (renders on the server with the selection).
<Tabs defaultValue="flights">
  <TabList aria-label="Travel">
    <Tab value="flights" icon={<FlightOutlined />}>Flights</Tab>
    <Tab value="trips" icon={<LuggageOutlined />} badge={3}>Trips</Tab>
  </TabList>
  <TabPanels>
    <TabPanel value="flights">…</TabPanel>
    <TabPanel value="trips">…</TabPanel>
  </TabPanels>
</Tabs>

// Controlled, secondary, scrollable with chevrons on desktop.
<Tabs value={tab} onValueChange={(next, { reason }) => setTab(next)}>
  <TabList aria-label="Store" variant="secondary" layout="scrollable" scrollButtons="auto">
    {genres.map((g) => <Tab key={g} value={g}>{g}</Tab>)}
  </TabList>
</Tabs>

// Swipeable content area (MD3): the indicator follows the swipe.
<TabPanels swipeable>…</TabPanels>

// Route tabs (Next.js): the tab is the link.
<Tabs value={pathname}>
  <TabList aria-label="Account">
    <Tab value="/billing" asChild><Link href="/billing">Billing</Link></Tab>
  </TabList>
</Tabs>
```

Snackbar:

```tsx
// app/layout.tsx (a Server Component is fine): one host for the whole app.
import { SnackbarHost } from "@chatool/ui/snackbar";
<body>
  {children}
  <SnackbarHost />
</body>;

// Anywhere in client code:
import { snackbar } from "@chatool/ui/snackbar";
snackbar("Message sent");

const { result } = snackbar({
  message: "Conversation archived",
  action: "Undo",
});
if ((await result) === "action") unarchive();

snackbar.promise(upload(file), {
  loading: "Uploading…",
  success: (photo) => `Uploaded ${photo.name}`,
  error: "Upload failed",
});

// Above a FAB, start-aligned on wide screens, crossfading replacements:
<SnackbarHost anchor={fabRef} align="start" strategy="replace" />;

// A scoped host inside a pane:
const [queue] = useState(() => createSnackbarQueue());
<div className="relative">
  <SnackbarHost queue={queue} contained label="Editor notifications" />
</div>;
```

List:

```tsx
import List, {
  ListItem,
  ListItemAvatar,
  ListItemExpandable,
  ListItemDragHandle,
  ListDivider,
} from "@chatool/ui/list";
import Checkbox from "@chatool/ui/checkbox";
import Switch from "@chatool/ui/switch";

// Single-action (links) — a Server Component; one Tab stop, arrow keys inside.
<List aria-label="Mailboxes">
  <ListItem
    href="/inbox"
    selected
    leading={<InboxIcon />}
    trailing={<Badge value={12} />}
  >
    Inbox
  </ListItem>
  <ListItem
    asChild
    leading={<ListItemAvatar>AC</ListItemAvatar>}
    supportingText="Brunch?"
  >
    <Link href="/chat/ali">Ali Connors</Link>
  </ListItem>
  <ListDivider />
  <ListItem
    onClick={openSettings}
    trailing={
      <IconButton aria-label="More">
        <MoreIcon />
      </IconButton>
    }
  >
    Settings
  </ListItem>
</List>;

// Segmented settings with native controls (the row is the <label>; works in forms).
<List variant="segmented" aria-label="Settings">
  <ListItem
    control={<Switch name="notify" defaultChecked />}
    controlPosition="end"
    selected={false}
  >
    Notifications
  </ListItem>
  <ListItem control={<Checkbox name="wifi" />}>Sync over Wi-Fi only</ListItem>
  <ListItemExpandable headline="Advanced" supportingText="3 options">
    <ListItem control={<Checkbox name="beta" />}>Beta features</ListItem>
  </ListItemExpandable>
</List>;

// Listbox selection (client code for the callbacks).
<List
  aria-label="Choose a city"
  selectionMode="single"
  value={city}
  onValueChange={setCity}
>
  {cities.map((name) => (
    <ListItem key={name} value={name}>
      {name}
    </ListItem>
  ))}
</List>;

// Reorder: apply the move yourself.
<List
  reorderable
  variant="segmented"
  aria-label="Steps"
  onReorder={({ from, to }) => setItems((list) => arrayMove(list, from, to))}
>
  {items.map((item) => (
    <ListItem
      key={item}
      value={item}
      leading={<ListItemDragHandle label={`Reorder ${item}`} />}
    >
      {item}
    </ListItem>
  ))}
</List>;
```

Menu:

```tsx
import Menu, {
  ContextMenu,
  ContextMenuTrigger,
  MenuCheckboxItem,
  MenuContent,
  MenuDivider,
  MenuGroup,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@chatool/ui/menu";

// Overflow menu: icon-button trigger, icons, a shortcut, a divider, a submenu.
<Menu>
  <MenuTrigger asChild>
    <IconButton aria-label="More options">
      <MoreVertOutlined />
    </IconButton>
  </MenuTrigger>
  <MenuContent>
    <MenuItem
      leadingIcon={<ContentCopyOutlined />}
      trailingText="⌘C"
      aria-keyshortcuts="Meta+C"
    >
      Copy
    </MenuItem>
    <MenuSub>
      <MenuSubTrigger leadingIcon={<ShareOutlined />}>Share</MenuSubTrigger>
      <MenuSubContent>
        <MenuItem>Copy link</MenuItem>
        <MenuItem href="mailto:?subject=Hi">Email</MenuItem>
      </MenuSubContent>
    </MenuSub>
    <MenuDivider />
    <MenuItem leadingIcon={<RedoOutlined />} disabled>
      Redo
    </MenuItem>
  </MenuContent>
</Menu>;

// Selection: single-select closes, multi-select stays open.
<MenuContent variant="vibrant">
  <MenuRadioGroup label="Sort by" value={sort} onValueChange={setSort}>
    <MenuRadioItem value="name">Name</MenuRadioItem>
    <MenuRadioItem value="date">Date modified</MenuRadioItem>
  </MenuRadioGroup>
  <MenuDivider />
  <MenuCheckboxItem checked={showHidden} onCheckedChange={setShowHidden}>
    Show hidden files
  </MenuCheckboxItem>
</MenuContent>;

// Grouped layout: each group is its own surface, 2dp apart.
<MenuContent layout="grouped">
  <MenuGroup label="Edit">…</MenuGroup>
  <MenuGroup variant="vibrant">…</MenuGroup>
</MenuContent>;

// Context menu: right click / long press opens it at the pointer.
<ContextMenu>
  <ContextMenuTrigger asChild>
    <Card>…</Card>
  </ContextMenuTrigger>
  <MenuContent>…</MenuContent>
</ContextMenu>;
```

```tsx
import Dialog, {
  DialogAction,
  DialogActions,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogForm,
  DialogHeader,
  DialogHeadline,
  DialogHost,
  DialogIcon,
  DialogSupportingText,
  DialogTrigger,
  dialog,
} from "@chatool/ui/dialog";

// Basic alert: a specific question, an explanation, dismiss + confirm.
<Dialog>
  <DialogTrigger asChild>
    <Button>Delete…</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogIcon>
      <DeleteOutlined />
    </DialogIcon>
    <DialogHeadline>Permanently delete?</DialogHeadline>
    <DialogSupportingText>
      Deleting the selected messages will also remove them from all synced
      devices.
    </DialogSupportingText>
    <DialogActions>
      <DialogAction autoFocus>Cancel</DialogAction>
      <DialogAction value="delete" onClick={() => deleteMessages()}>
        Delete
      </DialogAction>
    </DialogActions>
  </DialogContent>
</Dialog>;

// Full-screen form (MD3: compact windows) — "adaptive" turns basic at 600dp.
<Dialog>
  <DialogTrigger asChild>
    <Button>New event</Button>
  </DialogTrigger>
  <DialogContent variant="full-screen">
    <DialogForm onSubmit={save}>
      <DialogHeader>
        <DialogCloseButton />
        <DialogHeadline>New event</DialogHeadline>
        <DialogAction type="submit" value="save">
          Save
        </DialogAction>
      </DialogHeader>
      <DialogBody>…fields…</DialogBody>
    </DialogForm>
  </DialogContent>
</Dialog>;

// Imperative: render <DialogHost /> once, then from any client code:
const ok = await dialog.confirm({
  headline: "Discard draft?",
  confirmLabel: "Discard",
  destructive: true,
});
```

```tsx
import NavigationBar, { NavigationBarItem } from "@chatool/ui/navigation-bar";
import NavigationRail, {
  NavigationRailFab,
  NavigationRailItem,
  NavigationRailMenuButton,
  NavigationRailSection,
} from "@chatool/ui/navigation-rail";
import Link from "next/link";

// Compact / medium windows: a bottom bar (vertical items → horizontal at 600px).
<NavigationBar position="fixed" hideOnScroll>
  <NavigationBarItem
    href="/"
    label="Home"
    icon={<HomeOutlined />}
    selectedIcon={<HomeFilled />}
    selected
  />
  <NavigationBarItem asChild label="Chats" icon={<ChatOutlined />} badge={3}>
    <Link href="/chats" />
  </NavigationBarItem>
  <NavigationBarItem href="/people" label="People" icon={<GroupOutlined />} />
</NavigationBar>;

// Medium+ windows: a rail with a menu button, a FAB and secondary destinations;
// modal (over the content) below 840px, beside it from there up.
<div className="flex h-dvh">
  <NavigationRail
    modal={{ compact: true, expanded: false }}
    header={
      <>
        <NavigationRailMenuButton />
        <NavigationRailFab icon={<EditFilled />} label="New chat" />
      </>
    }
  >
    <NavigationRailItem href="/" label="Home" icon={<HomeOutlined />} selected />
    <NavigationRailItem href="/chats" label="Chats" icon={<ChatOutlined />} badge={12} />
    <NavigationRailSection label="Library">
      <NavigationRailItem href="/starred" label="Starred" icon={<StarOutlined />} />
    </NavigationRailSection>
  </NavigationRail>
  <main className="flex-1">…</main>
</div>;

// Adaptive (MD3): bar on compact windows, rail from medium up — never both.
<NavigationBar className="min-[600px]:hidden">…</NavigationBar>
<NavigationRail layoutClassName="max-[599px]:hidden">…</NavigationRail>
```

## Customization

Three layers, increasingly specific:

1. **Global tokens** — override `@chatool/core`'s `--md-sys-*` (re-themes
   everything).
2. **Per-component tokens** — override `--md-comp-button-*` globally or per
   instance, without touching anything else:

   ```tsx
   <Button
     style={{ "--md-comp-button-container-color": "#006971" } as CSSProperties}
   >
     Branded
   </Button>
   ```

   Tokens follow `--md-comp-button-<role>`:
   `--md-comp-button-container-color`, `--md-comp-button-label-text-color`,
   `--md-comp-button-outline-color`, `--md-comp-button-focus-color`. Each falls
   back to the computed `--md-sys-*` value. **`IconButton`** has the parallel set
   `--md-comp-icon-button-container-color`, `--md-comp-icon-button-icon-color`,
   `--md-comp-icon-button-outline-color`, `--md-comp-icon-button-focus-color`.
   **`ButtonGroup`** exposes `--md-comp-button-group-gap` (the gap between
   children). **`Fab`** has `--md-comp-fab-container-color`,
   `--md-comp-fab-icon-color` (also the state layer + ripple),
   `--md-comp-fab-label-text-color`, `--md-comp-fab-container-shape` (every
   size), `--md-comp-fab-focus-color`, `--md-comp-fab-margin` (`placement`
   offset, `16px`), `--md-comp-fab-z-index` (`10`), and the motion overrides
   `--md-comp-fab-spatial-easing` / `-spatial-duration` (`350ms`) /
   `-effects-easing` / `-effects-duration` (`140ms`). The medium corner reads
   `--md-sys-shape-corner-large-increased` (falls back to `20px`). **`LoadingIndicator`** has
   `--md-comp-loading-indicator-active-indicator-color` and
   `--md-comp-loading-indicator-container-color`. **`LinearProgress`** has
   `--md-comp-linear-progress-active-indicator-color`,
   `--md-comp-linear-progress-track-color` and
   `--md-comp-linear-progress-stop-indicator-color`. **`CircularProgress`** has
   `--md-comp-circular-progress-active-indicator-color` and
   `--md-comp-circular-progress-track-color`. **`Divider`** has
   `--md-comp-divider-color` (`outline-variant`), `--md-comp-divider-thickness`
   (`1px`), `--md-comp-divider-heavy-thickness` (`8px`),
   `--md-comp-divider-inset-start` / `--md-comp-divider-inset-end` (`16px`),
   `--md-comp-divider-label-text-color` (`on-surface-variant`) and
   `--md-comp-divider-label-space` (`8px`, between the label and each line).
   **`Badge`** has `--md-comp-badge-color` (`error`),
   `--md-comp-badge-label-text-color` (`on-error`); geometry
   `--md-comp-badge-small-size` (`6px`), `--md-comp-badge-small-shape` (`3px`),
   `--md-comp-badge-large-size` (`16px`), `--md-comp-badge-large-shape` (`8px`),
   `--md-comp-badge-large-padding` (`4px`); anchor offsets
   `--md-comp-badge-small-offset-x` / `-y` (`6px` / `6px`) and
   `--md-comp-badge-large-offset-x` / `-y` (`12px` / `14px`), measured from the
   anchor's top-trailing corner to the badge's bottom-leading corner; and motion
   `--md-comp-badge-spatial-easing` / `-spatial-duration` (the Expressive spring,
   `350ms`) and `--md-comp-badge-effects-easing` / `-effects-duration` (`140ms`).
   Set both durations to `0s` to switch motion off.
   **`Checkbox`** has colors `--md-comp-checkbox-outline-color`
   (`on-surface-variant`), `--md-comp-checkbox-hover-outline-color` (`on-surface`,
   hover/focus/pressed), `--md-comp-checkbox-selected-container-color` (`primary`),
   `--md-comp-checkbox-selected-icon-color` (`on-primary`),
   `--md-comp-checkbox-error-color` (`error`),
   `--md-comp-checkbox-error-icon-color` (`on-error`) and
   `--md-comp-checkbox-focus-indicator-color` (`secondary`); geometry
   `--md-comp-checkbox-container-size` (`18px`), `--md-comp-checkbox-container-shape`
   (`2px`), `--md-comp-checkbox-outline-width` (`2px`),
   `--md-comp-checkbox-state-layer-size` (`40px`) and
   `--md-comp-checkbox-touch-target-size` (`48px`); and motion
   `--md-comp-checkbox-spatial-duration` (`412ms`, the draw/morph),
   `--md-comp-checkbox-effects-duration` (`212ms`, colors when checking) and
   `--md-comp-checkbox-exit-effects-duration` (`137ms`, colors when unchecking).
   `0s` switches a part off. The springs themselves are the selection family's
   `--md-comp-selection-spatial-easing`, `--md-comp-selection-effects-easing` and
   `--md-comp-selection-fast-effects-easing` (CSS `linear()` curves).
   **`Radio`** has colors `--md-comp-radio-icon-color` (`on-surface-variant`),
   `--md-comp-radio-hover-icon-color` (`on-surface`, unselected hover/focus/pressed),
   `--md-comp-radio-selected-icon-color` (`primary`), `--md-comp-radio-error-color`
   (`error`) and `--md-comp-radio-focus-indicator-color` (`secondary`); geometry
   `--md-comp-radio-icon-size` (`20px` — ring and dot scale with it),
   `--md-comp-radio-state-layer-size` (`40px`) and
   `--md-comp-radio-touch-target-size` (`48px`; MD3 advises against shrinking it by
   default); and motion `--md-comp-radio-dot-enter-duration` (`348ms`),
   `--md-comp-radio-dot-exit-duration` (`98ms`), `--md-comp-radio-dot-exit-easing`
   and `--md-comp-radio-effects-duration` (`212ms`, color fades). The dot's entry
   spring is the selection family's `--md-comp-selection-fast-spatial-easing`.
   **`RadioGroup`** paints nothing itself — style its radios with the tokens above
   (set on the group, they cascade to every radio).

   **`Switch`** has colors `--md-comp-switch-unselected-track-color`
   (`surface-container-highest`), `--md-comp-switch-unselected-track-outline-color`
   (`outline`), `--md-comp-switch-unselected-handle-color` (`outline`),
   `--md-comp-switch-unselected-hover-handle-color` (`on-surface-variant`, also
   focus/pressed), `--md-comp-switch-unselected-icon-color`
   (`surface-container-highest`), `--md-comp-switch-unselected-state-layer-color`
   (`on-surface`), `--md-comp-switch-selected-track-color` (`primary`),
   `--md-comp-switch-selected-track-outline-color` (`transparent`),
   `--md-comp-switch-selected-handle-color` (`on-primary`),
   `--md-comp-switch-selected-hover-handle-color` (`primary-container`, also
   focus/pressed), `--md-comp-switch-selected-icon-color` (`on-primary-container`),
   `--md-comp-switch-selected-state-layer-color` (`primary`) and
   `--md-comp-switch-focus-indicator-color` (`secondary`); geometry
   `--md-comp-switch-track-width` (`52px`), `--md-comp-switch-track-height`
   (`32px`), `--md-comp-switch-track-outline-width` (`2px`),
   `--md-comp-switch-track-shape` / `--md-comp-switch-handle-shape` (full),
   `--md-comp-switch-unselected-handle-size` (`16px`),
   `--md-comp-switch-selected-handle-size` (`24px`),
   `--md-comp-switch-with-icon-handle-size` (`24px`),
   `--md-comp-switch-pressed-handle-size` (`28px`), `--md-comp-switch-icon-size`
   (`16px`), `--md-comp-switch-state-layer-size` (`40px`),
   `--md-comp-switch-touch-target-size` (`48px`),
   `--md-comp-switch-focus-indicator-thickness` (`3px`) and
   `--md-comp-switch-label-gap` (`16px`); and motion
   `--md-comp-switch-handle-duration` (`348ms`), `--md-comp-switch-handle-easing`
   (defaults to `--md-comp-selection-fast-spatial-easing`),
   `--md-comp-switch-pressed-handle-duration` (`0s`, Compose snaps),
   `--md-comp-switch-effects-duration` (`67ms`, colors) and
   `--md-comp-switch-icon-fade-duration` (`33ms`). The handle's travel is computed
   from the track tokens, so a resized track keeps the handle in place.

   **`Slider` / `RangeSlider`** have colors `--md-comp-slider-active-track-color`
   (`primary`), `--md-comp-slider-inactive-track-color` (`secondary-container`),
   `--md-comp-slider-handle-color` (`primary`),
   `--md-comp-slider-active-stop-indicator-color` (`on-primary`),
   `--md-comp-slider-inactive-stop-indicator-color` (`on-secondary-container`),
   `--md-comp-slider-active-icon-color` (`on-primary`),
   `--md-comp-slider-inactive-icon-color` (`on-secondary-container`),
   `--md-comp-slider-value-indicator-container-color` (`inverse-surface`),
   `--md-comp-slider-value-indicator-label-text-color` (`inverse-on-surface`),
   `--md-comp-slider-focus-indicator-color` (`secondary`), and the disabled set
   `--md-comp-slider-disabled-{active-track,inactive-track,handle,active-stop-indicator,inactive-stop-indicator,active-icon,inactive-icon}-color`;
   geometry `--md-comp-slider-track-height`, `--md-comp-slider-handle-height`,
   `--md-comp-slider-track-corner`, `--md-comp-slider-icon-size` (all per `size`
   by default), `--md-comp-slider-handle-width` (`4dp`),
   `--md-comp-slider-pressed-handle-width` (`2dp`), `--md-comp-slider-handle-gap`
   (`6dp`), `--md-comp-slider-track-inside-corner` (`2dp`),
   `--md-comp-slider-stop-indicator-size` (`4dp`), `--md-comp-slider-icon-padding`
   (`10dp`), `--md-comp-slider-value-indicator-spacing` (`4dp`),
   `--md-comp-slider-touch-target-size` (`48dp`),
   `--md-comp-slider-focus-indicator-thickness` (`3dp`); and motion
   `--md-comp-slider-spatial-easing`, `--md-comp-slider-fast-spatial-easing`,
   `--md-comp-slider-effects-easing`, `--md-comp-slider-fast-effects-easing`.
   Every part also has a `data-slot` (`slider`, `slider-track`,
   `slider-active-track`, `slider-inactive-track`, `slider-stop`,
   `slider-end-stop`, `slider-icon`, `slider-thumb`, `slider-handle`,
   `slider-input`, `slider-value-indicator`) and state attributes
   (`data-dragging`, `data-pressed`, `data-orientation`, `data-mode`), or use
   `classNames`.

   **`Card`** has `--md-comp-card-container-color` (per variant:
   `surface-container-low` / `-highest` / `surface`), `--md-comp-card-content-color`
   (`on-surface`), `--md-comp-card-outline-color` (`outline-variant`, outlined) and
   `--md-comp-card-outline-width` (`1px`), `--md-comp-card-container-shape` (`12px`;
   the `shape` prop wins), `--md-comp-card-container-elevation` (resting shadow),
   `--md-comp-card-padding` (`16px`), `--md-comp-card-gap` (`16px`),
   `--md-comp-card-content-gap` (`4px`), `--md-comp-card-actions-gap` (`8px`),
   `--md-comp-card-media-shape` (inset media; default optically round),
   `--md-comp-card-state-layer-color` (`on-surface`),
   `--md-comp-card-focus-indicator-color` (`secondary`),
   `--md-comp-card-focus-indicator-thickness` (`3px`),
   `--md-comp-card-focus-indicator-outline-offset` (`2px`),
   `--md-comp-card-headline-color` / `-subhead-color` / `-supporting-text-color`,
   `--md-comp-card-selected-tint-color` (`secondary`),
   `--md-comp-card-checked-icon-color` (`secondary`),
   `--md-comp-card-checked-icon-check-color` (`on-secondary`),
   `--md-comp-card-checked-icon-size` (`24px`), `--md-comp-card-checked-icon-margin`
   (`8px`), and motion `--md-comp-card-enter-duration` (`120ms`),
   `--md-comp-card-exit-duration` (`150ms`), `--md-comp-card-spatial-duration`
   (`412ms`) and `--md-comp-card-spatial-easing`. Expressive corner steps read
   `--md-sys-shape-corner-large-increased` / `-extra-large-increased` /
   `-extra-extra-large` when your theme defines them (20 / 32 / 48dp otherwise).

   **`Tooltip`** uses Material Web's token names. Plain:
   `--md-comp-plain-tooltip-container-color` (`inverse-surface`),
   `--md-comp-plain-tooltip-supporting-text-color` (`inverse-on-surface`),
   `--md-comp-plain-tooltip-container-shape` (`corner-extra-small`) and
   `--md-comp-plain-tooltip-container-max-width` (`12.5rem`). Rich:
   `--md-comp-rich-tooltip-container-color` (`surface-container`),
   `--md-comp-rich-tooltip-subhead-color` / `-supporting-text-color`
   (`on-surface-variant`), `--md-comp-rich-tooltip-action-label-text-color`
   (`primary`, inline links), `--md-comp-rich-tooltip-container-shape`
   (`corner-medium`), `--md-comp-rich-tooltip-container-elevation` (level 2),
   `--md-comp-rich-tooltip-container-max-width` (`20rem`) and
   `--md-comp-rich-tooltip-action-inset` (`0.75rem`, how far the action row hangs
   out so labels align with the text). Caret: `--md-comp-tooltip-caret-width` /
   `-height` (`1rem` / `0.5rem`). Tooltips render outside their anchor (in
   `<body>` or the open `<dialog>`), so set these on `:root` (or `.dark`) for every
   tooltip, or per tooltip with its `style` prop; an anchor's ancestors don't reach
   them.

   **`RichTooltip`** reads the **same** `--md-comp-rich-tooltip-*` tokens (a theme
   that styles `Tooltip variant="rich"` styles it too): `-container-color`,
   `-container-shape`, `-container-elevation` (overrides the `elevation` level),
   `-container-max-width` (also the `maxWidth` prop), `-subhead-color`,
   `-supporting-text-color`, `-action-label-text-color` (actions **and** their
   hover / focus / pressed state layers, plus inline links) and `-action-inset`;
   the caret uses `--md-comp-tooltip-caret-width` / `-height` (also the `caret={{
width, height }}` prop). Set them on `:root`, on the container, or per tooltip
   with `RichTooltipContent`'s `style` (`contentProps.style` in shorthand). Every
   part also takes `className`.

   **Overlays** (tooltip, rich tooltip and menu today; selects as they land) share
   `--md-comp-overlay-spatial-easing` / `-spatial-duration` (the fast-spatial
   spring, `350ms`), `--md-comp-overlay-effects-easing` / `-effects-duration` (the
   fast-effects spring, `140ms`), `--md-comp-overlay-enter-scale` (`0.8`) and
   `--md-comp-overlay-z-index` (`1500`, only used where the Popover API is
   missing). Set both durations to `0s` to switch overlay motion off.

   **`TextField`** reads `--md-comp-text-field-*` (one prefix for both variants;
   scope with `[data-variant=filled]` / `[data-variant=outlined]` if they should
   differ). Container: `-container-color` (filled `surface-container-highest`,
   outlined `transparent`), `-container-shape` (`corner-extra-small`; a pill like
   `corner-full` works — the notch moves in to clear the curve). Filled indicator:
   `-active-indicator-color` / `-hover-active-indicator-color` /
   `-focus-active-indicator-color`, `-active-indicator-height` (`1px`) /
   `-focus-active-indicator-height` (`2px`). Outline: `-outline-color` /
   `-hover-outline-color` / `-focus-outline-color`, `-outline-width` (`1px`) /
   `-focus-outline-width` (`2px`), `-outline-label-padding` (`0.25rem`). Text:
   `-label-text-color`, `-hover-label-text-color`, `-focus-label-text-color`,
   `-input-text-color`, `-input-text-placeholder-color`, `-input-text-affix-color`,
   `-caret-color`, `-supporting-text-color`. Icons: `-leading-icon-color`,
   `-trailing-icon-color`, `-icon-size` (`1.5rem`). Error: `-error-color`
   (`error`), `-error-hover-color` (`on-error-container`). State layer:
   `-hover-state-layer-color` / `-hover-state-layer-opacity` (filled). Spacing:
   `-leading-space` / `-trailing-space` / `-top-space` / `-bottom-space`
   (`1rem`), `-with-label-top-space` / `-with-label-bottom-space` (`0.5rem`),
   `-icon-text-space` (`1rem`), `-supporting-text-leading-space` /
   `-trailing-space` (`1rem`) / `-top-space` (`0.25rem`). Motion:
   `-spatial-easing` / `-spatial-duration` (fast spatial, `348ms`),
   `-effects-easing` / `-effects-duration` (fast effects, `137ms`),
   `-slow-effects-easing` / `-slow-effects-duration` (`299ms`). Typography comes
   from `--md-sys-typescale-body-large-*` / `-body-small-*`. Every part also has a
   `data-slot` (`text-field`, `-container`, `-label`, `-input`, `-leading-icon`,
   `-trailing`, `-prefix`, `-suffix`, `-supporting`, `-counter`, …) and
   `classNames` reaches each one.

   **`Chip`** reads `--md-comp-chip-*` (one prefix for every variant; scope with
   `[data-variant=filter]` etc. if they should differ). Size: `-container-height`
   (`2rem`), `-icon-size` (`1.125rem`), `-avatar-size` (`1.5rem`),
   `-avatar-shape` (round). Shape: `-container-shape` (`corner-small`, or
   `corner-medium` when Expressive), `-selected-container-shape` (a half-height
   pill), `-pressed-container-shape` (`corner-small`). Color: `-container-color`
   (flat, `transparent`), `-elevated-container-color` (`surface-container-low`),
   `-selected-container-color` (`secondary-container`), `-outline-color`
   (`outline-variant`; MD3 suggests `outline` for 3:1), `-outline-width` (`1px`),
   `-label-text-color`, `-selected-label-text-color`, `-leading-icon-color`,
   `-selected-leading-icon-color`, `-trailing-icon-color`,
   `-selected-trailing-icon-color`. Focus: `-focus-indicator-color`
   (`secondary`), `-focus-indicator-thickness` (`3px`),
   `-focus-indicator-outline-offset` (`2px`). Motion: `-spatial-easing` /
   `-spatial-duration` (fast spatial, `348ms`; `0s` switches the morph off),
   `-effects-easing` (default effects). **`ChipSet`**: `--md-comp-chip-set-gap` /
   `-row-gap` (`0.5rem`). Parts carry `data-slot` (`chip`, `chip-primary`,
   `chip-leading`, `chip-icon`, `chip-check`, `chip-avatar`, `chip-label`,
   `chip-trailing-icon`, `chip-remove`, `chip-set`) and the chip root exposes
   `data-variant`, `data-elevated`, `data-expressive`, `data-leading`.

   **`Tabs`** read `--md-comp-tabs-*` (one prefix for both variants; scope with
   `[data-variant=secondary]` if they should differ). Container:
   `-container-color` (`surface`), `-divider-color` (`outline-variant`),
   `-divider-height` (`1px`), `-container-height` (`3rem`),
   `-stacked-container-height` (`4rem`), `-padding` (`1rem`), `-icon-size`
   (`1.5rem`), `-icon-gap` (`0.5rem`), `-badge-gap` (`0.25rem`),
   `-scrollable-min-width` (`5.625rem`), `-scrollable-edge-padding` (`3.25rem`).
   Indicator: `-indicator-color` (`primary`), `-primary-indicator-height`
   (`0.1875rem`), `-primary-indicator-shape` (`3,3,0,0`), `-primary-indicator-inset`
   (`0.125rem`), `-indicator-min-width` (`1.5rem`), `-secondary-indicator-height`
   (`0.125rem`), `-secondary-indicator-shape` (`0`). Color:
   `-active-label-text-color` (`primary` / secondary `on-surface`),
   `-label-text-color` (`on-surface-variant`), `-hover-label-text-color`
   (`on-surface`), `-active-state-layer-color`, `-state-layer-color`,
   `-pressed-state-layer-color`; icons follow the label color. Focus:
   `-focus-indicator-color` (`secondary`), `-focus-indicator-shape` (`0.5rem`).
   Motion: `-indicator-easing` (the spatial spring), `-indicator-leading-duration`
   (`412ms`), `-indicator-trailing-duration` (`567ms`), `-effects-easing` /
   `-effects-duration` (`212ms`), `-fast-effects-easing` / `-fast-effects-duration`
   (`137ms`), `-panel-slide-distance` (`1.875rem`). Parts carry `data-slot`
   (`tabs`, `tab-list`, `tab-scroller`, `tab-scroll-button`, `tab`, `tab-content`,
   `tab-icon`, `tab-label`, `tab-indicator`, `tab-badge`, `tab-panels`,
   `tab-panel`); tabs expose `data-value`, `data-selected`, `data-stacked`, the list
   `data-variant`, `data-layout`, `data-overflowing`, `data-at-start`,
   `data-at-end`, and `classNames` reaches each part.

   **`Snackbar`** reads `--md-comp-snackbar-*` (MD3's token names): container
   `-container-color` (`inverse-surface`), `-container-shape`
   (`corner-extra-small`), `-container-elevation` (`elevation-3`),
   `-container-max-width` (`37.5rem`), `-container-min-width` (`20rem`, wide
   layouts), `-supporting-text-color` (`inverse-on-surface`); action
   `-action-label-text-color` / `-action-state-layer-color` (`inverse-primary`);
   close `-icon-color` / `-icon-state-layer-color` (`inverse-on-surface`);
   `-focus-indicator-color` (`inverse-primary` on the controls); motion
   `-enter-scale` (`0.8`) plus the shared `--md-comp-overlay-spatial-*` /
   `-effects-*` springs. The host: `--md-comp-snackbar-host-margin` (`0.75rem`),
   `-host-offset` (`0px`), `-host-z-index` (`1600`, `10` when contained). Parts carry
   `data-slot` (`snackbar-host`, `snackbar-stack`, `snackbar-item`,
   `snackbar-swipe`, `snackbar`, `snackbar-supporting-text`, `snackbar-actions`,
   `snackbar-action`, `snackbar-dismiss-action`, `snackbar-announcer`); the surface
   exposes `data-layout` (`inline` / `stacked`) and `data-dismissible`, items
   `data-state` (`open` / `closed`) and `data-swiped`, the host `data-side` /
   `data-full-width`.

   **`List`** reads `--md-comp-list-*`: rows `-item-container-color`
   (`transparent`), `-item-segmented-container-color` (`surface-container`),
   `-item-container-shape` (`corner-extra-small`), `-item-hovered-` /
   `-focused-` / `-pressed-` / `-selected-container-shape` (12 / 16 / 16 / 16dp),
   `-container-shape` (segmented outer corners, `corner-large`), `-segmented-gap`
   (`0.125rem`), `-item-selected-container-color` (`secondary-container`),
   `-item-selected-content-color` (`on-secondary-container`),
   `-item-selected-disabled-container-color`, `-item-disabled-content-color`,
   `-item-state-layer-color` (`on-surface`), `-item-focus-indicator-color`
   (`secondary`) / `-thickness` (`3px`), `-item-label-text-color`,
   `-item-supporting-text-color`, `-item-overline-color`,
   `-item-leading-icon-color`, `-item-trailing-icon-color`,
   `-item-trailing-supporting-text-color`, sizes `-item-leading-space` /
   `-trailing-space` (`1rem`), `-item-between-space` (`0.75rem`), `-item-top-` /
   `-bottom-space` (`0.625rem`), `-item-one-` / `-two-` /
   `-three-line-container-height`, `-item-leading-icon-size` /
   `-trailing-icon-size` / `-icon-size` (`1.25rem`), avatar `-item-leading-avatar-
   size` / `-shape` / `-color` / `-label-color`, `-item-leading-image-size` /
   `-shape`, video `-item-small-` / `-large-leading-video-width` / `-height`,
   `-item-dragged-container-elevation` (`elevation-4`); reorder
   `-reorder-item-container-color` (`tertiary-container`), `-reorder-item-
   content-color`, `-reorder-item-state-layer-color`, `-reorder-item-shape`,
   `-reorder-drop-zone-color` (`surface-container-low`); expand
   `-expand-collapsed-` / `-expanded-trailing-icon-container-color`, `-icon-
   color`, `-expand-trailing-icon-container-size` (`2rem`), `-expand-expanded-
   list-item-container-color` (`surface`); dividers `-divider-leading-space` /
   `-trailing-space` (plus the shared `--md-comp-divider-*`); motion
   `-spatial-easing` / `-duration` (fast spatial), `-effects-easing` /
   `-duration`, `-fast-effects-easing`. Parts carry `data-slot` (`list`,
   `list-item`, `list-item-content`, `list-item-leading`, `list-item-text`,
   `list-item-overline`, `list-item-headline`, `list-item-supporting-text`,
   `list-item-trailing`, `list-item-trailing-supporting-text`,
   `list-item-control`, `list-item-expandable`, `list-item-details`,
   `list-item-group`, `list-item-expand-icon`, `list-item-icon`,
   `list-item-avatar`, `list-item-image`, `list-item-video`,
   `list-item-drag-handle`, `list-divider`); rows expose `data-kind` (`text` /
   `action` / `control` / `expandable`), `data-lines`, `data-selected`,
   `data-disabled`, `data-dragged`, `data-interactive`; the list `data-variant`,
   `data-selection-mode`, `data-reordering`.

   **`Menu`** reads `--md-comp-menu-*`: container `-container-color`,
   `-container-shape` (16dp), `-inactive-container-shape` (8dp),
   `-container-elevation`, `-group-shape` (8dp), `-group-padding` (2dp), `-gap`
   (2dp); items `-item-height` (44dp), `-item-inset` (4dp), `-item-gap` (2dp),
   `-item-leading-space` / `-item-trailing-space` (12dp), `-item-top-space`
   (8dp), `-item-between-space` (8dp touch / 12dp fine pointer),
   `-item-trailing-gap` (8dp), `-item-icon-size` (20dp), `-item-min-width` /
   `-item-max-width` (112 / 280dp), `-item-shape` (4dp),
   `-item-first-child-shape` / `-item-last-child-shape` / `-item-selected-shape`
   (12dp), `-item-container-color`, `-item-label-text-color`,
   `-item-leading-icon-color`, `-item-trailing-icon-color`,
   `-item-supporting-text-color`, `-item-trailing-supporting-text-color`,
   `-item-state-layer-color`, `-item-selected-container-color`,
   `-item-selected-content-color`, `-item-disabled-content-color`,
   `-item-focus-indicator-color` / `-thickness`; labels `-label-height` (32dp),
   `-label-text-color`; dividers `-divider-color`, `-divider-thickness`,
   `-divider-inset` (12dp), `-divider-space` (2dp); motion `-enter-scale`,
   `-spatial-easing` / `-duration`, `-effects-easing` / `-duration` (the popup
   also reads `--md-comp-overlay-*`). Color tokens override both `variant`s.
   Parts carry `data-slot` (`menu-trigger`, `context-menu-trigger`,
   `menu-content`, `menu-sub-content`, `menu-item`, `menu-checkbox-item`,
   `menu-radio-item`, `menu-sub-trigger`, `menu-radio-group`, `menu-group`,
   `menu-label`, `menu-divider`, `menu-item-leading`, `menu-item-icon`,
   `menu-item-selected-icon`, `menu-item-text`, `menu-item-label`,
   `menu-item-supporting-text`, `menu-item-trailing`, `menu-item-trailing-text`,
   `menu-item-trailing-icon`); popups expose `data-presence` (`open` /
   `closed`), `data-variant`, `data-layout`, `data-density`, `data-side`,
   `data-align`, `data-visited`; items `data-leading` (`icon` / `check` /
   `none`), `data-highlighted`, `data-state`, `data-selected`, `data-disabled`;
   segment groups `data-segmented`.

   **`Dialog`** reads `--md-comp-dialog-*`: container `-container-color`
   (`surface-container-high`), `-container-shape` (28dp), `-container-elevation`
   (level 3), `-container-min-width` / `-container-max-width` (280 / 560dp),
   `-container-padding` (24dp) / `-compact-container-padding` (20dp),
   `-body-actions-space` (24dp) / `-compact-body-actions-space` (16dp),
   `-edge-margin` (24dp) / `-positioned-edge-margin` (56dp); text
   `-headline-color`, `-supporting-text-color`; `-icon-color` / `-icon-size`;
   scrim `-scrim-color` / `-scrim-opacity` (32%); full-screen
   `-full-screen-container-color` (`surface`) / `-container-shape`,
   `-full-screen-header-height` (56dp), `-full-screen-header-container-color`,
   `-full-screen-header-on-scroll-container-color` (`surface-container`),
   `-full-screen-header-icon-color`, `-full-screen-headline-color`,
   `-full-screen-action-bar-height` (56dp) / `-container-color`; motion
   `-spatial-easing` / `-duration`, `-effects-easing` / `-duration`,
   `-scrim-easing` / `-duration`, `-exit-easing` / `-duration`, `-enter-offset`
   (50px), `-enter-height` (35%), `-full-screen-enter-offset` (56dp). Dividers
   read `--md-comp-divider-*`, actions `--md-comp-button-*`. Parts carry
   `data-slot` (`dialog-trigger`, `dialog`, `dialog-scrim`, `dialog-surface`,
   `dialog-container`, `dialog-icon`, `dialog-headline`, `dialog-header`,
   `dialog-body-wrapper`, `dialog-body`, `dialog-divider`,
   `dialog-supporting-text`, `dialog-actions`, `dialog-action`, `dialog-close`,
   `dialog-close-button`, `dialog-form`); the `<dialog>` exposes `data-state`
   (`open` / `closed`), `data-layout`, `data-position`; the surface
   `data-layout`, `data-density`; the body wrapper `data-scrollable`,
   `data-overflow-top`, `data-overflow-bottom`; the trigger `data-state`.

   **`NavigationBar`** reads `--md-comp-nav-bar-*`: `-container-color`
   (`surface-container`), `-container-height` (64dp), `-container-shape`,
   `-container-shadow`, `-z-index` (fixed / sticky); items
   `-active-indicator-color` (`secondary-container`), `-active-indicator-shape`
   (full), `-active-icon-color` / `-inactive-icon-color`,
   `-active-label-text-color` (`secondary`, below the icon) /
   `-active-label-text-color-inside` (`on-secondary-container`, inside the
   indicator) / `-inactive-label-text-color`, `-active-` / `-inactive-state-layer-color`,
   `-focus-color`. **`NavigationRail`** reads the same item tokens under
   `--md-comp-nav-rail-*`, plus `-container-color` (`surface`),
   `-collapsed-container-width` (96dp), `-expanded-container-width` (fallback
   220dp before measuring), `-modal-container-color` (`surface-container`),
   `-modal-container-shape` (corner-large), `-scrim-color` / `-scrim-opacity`
   (32%), `-divider-color`, `-top-space` (44dp), `-header-space` (40dp),
   `-bottom-space`, `-section-header-color`. Motion for both:
   `--md-comp-nav-spatial-easing` / `-duration` (default spatial, 412ms),
   `--md-comp-nav-fast-spatial-easing` / `-duration` (modal, 348ms),
   `--md-comp-nav-effects-easing` / `-duration`. Badges read
   `--md-comp-badge-*`, the rail FAB `--md-comp-fab-*`. Parts carry `data-slot`
   (`nav-bar`, `nav-bar-list`, `nav-bar-item`, `nav-rail`, `nav-rail-layer`,
   `nav-rail-scrim`, `nav-rail-container`, `nav-rail-header`, `nav-rail-list`,
   `nav-rail-item`, `nav-rail-section`, `nav-rail-section-label`,
   `nav-rail-menu`, `nav-rail-menu-button`, and per item `nav-item`,
   `nav-item-frame`, `nav-item-track`, `nav-item-indicator`, `nav-item-icon`,
   `nav-item-badge`, `nav-item-label`, `nav-item-trailing-badge`,
   `nav-item-top-label`); items expose `data-selected` / `data-disabled`, the
   rail `data-expanded` / `data-open` / `data-modal` / `data-hidden`, a
   scrolled-away bar `data-scroll-hidden`.

3. **`className`** (cva + `cn` merge) for one-off overrides.

## Accessibility & rendering

`Button` follows the
[WAI-ARIA APG button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/):

- Renders a **native `<button>`** — role `button` + Space/Enter activation for
  free. Defaults to **`type="button"`** so it never submits a form by accident
  (pass `type="submit"` when you want that).
- **Accessible name** comes from your text content. For an **icon-only** button
  (no visible text) you **must** pass `aria-label`.
- `disabled` and `loading` are conveyed to assistive tech (`disabled` /
  `aria-busy`); a **loading** button is non-actionable by mouse **and** keyboard,
  yet keeps its color + spinner.
- **Toggle** — pass `selected` to make it a toggle: it reflects `aria-pressed`,
  morphs round→square, fills `outlined` with inverse-surface, and swaps the leading
  icon to `selectedIcon`. Keep the label constant when `selected` flips (per the
  APG); omit `selected` for a plain button (no `aria-pressed`).
- Other `aria-*` flow through `{...props}`: `aria-haspopup` / `aria-expanded` (menu
  / disclosure), `aria-controls`, `aria-describedby`, `aria-label` /
  `aria-labelledby`.
- **`asChild`** renders _your_ element via Radix `Slot`. Pass a natively
  interactive element (`<a href>`, `<button>`); a non-interactive element
  (`<div>`) needs `role="button"`, `tabIndex={0}`, and Enter/Space handling **you**
  add — prefer a native element.

**Rendering:** the module has **no `"use client"`**, so `Button` renders as a
**React Server Component** in Next App Router (and works in Pages Router / Vite /
webpack). Static buttons and `asChild` links need no client JS; only the press
**ripple** is a tiny `"use client"` island that hydrates on the client.

`IconButton` follows the same APG button pattern and shares the rendering model
(Server Component, ripple island). Two icon-only specifics:

- **`aria-label` is required** — there is no text to name it. Without it the button
  has no accessible name.
- **Toggle** — when you pass `selected`, it becomes a toggle: it reflects
  `aria-pressed`, morphs round→square, and swaps to `selectedIcon`. **Keep the
  `aria-label` constant** across the toggle (per the APG); omit `selected` for a
  plain, non-toggle icon button (no `aria-pressed`).

`ButtonGroup` is a **`role="group"`** container (give it an `aria-label`). It's a
pure **Server Component** — a layout that spaces/shapes its children and owns no
state; each child keeps its own role + `aria-pressed`. Children stay individual Tab
stops (no roving focus). `asChild` forwards the group styles + role onto your
element.

`Fab` follows the APG button pattern too (native `<button>`, Tab to focus,
Enter / Space to activate, `type="button"` by default), plus MD3's FAB guidance:

- **Name the action.** An icon-only FAB has no text, so pass `aria-label`
  describing what it does ("Compose new message"), or wrap it in a
  `<Tooltip content="Compose" relationship="label">`, which MD3 recommends on
  the web anyway (a tooltip on hover and focus). An extended FAB is named by its
  `label`; if you add an `aria-label`, start it with the label's first word.
- **The name never changes on collapse.** The label folds away visually but
  stays in the DOM, so a collapsed extended FAB is still announced by its label.
  The icon is `aria-hidden`.
- **Hide, don't disable.** MD3: if the action isn't available, the FAB
  shouldn't appear. `visible={false}` makes it `inert` (out of the tab order and
  accessibility tree). `disabled` still works but isn't part of the spec.
- **Focus order and placement.** Place it early in the focus order, and don't
  let a floating FAB completely cover another control's focus indicator.
- Focus shows MD3's 3dp `secondary` indicator, 2dp outside the container;
  forced-colors mode draws a `ButtonText` border; under
  `prefers-reduced-motion` spatial motion is instant (fades remain).

**Rendering:** `Fab` has **no `"use client"`** and renders as a **Server
Component**. Size, expansion, the responsive breakpoints, show/hide and the
entrance are all CSS. Its client islands are the shared press ripple and a tiny
label island that measures the label so its width can spring (without JS the
label still shows and collapses, just without the width animation).

`LoadingIndicator`, `LinearProgress` and `CircularProgress` render
**`role="progressbar"`**:

- **Name what's loading.** Pass `aria-label` or `aria-labelledby`, such as "Loading
  news article". The fallback name is a generic "Loading".
- `aria-valuenow` / `aria-valuemin` / `aria-valuemax` are set when determinate and
  omitted when indeterminate, which is what announces it as indeterminate. Pass
  `aria-valuetext` for a friendlier reading.
- **Contrast.** The active indicator needs 3:1 against what's behind it. Inside
  another component, use `color="inherit"`, and remove `CircularProgress`'s track.
- **`prefers-reduced-motion`** is honored live: morphs, travelling waves and
  rotation stop. Indeterminate indicators hold still and pulse their opacity
  instead, so they still read as active. Determinate ones jump straight to their
  value.
- Pull-to-refresh can't be accessible by swiping alone, so also offer a single-pointer
  refresh control, such as a button in the app bar.

**Rendering:** all three are **client components** (`"use client"`), because they
draw every frame. They still work when imported from a Server Component, and the
server sends a first frame at the final size, so nothing shifts on hydration. One
shared `requestAnimationFrame` loop drives every instance and stops when nothing
moves; instances that are off-screen pause and pick up where they left off. Frames
go straight to the SVG nodes, so animation never re-renders React.

`Divider` follows MD3, which treats dividers as **decorative**, and the WAI-ARIA
`separator` role:

- **Decorative by default** (`role="none"`): most dividers, between list rows or
  inside a card, only repeat grouping the markup already gives. A label stays
  readable as plain text; the lines are pseudo-elements that assistive tech never
  sees.
- **`decorative={false}`** exposes a separator. A plain horizontal one renders a
  native **`<hr>`** (implicit `separator` role and orientation). Vertical, labelled
  and `asChild` ones get `role="separator"`, plus `aria-orientation="vertical"`
  when vertical. A separator's children are presentational, so a string label is
  copied to `aria-label`. Use it for a topic change in prose, or between groups in
  a `role="menu"` (`<Divider asChild decorative={false}><li /></Divider>`).
- **Valid markup:** inside `<ul>` / `<ol>` / `role="menu"`, use `asChild` with an
  `<li>` rather than a bare `<div>` or `<hr>`.
- **Contrast:** MD3 sets no minimum for decorative dividers. If a divider is the
  only thing conveying a boundary that matters, use `outline` (3:1) through
  `--md-comp-divider-color`.
- **High contrast:** the line is a border, so it stays visible under
  `forced-colors: active`.
- It is never focusable. A draggable pane splitter is a different pattern (the APG
  window splitter).

**Rendering:** `Divider` is a pure **Server Component** with no `"use client"` and
no client island. It sends no JavaScript to the browser.

`Badge` follows MD3's badge accessibility guidance: it's read **after** its
destination, a count reads its number, and a dot reads "New notification".

- **The visible glyphs are `aria-hidden`.** Otherwise a screen reader would read
  `999+` as "nine nine nine plus". A visually hidden span carries the full value
  (`"1500"`, `"New"`) or "New notification" for a dot. It's plain text, with no
  role and no live region, so it becomes part of whatever contains it.
- **When the anchor has an `aria-label`** (icon-only buttons), the label replaces
  the content, badge included. Point the button's `aria-describedby` at the
  badge's `id` ("Inbox, button, 12"), or put the count in the label.
- **When the destination has visible text after the icon** (navigation bars,
  rails, drawers), DOM order would read the count first. Put the count in the
  destination's `aria-label` (`"Inbox, 12 new"`) and pass `label=""` to make the
  badge decorative.
- **Localize** `label` for non-English apps; `locale` only changes the digits.
- `invisible`, and a hidden `0`, remove the badge from the accessibility tree.
- **Changes aren't announced.** A badge is not a live region; announce important
  arrivals through your own `role="status"` region.
- **Contrast:** the default `error` / `on-error` pair meets MD3's 3:1. Keep any
  custom pair at 3:1 or better.
- **High contrast:** under `forced-colors: active` the badge opts out of the forced
  palette and paints itself `CanvasText` / `Canvas`, so the dot never disappears.
- It is never focusable and ignores the pointer when anchored (`pointer-events:
none`), so clicks and hovers reach the anchor.

**Rendering:** `Badge` is a pure **Server Component** with no `"use client"` and no
client island. All motion is CSS: `@starting-style` for the entrance, transitions
on spring `linear()` easings for morphs, and a label keyed by its text so a new
count re-plays its pop. Browsers without `@starting-style` just show the badge.
Digits never depend on the runtime's default locale, so server and client output
always match.

`Checkbox` follows the
[WAI-ARIA APG checkbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)
on a **native `<input type="checkbox">`**:

- **Role, focus and keys are native:** role `checkbox`, Tab to focus, **Space**
  to toggle. The input is invisible but covers the 48dp touch target, so it gets
  every click and tap; it also takes part in forms (`name`/`value`, `required`,
  `form`, reset, autofill) and constraint validation.
- **Mixed state** uses the native `indeterminate` property, which browsers expose
  as `aria-checked="mixed"`. Per ARIA in HTML, `aria-checked` is never set on the
  native input. The dash is server-rendered from the prop, and a small client
  island sets the property after hydration.
- **Naming:** `label` wraps the box in a `<label>` (implicit association, so the
  text is the name and is clickable). Without it, pass `aria-label`,
  `aria-labelledby` or point a `<label htmlFor>` at the input's `id`.
  `supportingText` becomes the description (`aria-describedby`, merged with yours).
- **Error** sets `aria-invalid="true"`; announce _why_ in `supportingText`.
- **Disabled** uses the native attribute (or a disabled `<fieldset>`), so it
  leaves the tab order and can't be toggled.
- **Parent/child:** for a tri-state parent, follow the APG: checked when all
  children are, `indeterminate` when some are; activating it checks all children
  (or clears them when all are checked). Point `aria-controls` at the children.
- **Visible focus:** MD3's 3dp `secondary` indicator, 2dp outside the state layer,
  on `:focus-visible` only.
- **High contrast:** under `forced-colors: active` it paints itself with system
  colors (`CanvasText` / `Canvas`, `GrayText` when disabled, a `Highlight` focus
  ring) instead of losing its fill.

**Rendering:** `Checkbox` is a **Server Component** (no `"use client"`; its
`useId` is a hook React supports in Server Components). Its client parts are
islands: the centred press ripple (shared with the button family) and, only when
you pass `indeterminate`, the island that syncs `input.indeterminate`. An
uncontrolled checkbox needs no JavaScript at all.

`Radio` / `RadioGroup` follow the
[WAI-ARIA APG radio group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/)
and MD3's radio accessibility spec through **native radios**:

- **Keys are the browser's own**, which is exactly the MD3 contract: one Tab stop
  per group — the selected radio, or the first (Tab) / last (Shift+Tab) when none
  is; **arrow keys move focus and selection together** and wrap; Space selects the
  focused radio. In RTL the horizontal arrows mirror.
- **Group semantics:** `RadioGroup` is a `<fieldset role="radiogroup">` (a role ARIA
  in HTML permits on `fieldset`), labelled by its `<legend>` via `aria-labelledby`,
  described by `supportingText`, with `aria-required` / `aria-invalid` when set.
  Without `RadioGroup`, give same-`name` radios a container with
  `role="radiogroup"` + a name, or a `<fieldset>` + `<legend>`.
- **Naming:** `label` wraps the radio in a `<label>` (the text is the name and is
  clickable). Without it, pass `aria-label`, `aria-labelledby` or a `<label htmlFor>`.
  Screen readers still announce "1 of 3" — the input is a real radio.
- **Never `aria-checked`** on the native input (ARIA in HTML); `:checked` is
  exposed natively.
- **Disabled** uses the native attribute or the group's `<fieldset disabled>`, so it
  leaves the tab order and the arrow-key cycle.
- **Visible focus:** MD3's 3dp `secondary` indicator on `:focus-visible` only.
  **High contrast:** under `forced-colors` it paints `CanvasText` (`GrayText` when
  disabled) with a `Highlight` focus ring.

**Rendering:** `Radio` is a **Server Component** (no `"use client"`). Its client
parts are islands: the centred press ripple and the native `<input>` itself, which
reads the optional `RadioGroup` context. Client islands are still server-rendered,
so the group's name and selection are in the first HTML paint. `RadioGroup` is a
**client component** (it provides that context) and is also server-rendered; its
visual defaults (`color`, `labelPosition`, `error`, `disabled`) reach the radios
through CSS, not context.

`Switch` follows the
[WAI-ARIA APG switch pattern](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) and
MD3's switch accessibility spec:

- **Role and state:** a native checkbox with `role="switch"`, so screen readers
  announce the label, "switch" and "on" / "off" from the native `checked` state.
  It **never sets `aria-checked`**: APG says an HTML checkbox uses `checked`
  instead.
- **Keyboard:** Tab focuses it; **Space or Enter** toggles it. MD3 requires both,
  and APG makes Enter optional. Enter doesn't submit the surrounding form. Holding
  Space shows the 28dp pressed handle.
- **Naming:** `label` wraps the switch in a `<label>` (the text names it and
  toggles it). Without `label`, pass `aria-label`, `aria-labelledby` or a `<label
htmlFor>`. **Don't change the name when the state changes** (APG). When the
  visible text is ambiguous, make it more descriptive: write "Photo album access",
  not "Photo album". Group related switches in a `<fieldset>` + `<legend>`.
- **Touch target:** 48dp tall (52dp wide), the MD3 minimum. MD3 advises against
  shrinking it by default.
- **Disabled** uses the native attribute or an ancestor `<fieldset disabled>`, so it
  leaves the tab order and ignores presses and drags.
- **Visible focus:** MD3's 3dp `secondary` indicator around the track, on
  `:focus-visible` only. **High contrast:** under `forced-colors` it paints
  `Canvas` / `CanvasText` pairs (`GrayText` when disabled) with a `Highlight`
  focus ring, so the state never depends on a color that the system palette would
  erase.

**Rendering:** `Switch` is a **Server Component** (no `"use client"`). Its client
parts are islands: the press ripple, centred on and travelling with the handle, and
an interaction island that adds Enter, touch and keyboard press feedback, and
dragging. Without JavaScript, click, tap and Space still toggle and animate it.

`Slider` follows the
[WAI-ARIA APG slider pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/)
and `RangeSlider` the
[multi-thumb slider](https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/),
plus MD3's slider accessibility spec:

- **A native range input per handle.** Screen readers announce the name,
  "slider" and the value (or `aria-valuetext` from `format` /
  `getAriaValueText`); iOS VoiceOver and Android TalkBack can **swipe to
  adjust**, which custom `role="slider"` widgets can't offer on mobile. The
  input's focus outline covers the handle.
- **Keyboard:** Tab lands on the handle (MD3: "initial focus lands directly on
  the handle"). ←/→ and ↑/↓ change by one step (or one stop), following the
  screen in RTL, vertical and `inverted`; **Page Up / Page Down**, **Shift +
  arrows** and **Space + arrows** (MD3) by the large step; **Home / End** to the
  ends. A range slider's handles are separate Tab stops; each one's `min` / `max`
  is bounded by the other.
- **Naming:** name it like its visible text — `aria-label`, `aria-labelledby`, or
  `<label htmlFor={id}>`. Range handles get `thumbLabels` ("Minimum price" /
  "Maximum price") and the group gets `aria-label` / `aria-labelledby`.
- **Contrast:** the end stop gives the inactive track's end a 3:1 anchor; drop it
  (`endStops={false}`) only when the track already has that contrast, or put
  icons / icon buttons (with the button role) outside the track instead.
- **Visible value:** the value indicator appears on press and keyboard focus; for
  a persistent value, add a text field next to the slider (kept in sync) and let
  Tab move to it.
- **Disabled** uses the native attribute (or an ancestor `<fieldset disabled>`):
  out of the tab order, no pointer. **High contrast:** forced-colors maps the
  tracks and handle to `Highlight` / `GrayText`.

**Rendering:** `Slider` and `RangeSlider` are **client components** (`"use
client"`): they track drags, measure the track and update the value live. They
still **server-render** with every handle, segment and stop in place (positions
are CSS `calc()` from the value), so the first paint is exact; dragging starts once
it hydrates. Pass `format` as `Intl.NumberFormatOptions` (not a function) and
`icon` as a node when rendering from a Server Component.

`Card` follows MD3's card accessibility spec. There is no APG "card" pattern,
so it uses the established block-link technique (Heydon Pickering's _Inclusive
Components_, Adrian Roselli's block links):

- **Two kinds of card.** A **container** card has no role and no tab stop; Tab
  visits each of its controls in reading order before the next card. A **directly
  actionable** card is one tab stop with the `link` or `button` role; Space / Enter
  activates it.
- **Don't wrap a rich card in `<a>` / `<button>`.** The whole card becomes one long
  accessible name, headings stop being headings (inside a button they're invalid),
  and nested controls become unreachable. For a clickable card with real content,
  use **`CardPrimaryAction`**: the link's name is its own text, the card's
  heading, list and image semantics survive, and secondary controls stay
  separately clickable and focusable. The card's hover, pressed and focus states
  follow the action through CSS (`:has()`); the focus indicator is drawn on the
  card. Trade-off: text under the overlay can't be drag-selected.
- **Controls inside a stretched card** must be positioned to sit above the overlay.
  Every `@chatool/ui` control already is, and inline links in
  `CardSubhead` / `CardSupportingText` are lifted automatically. Give your own
  controls `relative`, and don't make wrappers between the card and the
  `CardPrimaryAction` positioned (that would shrink the clickable area to them).
- **Headings and order.** `CardHeadline` is an `<h3>` by default; choose the level
  that fits the page (`asChild`), or a non-heading in very long lists. MD3's
  reading order is heading → image → body → actions: keep that DOM order and use
  `CardMedia placement="first"` to show the image on top.
- **Collections** are lists: `<ul>` + `<Card asChild><li>`, so screen readers
  announce the count. Decorative images take `alt=""`; images that carry
  information need real alt text.
- **Selection** is semantic only through real controls: `aria-pressed` (a
  `selected` `<button>` card or toggle `CardPrimaryAction`) or a native
  checkbox / radio in a `<label>` card (arrow keys, forms and `required` all work).
  The check icon is `aria-hidden`.
- **Disabled:** native on `<button>` cards, `aria-disabled` on other actionable
  cards (for a link card, prefer dropping `href`), `inert` on container cards.
- **Drag & swipe** need a single-pointer alternative (MD3), e.g. "Move up / down /
  Delete" in a menu.
- **High contrast:** every variant keeps a 1px boundary that `forced-colors`
  repaints, so even elevated / filled cards stay outlined. The focus indicator
  uses `Highlight`.

**Rendering:** `Card` and all its parts are **Server Components** (no
`"use client"`). Every state is CSS: attributes, `:hover`, `:active`,
`:focus-visible`, `:checked` and `:has()`. So a `<label>` + radio card selects,
animates and submits **before hydration**. The only client piece is the shared
press-ripple island, rendered for actionable cards and inside `CardPrimaryAction`.

`Tooltip` follows the [APG tooltip pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/),
MD3's tooltip accessibility spec and WCAG 1.4.13 (content on hover or focus):

- **Role and relationship.** The surface is `role="tooltip"`. By default it
  **describes** its anchor: string content goes into a hidden node that the anchor
  references with `aria-describedby` from the first render, so screen readers
  (including touch ones, which never hover) read it on focus without the tooltip
  opening. Rich content is referenced while it's open. `relationship="label"`
  makes the text the anchor's **name** (`aria-label`) instead. A description that
  only repeats the anchor's own `aria-label` is skipped.
- **Interactive tooltips** (`actions`, `persistent`, or `interactive`) are a
  non-modal `role="dialog"` named by the subhead (or the text) and described by
  the text; the anchor gets `aria-haspopup="dialog"`, `aria-expanded` and
  `aria-controls`. **Tab** from the anchor moves into the tooltip, Tab from its
  last control continues to whatever follows the anchor, Shift+Tab returns to the
  anchor. Focus is never trapped (MD3). Closing with focus inside returns it to
  the anchor.
- **Keyboard.** Focus shows a transient tooltip at once; **Escape** dismisses it
  without moving focus (one Escape closes one layer, so a tooltip inside a
  `<dialog>` closes before the dialog); blur hides it. Persistent tooltips open
  with Enter / Space on the anchor like any click.
- **Hoverable and persistent (WCAG 1.4.13).** The pointer can move from the anchor
  onto the tooltip (a bridge spans the gap) and it stays; it lingers 1.5s after
  the pointer leaves, and never closes from under keyboard focus.
- **Touch.** A long-press shows it without activating the anchor; on links the
  native context menu still wins. iOS's long-press callout is disabled on anchors.
- **High contrast:** under `forced-colors` the surface keeps a `CanvasText`
  outline and the caret stays visible.

What **you** are responsible for: an anchor that is **focusable** (a button,
link or input — wrap plain text in a `<button>` if it needs a tooltip); a name
for icon-only anchors (`aria-label`, or `relationship="label"`); never putting
essential information or the only way to do something in a tooltip; a subhead for
tooltips that open on their own (`defaultOpen`).

**Rendering:** `Tooltip` is a **client component** (it holds the open state),
but you can use it straight from a Server Component: the anchor and content you
pass are still server-rendered, and its ARIA (`aria-label` /
`aria-describedby`) is in the first HTML. The tooltip itself mounts only while
it's shown. `TooltipAction` is a server-safe `Button`.

`RichTooltip` follows the same contract (APG tooltip pattern, MDC's rich-tooltip
ARIA, MD3's tooltip accessibility spec, WCAG 1.4.13), adapted to its parts:

- **Tooltip or dialog.** Without controls it's `role="tooltip"` and **describes**
  its trigger (`aria-describedby`); plain-string shorthand text (subhead + text) is
  mirrored into a hidden node from the first render, so touch screen readers that
  never hover still hear it. With controls (actions, links, form controls, or a
  `click` / `manual` trigger) it's a **non-modal `dialog`** labelled by the subhead
  (else the text) and described by the text; the trigger gets
  `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls`. Controls are
  detected statically (so the trigger's ARIA is right before the first open) and
  again at runtime (links rendered by your own components); `interactive`
  overrides both.
- **Focus order (MD3):** trigger → inline links → text buttons. Tab from the
  trigger moves in, Tab past the last control continues after the trigger,
  Shift+Tab returns to it; focus is **never trapped**. An action (or
  `useRichTooltip().dismiss()`) returns focus to the trigger. Enter / Space
  activate the focused control (MD3 keyboard table); Escape closes one layer.
- **Announcements.** A tooltip that appears without the user asking at its
  trigger (page load, code, click, long-press) is read out through a polite live
  region (subhead + text), as Compose does with its live-region popup;
  hover / focus opens stay silent because the trigger already describes it.
  `announce` tunes or disables this.
- **Async actions** show the button's spinner (`aria-busy`) and hold the tooltip
  open, so it never disappears mid-task under a wandering pointer or focus.

Your part is the same as for `Tooltip`: a focusable trigger, a name for icon-only
triggers, a subhead for tooltips that open on their own, and nothing essential
hidden in a tooltip. **Rendering:** a client component (it holds the open state
and the parts' context) that renders no element of its own; use it straight from
Server Components. Function props (`onClick`, `onOpenChange`, `state`) need a
client component of yours, as usual.

`TextField` has no APG pattern of its own — the **native** `<input>` /
`<textarea>` is the contract, with MD3's text-field accessibility spec on top:

- **Name.** The label is a real `<label for>` (inside or above the container), so
  clicking it focuses the field and screen readers read it, asterisk included
  (MD3). No visible label → pass `aria-label` / `aria-labelledby`. A lone-space
  `placeholder` is always rendered (CSS uses `:placeholder-shown` to detect an
  empty field); it isn't announced.
- **Description.** `aria-describedby` lists, in order: your own ids, the prefix,
  the suffix, the supporting / error text and the counter ("5 of 20
  characters"; the visible `5/20` is hidden from AT). Hidden parts (the inactive
  supporting / error text) are skipped automatically.
- **Errors.** `error` sets `aria-invalid="true"`; `errorText` is announced
  (`role="alert"`) when `error` turns on, and read as the description after.
  Native constraint failures (`required`, `type`, `pattern`, …) are exposed by
  the browser itself and shown with MD3 error styling after interaction
  (`:user-invalid`). The error icon (`role="img"`, "Error") is a second,
  non-color cue — MD3 strongly recommends it.
- **Keyboard.** Tab focuses the field (disabled fields are skipped; read-only
  ones stay focusable). The clear button is out of the Tab order — **Escape**
  clears instead (and is `preventDefault`ed so an enclosing `<dialog>` stays
  open). The password toggle is a real button, named "Show password" / "Hide
  password" (the name changes, so it has no `aria-pressed`).
- **Pointer.** A press anywhere on the container (padding, decorative icons, the
  prefix) focuses the field, caret at the end. Icon buttons in it keep working.
- **High contrast.** Indicator and outline are borders, so `forced-colors` keeps
  them (2dp when focused); disabled parts turn `GrayText`.

What **you** are responsible for: a label (or `aria-label`) on every field; a
spoken form for symbolic prefixes (`<span aria-hidden>$</span><span
className="sr-only">US dollars</span>`); names for any icon buttons you pass;
explaining the asterisk once; error text that says how to fix the problem.

**Rendering:** `TextField` is a **Server Component** (no `"use client"`). Every
state is CSS on the native control — `:focus-within`, `:placeholder-shown`,
`:autofill`, `:disabled`, `[aria-invalid]`, `:user-invalid` — so an uncontrolled
field floats its label, validates, animates and submits **before hydration**.
One client island (`text-field-interaction`) adds click-to-focus, clear /
Escape, the password toggle, the live counter for uncontrolled fields and an
auto-grow fallback where `field-sizing: content` isn't supported; the built-in
icon buttons bring the shared ripple island. Controlled use (`value` +
`onChange`) works from any client component.

`Chip` follows MD3's chips accessibility spec on native elements:

- **Roles & names.** The primary action is a native `<button type="button">`
  (or `<a href>` / your `asChild` element) named by the label; icons, avatars and
  the checkmark are `aria-hidden` (MD3: "hide image"). Filter chips — and input
  chips that select — are toggle buttons (`aria-pressed`), like Material Web's
  and Compose's selectable chips. The remove action is a separate `<button>`
  named "Remove {label}" (`aria-labelledby` = a hidden "Remove" + the label; pass
  `removeLabel` to localize). A `removeOnly` chip is one button (MD3: "the entire
  chip and icon are one focusable element").
- **Keyboard** (MD3 table + Material Web). Tab reaches the chip (or the set);
  Space / Enter activate, select or deselect; ←/→ move between a chip's primary
  and remove actions and, inside a `ChipSet`, on to the neighbouring chips
  (wrap-around, mirrored in RTL), Home / End jump to the ends; **Backspace /
  Delete remove the focused chip** and focus moves to the next chip (or the
  previous one), even if your app animates the chip out first. Disabled chips
  are skipped; `softDisabled` chips stay focusable (`aria-disabled`).
- **Targets.** 48dp minimum for the chip and for the remove action, beyond the
  32dp container. `ChipSet` keeps 8dp between chips.
- **State.** Loading is `aria-busy`; selection is never color-only (the
  checkmark, or `aria-pressed` for assistive tech). In Windows High Contrast the
  outline, focus ring and disabled state are system colors.

`ChipSet` is a `role="toolbar"` (APG): one Tab stop with a roving tabindex (on
the focused action, else the last focused one, the first selected chip, or the
first enabled chip). What **you** are responsible for: an `aria-label` /
`aria-labelledby` on every set; a visible cue that chips are interactive (MD3);
`removeLabel` translations; removing the chip from your state in `onRemove`.

**Rendering:** `Chip` is a **Server Component** (no `"use client"` on its view or
barrel). The container, colors, shape morph, outline, elevation, icons and
checkmark are server-rendered and every state is CSS (`:has()` on the action's
`data-selected` / `data-disabled`, `:hover`, `:focus-visible`, `:active`). Its
one client island, `chip-actions` (own internal entry), renders the actions: it
reads the optional `ChipSet` context, owns an uncontrolled `defaultSelected` and
wires the keyboard; the shared `ripple` island adds the press ripple. `ChipSet`
is a **client component** (directive on its view and barrel) that still renders
on the server, so the selection is in the first paint; its roving tabindex starts
after hydration (until then every chip is a Tab stop).

`Tabs` follow the WAI-ARIA APG **tabs** pattern and MD3's tabs accessibility
spec:

- **Roles.** `TabList` is `role="tablist"`, each `Tab` a native `<button
role="tab">` with `aria-selected` and `aria-controls` → its `TabPanel`
  (`role="tabpanel"`, `aria-labelledby` → its tab, `tabIndex={0}` so a panel that
  starts with plain text is reachable). Ids are generated with `useId`.
- **Keyboard.** One Tab stop for the row (the selected tab; the focused one while
  focus is inside). ←/→ (mirrored in RTL) move focus with wrap-around (`loop`),
  Home / End jump, disabled tabs are skipped, ↑/↓ are left to page scrolling.
  MD3's **manual** activation by default: Space / Enter select ("Don't use
  Space/Enter for navigating tabs"); `activationMode="automatic"` selects on
  focus (APG, when panels render instantly). A focused tab is scrolled into view
  in scrollable rows.
- **Labels & badges.** Name every tab list (`aria-label` / `aria-labelledby`); an
  icon-only tab needs an `aria-label`. A badge's full value is read as part of the
  tab's name ("Mail 12"); its visible glyphs are hidden.
- **Scroll buttons** are `aria-hidden` and out of the Tab order (a pointer
  affordance); swipeable panels make inactive panels `inert`.
- **Targets.** 48dp minimum height for every tab; MD3 asks not to apply density
  by default.

**Rendering:** the tabs subpath is a **client component** (state, context and the
imperative motion; `"use client"` on every view and the barrel) that still
renders on the server: with `value` / `defaultValue` the selected tab, its
indicator and its panel are in the first paint, and works from Server Components
(pass only serializable props there, e.g. `defaultValue`). The indicator, the
auto-scroll and swipe-following are imperative DOM work (Web Animations on
registered properties, `requestAnimationFrame` springs), so no animation frame
re-renders React. The ripple is the shared `ripple` island.

`Snackbar` follows MD3's snackbar accessibility page (there is no APG pattern;
it is a WCAG 4.1.3 **status message**):

- **Announced, never focused.** Each message goes to a separate, always-present
  live region (`role="status"`, polite; `politeness: "assertive"` for errors that
  can't wait) a beat after it appears, so it is read once without moving focus or
  trapping it. Updates (`promise`, same `id`) are announced again.
- **Reachable.** The host is a named landmark, `Notifications (Alt+G)`; the
  hotkey (MD3: "a shortcut … like Alt+G") moves focus to the snackbar's action (or
  the snackbar). Tab moves between its controls; **Escape** dismisses it while
  focus is inside; when it closes, focus returns to where it came from, else to
  the element that triggered it.
- **Time.** Actionable snackbars never time out; others last 4s by default,
  `"auto"` scales with the text, and every timer pauses on hover, focus, swipe
  and a background window (WCAG 2.2.1). The close button and swipe always work.
- **Your part (MD3, web).** An auto-dismissing snackbar must not be the only
  place the information appears: also say it inline (a "Save" button that
  becomes "Saved"), or make the snackbar actionable. Don't put the only path to a
  core task in one; keep messages short; don't use stylized text or links (use the
  action).
- **Never covers what's in focus**: place the host away from focused controls
  and use `anchor` / `offset` for bottom bars and FABs.

**Rendering:** the snackbar subpath is a **client component** (`"use client"` on
the views and the barrel). `<SnackbarHost />` renders on the server (the landmark
and live regions are in the first HTML) and can sit in a Server Component layout;
`snackbar()` must be called from client code. Timers, swipe and the anchor are
imperative DOM work, so a drag never re-renders React.

`List` follows MD3's lists accessibility page and the WAI-ARIA APG **listbox**
pattern (for selection lists):

- **Semantics.** A plain list is `<ul role="list">` of `<li>`s; a row's action
  is a real `<a>` / `<button>` and its control a real `<input>` labelled by the
  row (headline + supporting text, MD3's accessibility label). A selection list
  is `role="listbox"` (+ `aria-multiselectable`, `aria-required`,
  `aria-disabled`) of `role="option"` + `aria-selected` rows; a control inside
  an option becomes a synced, `inert`, hidden indicator (options can't contain
  interactive content). `selected` link / button rows get `aria-current`.
- **Keyboard (MD3 table).** The list is **one Tab stop** — the selected item,
  else the first. ↓ / → next, ↑ / ← previous (mirrored in RTL), **wrapping**;
  Home / End. In a multi-action list the arrows walk every action (primary,
  secondary icon buttons, controls) in reading order. Space / Enter activate
  (Enter toggles checkbox / radio rows too). Listbox: Space / Enter toggle,
  typeahead, Shift + ↑ / ↓, Ctrl / ⌘ + A, `selectionFollowsFocus`. Text inputs
  inside a row keep their own keys; `navigation="tab"` restores the native Tab
  order for plain lists.
- **Reorder** is fully keyboard-operable (grab / move / drop / cancel, Alt + ↑
  / ↓), the handles are described by visible-to-AT instructions, and each step
  is announced in a live region. Pointer drag is never the only way.
- **Not color alone** (MD3): pair the selected container with a second cue — a
  checked control, a leading check icon, or `aria-current` styling.
- **Your part.** Name the list (`aria-label` / `aria-labelledby`; for a listbox,
  describe the selection: "Choose a city"). Don't put interactive content in
  listbox options or nest two selection controls in one row (MD3). Keep a
  touch target per secondary action (the `IconButton` already is 40dp+).

**Rendering:** the list subpath is **directive-free**. `ListItem`,
`ListItemExpandable`, the media parts, `ListItemDragHandle` and `ListDivider` are
**Server Components** (every state is CSS: attributes plus `:hover` /
`:focus-visible` / `:active` / `:checked` / `:disabled` of the row's own action
or control, `:has()` and `[open]`), and `List` is a server wrapper over the
`list-root` client island (internal entry, like `ripple`), so a static or
link-only list renders in an RSC with no list JavaScript beyond the ripple, and
controls / expandables work before hydration. A row with a `value` renders its
`<li>` through the `list-item-option` island. Reordering, the roving tabindex
and the listbox are imperative DOM work on that island; no frame of a drag
re-renders React (each committed move runs your `onReorder` in `flushSync`, then
FLIPs).

`Menu` is the WAI-ARIA APG **menu button** + **menu** (via Radix
`DropdownMenu`; `ContextMenu` the same menu on a secondary click), with MD3's
menu accessibility spec on top:

- **Roles.** The trigger is a `<button>` with `aria-haspopup="menu"`,
  `aria-expanded` and `aria-controls`; the popup is `role="menu"` labelled by the
  trigger; items are `menuitem`, `menuitemcheckbox` (`aria-checked` true / false
  / `mixed`) or `menuitemradio` (`aria-checked`) inside `role="group"`s; dividers
  are `separator`s; a submenu trigger is a `menuitem` with
  `aria-haspopup="menu"` / `aria-expanded`. Never set these yourself.
- **Names.** MD3: "the accessibility label should be the same as the menu item
  text" — each item is labelled by its label element only and described by its
  supporting text; icons and the trailing shortcut are `aria-hidden` (expose a
  shortcut with `aria-keyshortcuts`). Labelled groups are `aria-labelledby` their
  `MenuLabel`.
- **Keyboard (MD3 table + APG).** Enter / Space / ↓ open from the trigger and
  focus the first item ("focus should be placed on the first menu item"); ↑ / ↓
  move and **wrap**; Home / End; letters jump to the next item that starts with
  them (typeahead, `textValue`); → / ← (mirrored in RTL) open / close submenus;
  Enter / Space choose; Escape closes (one level) and returns focus to the
  trigger; Tab closes. Pointer: hover highlights, a short hover opens submenus
  with a grace area towards them.
- **Disabled.** MD3: "disabled menu items can receive focus but aren't
  selectable" — they stay in the arrow-key order as `aria-disabled` and do
  nothing when chosen (links don't navigate, submenus don't open);
  `focusableWhenDisabled={false}` skips them instead. Dividers, gaps and labels
  never take focus.
- **Not color alone** (MD3: "use multiple visual cues"): selected items change
  color **and** shape, and checkbox / radio items add a check by default (the
  selected / unselected contrast is 3:1).
- **Modal** by default: outside content is `aria-hidden` / inert to pointers and
  page scroll is locked while open; `modal={false}` for toolbar menus. Focus
  returns to the trigger as soon as the menu closes.
- **Your part.** Give an icon-only trigger an `aria-label`. Keep items to one
  action each — MD3: "don't add buttons, switches, or other direct actions into
  the menu item". Keep labels short; on compact windows consider a bottom sheet
  instead (MD3 adaptive guidance).

**Rendering:** the menu subpath is a **client component** (`"use client"` on the
views, hooks, context and the barrel; built on Radix). The parts take
serializable props, so a static menu can be written straight inside a Server
Component (the trigger's `asChild` child may be a server-rendered `Button`);
handlers (`onSelect`, `onCheckedChange`, …) need a client component of yours.
The popup mounts only while open (Radix `forceMount` + the overlay family's
presence hook, so exit transitions finish before unmounting), is promoted into
the top layer, and its only external client piece is the shared ripple island.

`Dialog` is the WAI-ARIA APG **dialog (modal)** / **alertdialog** pattern on a
native `<dialog>` + `showModal()`, with MD3's dialog accessibility spec on top:

- **Roles & names.** Basic dialogs are `role="alertdialog"` (MD3: "on web,
  basic dialogs should have the alert dialog role"), full-screen ones `dialog`;
  pass `role="dialog"` for pickers / forms. `aria-modal="true"`; named by the
  `DialogHeadline` (`aria-labelledby` — "the accessibility label … is typically
  the same as the dialog's title"), or `aria-label` when there is none;
  described by the `DialogSupportingText` parts (`describe={false}` for long or
  structured content). The hero icon is decorative.
- **Modality.** Everything outside is inert (pointer, keyboard, assistive
  technology) by the browser itself, and the page doesn't scroll. Overlays
  opened inside (tooltips, menus, snackbars) render inside the dialog so they
  stay usable.
- **Focus (MD3 + APG).** On open, focus lands on the `autoFocus` action, else
  "the first interactive element", else the surface; `initialFocus="surface"`
  for long content (a reader starts at the top); put `autoFocus` on the least
  destructive action of an irreversible confirmation (`dialog.confirm({
destructive: true })` does). **Tab / Shift+Tab cycle** inside. On close, focus
  returns to the trigger (or what had focus), or `returnFocus`.
- **Keyboard.** Space / Enter activate the focused action; **Escape** closes
  (one dialog at a time, and only after an open tooltip / menu inside it has
  closed); `<form method="dialog">` submits with Enter. Android's back gesture
  closes it too.
- **Your part.** MD3: use dialogs sparingly, for high-priority decisions (a
  snackbar otherwise); a headline that is "a brief, clear statement or
  question" (no "Are you sure?"); action labels that say what happens ("Delete",
  "Send", not "OK"); at most two actions; always include a visible way to close
  (a dismissive action or the ✕ — APG). Name an icon-only `DialogTrigger`.

**Rendering:** the dialog subpath is a **client component** (`"use client"` on
the views, hooks, context and the barrel). Its parts take serializable props, so
a static dialog can be written straight inside a Server Component (the
trigger's `asChild` child may be a server-rendered `Button`); handlers and
`dialog.confirm()` need a client component of yours. Content mounts only while
open (`keepMounted` to keep it), renders in place — the top layer needs no
portal (`container` for the rare `display: none` ancestor) — and is never
server-rendered open: `defaultOpen` opens it right after hydration. Its external
client pieces are the shared ripple island and the tooltip.

`NavigationBar` / `NavigationRail` follow MD3's navigation accessibility
pages with web semantics (a `<nav>` landmark of links — not ARIA tabs, which
are for in-page panels):

- **Landmark & names.** A `<nav>` named "Main" by default (`aria-label` /
  `aria-labelledby` to rename) around a list (`<ul role="list">`) of
  links / buttons. Each item is named by its label (the icon is decorative; the
  visible below-the-icon copy is `aria-hidden`, the beside-the-icon label is
  the named one and stays in the tree even when visually folded), followed by
  its badge ("Chats, 3", "Alerts, New notification"). Pass `aria-label` for a
  more descriptive name (MD3: "Library" → "Music library").
- **Current destination.** `selected` sets `aria-current="page"` (or
  `current`): announced by screen readers, never conveyed by color alone (the
  indicator + filled icon).
- **Keyboard (MD3).** Initial focus lands on the first item (or the rail's menu
  / FAB); **Tab** moves between items, and the **arrow keys** (←/→ in a bar,
  mirrored in RTL; ↑/↓ in a rail), **Home** and **End** move too; Enter (links)
  / Enter + Space (buttons) select. Disabled items leave the Tab order.
- **Rail menu button.** `aria-expanded` + `aria-controls` on a named button
  ("Expand navigation" / "Collapse navigation", also its tooltip).
- **Modal rail.** Over a scrim with the page scroll-locked; **Escape** or a
  scrim press closes it, **Tab** cycles inside, choosing a destination closes
  it; a hidden rail moves focus to the current destination when opened and back
  to the opener when closed. A hidden or collapsed section's links are
  `visibility: hidden` (out of the Tab order and the tree).
- **Text scaling.** Labels may wrap (vertical) and items grow with them, as MD3
  asks up to 2× text.
- **Your part.** 3–5 bar destinations (3–7 in a collapsed rail), short 1–2
  word labels, filled icons for `selectedIcon`, one current destination; don't
  hide the bar on scroll for screen-reader users (offer a setting).

**Rendering:** `@chatool/ui/navigation-bar` is a **Server Component** (no
directive): items render server-side with their selected state; the client
pieces are islands — the shared press ripple, the arrow-key handler and (only
with `hideOnScroll`) the scroll watcher. `@chatool/ui/navigation-rail` is a
**directive-free barrel** too: items, sections and the FAB are Server
Components that read the rail's state from CSS; `NavigationRail` is a server
wrapper over the `"use client"` root (expansion, the modal top layer, width
measurement) and `NavigationRailMenuButton` is a client island. All layouts,
breakpoints and morphs are CSS (no hydration flash); before hydration a
collapsed rail is complete and an expanded one uses the 220dp minimum width.

## For AI agents

- Use `@chatool/ui/accordion` for grouped disclosures with native heading
  buttons and Material 3 Expressive standard or segmented styling. Compose
  `AccordionItem` children with unique values. Multiple mode takes array
  values. Single mode takes a string or `null`. Choose the heading level for the
  page hierarchy and put persistent controls in `trailingAction`.

- **Avatar family** uses `@chatool/ui/avatar` and `@chatool/ui/avatar-group`.
  Both roots are Server Components. Only the private `avatar-photo` entry
  handles image lifecycle on the client. Supply `name` for standalone identity
  or `decorative` beside equivalent text. Use `asChild` with a native control
  and `layout="row"` for independent profile actions. Avatar Group inherits size
  and shape in CSS, counts undisplayed identities with `maxVisible` and `total`,
  and composes links or dialogs through its overflow props. Use the
  `--md-comp-avatar-*` and `--md-comp-avatar-group-*` tokens for customization.

- **`ImageList` / `ImageListItem`** (`@chatool/ui/image-list`, Server Components)
  compose native image galleries. The variants are `standard`, `quilted`,
  `woven`, and `masonry`. A responsive `columns` object uses gallery width,
  and quilted spans stay in row-major order. Masonry follows column order and
  preserves image ratios. Pass images as children, use `mediaAsChild` for a named
  link or button, and keep secondary controls in `actions`. Style with
  `--md-comp-image-list-*` tokens.

- **Import the subpath** `@chatool/ui/button`. There is **no `@chatool/ui` root
  barrel**. `Button` is both the **default** and a named export.
- `Button` has **no `"use client"`** — it renders as a **Server Component** (only
  the press ripple is a client island). Don't add the directive; passing `onClick`
  just makes the _caller_ a client component, as usual.
- **A11y (APG):** native `<button>`, defaults to **`type="button"`** (pass
  `type="submit"` for forms); give **icon-only** buttons an `aria-label`; `aria-*`
  (`aria-haspopup`/`aria-expanded`/…) pass through; `loading` is non-actionable +
  `aria-busy`. For `asChild`, pass a natively interactive element.
- **Toggle:** pass `selected` (sets `aria-pressed`, morphs round→square, swaps to
  `selectedIcon`) — keep the label constant; omit it for a plain button. Same
  `selected`/`selectedIcon` API as `IconButton`.
- **MD3 spec:** color is **fixed per style** (no `color` prop) — filled→primary,
  tonal→secondary-container, elevated→surface-container-low + primary,
  outlined/text→primary. Style with tokens, not hex; for per-component theming set
  `--md-comp-button-*` (CSS var, globally or via `style`).
- **Press feedback (ripple, state layer, shape-morph) is built in** — don't re-add
  it. The ripple uses the Web Animations API into a React-empty overlay.
- **`IconButton`** (`@chatool/ui/icon-button`): icon-only, square; same Server
  Component + ripple model. The glyph is `children`; **`aria-label` is required**.
  Styles `standard` _(default)_ · `filled` · `tonal` · `outlined`; sizes `xs`–`xl`;
  `shape` `round` _(default, circle)_ · `square`. Pass `selected` to make it an MD3
  **toggle** (reflects `aria-pressed`, morphs round→square, swaps `selectedIcon`) —
  keep the label constant; omit `selected` for a plain button. Per-component tokens
  `--md-comp-icon-button-*`.
- **`SplitButton`** (`@chatool/ui/split-button`): Expressive primary action and
  related-action menu. Styles `elevated`, `filled` (default), `tonal`, `outlined`;
  sizes XS–XL. Two native buttons with 48dp minimum targets. The trailing
  button owns `aria-expanded`, the open shape, and the chevron rotation. Pass a
  localized `menuLabel` and compose `menu` with `@chatool/ui/menu` parts.
  `actionProps` and `triggerProps` configure the buttons independently. Client
  component with controlled or uncontrolled menu state. Theme with
  `--md-comp-split-button-*`.
- **`ButtonGroup`** (`@chatool/ui/button-group`): the MD3 **Expressive**
  `role="group"` container for `Button`/`IconButton` children — pure **Server
  Component** (CSS-only interaction), owns no state. `variant` `standard`
  _(default)_ presses-squish (pressed child expands, neighbors compress) ·
  `connected` (tight 2dp cluster; children keep their own radius, the selected
  child morphs via its own smooth round→square animation). `orientation`
  `horizontal` _(default)_ · `vertical`. The group never overrides a child's
  border-radius. Give it an `aria-label`; build a segmented control by toggling the
  children's `selected`. Gap token `--md-comp-button-group-gap`.
- **`Fab`** (`@chatool/ui/fab`): MD3 Expressive **FAB + extended FAB in one
  element**, a **Server Component** (client islands: ripple + label measurer).
  `icon` alone = FAB (**`aria-label` required**, or wrap in
  `<Tooltip relationship="label">`); add `label` = extended FAB; `expanded={false}`
  collapses an extended FAB (with an icon) into a FAB on a spring, keeping the
  label as its accessible name. Don't model FAB vs extended FAB as two
  components. `size` `small` (56) · `medium` _(default, 80)_ · `large` (96);
  `color` `primary-container` _(default)_ · `secondary-container` ·
  `tertiary-container` · `primary` · `secondary` · `tertiary`; `elevation`
  `default` · `lowered` · `none`; `placement` `bottom-end` · `bottom-center` ·
  `bottom-start` (fixed, 16dp margins, safe-area aware); `visible={false}` hides
  it (inert); `asChild` for links. `size` / `expanded` accept MD3 window-class
  objects (`{ compact, medium, expanded, large, extraLarge }`, breakpoints
  600 / 840 / 1200 / 1600px), resolved in CSS. One FAB per screen, for a
  constructive action; hide instead of disabling. Tokens `--md-comp-fab-*`.
- **`LoadingIndicator`** (`@chatool/ui/loading-indicator`): the MD3 Expressive
  shape-morphing indicator for ~200ms–5s waits. `contained` adds the
  `primary-container` circle; `size` is px (24–240, default 48); `value` / `max`
  scrub the morph for pull-to-refresh. Tokens `--md-comp-loading-indicator-*`.
- **`LinearProgress`** / **`CircularProgress`** (`@chatool/ui/linear-progress`,
  `@chatool/ui/circular-progress`): for processes over 5s. `shape` is `wavy`
  _(default)_ · `flat`; **omit `value` for indeterminate**, and setting it later
  hands off smoothly, so keep the same element instead of swapping components.
  Don't transition a `LoadingIndicator` into these. `thickness` is px (4 default, 8
  thick); linear's `stop` dot is required unless the track has 3:1 contrast;
  `CircularProgress` takes `size` and `track`. Tokens `--md-comp-linear-progress-*`
  and `--md-comp-circular-progress-*`.
- All three are **client components** that still render a first frame on the
  server, with `role="progressbar"`: give them an `aria-label` naming what's
  loading. Inside a button use `color="inherit"`, and `shape="flat"` +
  `track={false}` for `CircularProgress`. Reduced motion is built in.
- **`Divider`** (`@chatool/ui/divider`): the MD3 1dp `outline-variant` line, a
  pure **Server Component**. `orientation` `horizontal` _(default)_ · `vertical`;
  `inset` `none` _(default)_ · `start` (MD3 "inset", 16dp) · `end` · `middle`
  (16dp both sides); `weight` `regular` _(1dp)_ · `heavy` _(8dp)_; optional label as
  `children` with `labelPosition`. **Decorative by default** (`role="none"`); pass
  `decorative={false}` for a real separator (`<hr>` / `role="separator"`). In lists
  and menus use `asChild` with an `<li>`. Set spacing with `my-*`; align with list
  text via `[--md-comp-divider-inset-start:72px]`. Tokens `--md-comp-divider-*`.
  Prefer open space over dividers where it does the grouping.
- **`Badge`** (`@chatool/ui/badge`): the MD3 badge, a pure **Server Component**
  with CSS-only Expressive motion. **No `value` → small 6dp dot**; `value`
  (number or string) → **large 16dp pill**. **Wrap the icon**
  (`<Badge value={3}><MailOutlined /></Badge>`) and it places itself on the icon's
  upper trailing corner with the spec offsets; with no children it's inline.
  `max` (999 → `999+`), `maxLength` (4, strings cut with `…`), `showZero`,
  `invisible` (animated hide; MD3: hide a nav badge when its destination is
  selected), `size` (`small` with a value = a dot that still announces the count),
  `color` `error` _(default — keep it)_ · `primary` · `secondary` · `tertiary`,
  `placement` `top-end` _(default)_ · `top-start` (logical, mirrors in RTL),
  `locale` (localized digits), `label` (screen-reader text; `""` = decorative),
  `anchorClassName`, `asChild`. **A11y:** visible glyphs are `aria-hidden` and a
  visually hidden span reads the full value or "New notification". In an
  `aria-label`led `IconButton`, wire `aria-describedby` to the badge `id`; on
  navigation items put the count in the item's `aria-label` and pass `label=""`.
  Tokens `--md-comp-badge-*` (color, sizes, shapes, offsets, motion). Don't
  position it by hand or place it over the icon.
- **`Checkbox`** (`@chatool/ui/checkbox`): the MD3 checkbox, a **Server
  Component** over a **native `<input type="checkbox">`** (Expressive motion is
  CSS-only). All input props (`checked`/`defaultChecked`/`onChange`, `name`,
  `value`, `required`, `form`, `aria-*`, `ref`) go to the input — use it exactly
  like a native checkbox (`event.target.checked`); there is no `onCheckedChange`.
  `indeterminate` (MD3 dash, native mixed state) is **controlled**: derive it and
  clear it in `onChange`. `error` (or `aria-invalid`; `:user-invalid` on
  `required`), `disabled`, `color` `primary` _(default — keep it)_ · `secondary` ·
  `tertiary`. `label` renders a `<label>` row (text toggles the box);
  `supportingText` → `aria-describedby`; `labelPosition` `end` _(default)_ ·
  `start`. `className` → outermost element, `controlClassName` → the 48dp control.
  Without `label`, **name it** (`aria-label`/`aria-labelledby`/`<label htmlFor>`).
  Group with `<fieldset>` + `<legend>`. Don't add `"use client"`, don't set
  `aria-checked`, don't re-add ripple/state-layer/focus styling. Tokens
  `--md-comp-checkbox-*`.
- **`Radio`** (`@chatool/ui/radio`) + **`RadioGroup`** (`@chatool/ui/radio-group`):
  the MD3 radio button. `Radio` is a **Server Component** over a **native
  `<input type="radio">`** (Expressive dot spring is CSS-only); all input props go
  to the input. Prefer wrapping radios in `RadioGroup` (a `<fieldset
role="radiogroup">`): give it `label` (legend) and either `defaultValue` or
  `value` + `onValueChange(value, event)` (`null` = none), plus `name` when the form
  submits it; give every `Radio` a `value` and a `label`. Group props `required`,
  `disabled`, `error`, `supportingText`, `orientation` `vertical` _(default)_ ·
  `horizontal`, `color`, `labelPosition`, `form`, `itemsClassName`. `Radio` props
  `label`, `supportingText`, `labelPosition`, `color` (`primary` default — keep it),
  `error`, `controlClassName`. Keyboard is native (don't add key handlers or
  roving tabindex). Don't set `aria-checked`, don't add `"use client"` to `Radio`,
  don't re-add ripple/state-layer/focus styling. MD3: vertical lists, ≤ 5 options,
  pre-select one. Tokens `--md-comp-radio-*`.
- **`Switch`** (`@chatool/ui/switch`): the MD3 switch, a **Server Component** over
  a **native `<input type="checkbox" role="switch">`** (Expressive handle spring is
  CSS-only; Enter / drag / touch press come from a built-in island). All input props
  go to the input; `onCheckedChange(checked, event)` is the Compose-style shortcut
  next to `onChange`. `icons` `false` _(default)_ · `"selected"` · `true`, with
  `selectedIcon` / `unselectedIcon` for custom glyphs (unambiguous on/off only).
  `label` (what it turns **on**, constant across states), `supportingText`,
  `labelPosition` `start` _(default)_ · `end`, `color` `primary` _(default — keep
  it)_ · `secondary` · `tertiary`, `disabled`, `controlClassName`. Settings rows:
  `className="w-full justify-between"`. Without `label`, **name it**. Use a switch
  only for an **immediate** on/off setting (checkboxes for multi-select or
  save-later forms). Don't add `"use client"`, don't set `aria-checked`, don't add
  key or drag handlers. There is no `error` state (MD3 defines none). Tokens
  `--md-comp-switch-*`.
- **`Slider` / `RangeSlider`** (`@chatool/ui/slider`): MD3 Expressive sliders,
  **client components** over one **native `<input type="range">`** per handle.
  `import Slider, { RangeSlider } from "@chatool/ui/slider"`. Values are numbers
  (`Slider`) or `[start, end]` (`RangeSlider`); `value` / `defaultValue` /
  `onValueChange` / `onValueCommit`. `min` / `max` / `step` (default 0 / 100 / 1,
  `"any"` continuous), `stops` (`true` or a custom `number[]`), `endStops`,
  `largeStep`, `valueIndicator` `false` · `true` · `"always"`, `format`
  (`Intl.NumberFormatOptions` or a function), `size` `xs` _(default)_ · `s` · `m` ·
  `l` · `xl`, `orientation`, `inverted`, `disabled`, `haptics`, `name`, `form`,
  `classNames`. `Slider` adds `centered`, `icon` / `endIcon` (M/L/XL standard only),
  `id` / `inputRef`; `RangeSlider` adds `minStepsBetweenThumbs`, `thumbLabels`,
  `inputRefs`. Always **name** it (`aria-label` / `aria-labelledby` / `<label
htmlFor>`). Don't wrap it in your own `role="slider"` or key handlers, don't
  re-style the handle with a circle (the Expressive handle is a 4dp bar), don't
  use inset icons on centered/range or XS/S, and avoid vertical range sliders.
  Tokens `--md-comp-slider-*`.
- **`Card`** (`@chatool/ui/card`): the MD3 card + parts, all **Server Components**
  from one subpath — `Card` (default) with `CardMedia`, `CardHeader`
  (`leading`/`trailing`), `CardContent`, `CardHeadline` (`<h3>`, `size`,
  `maxLines`), `CardSubhead`, `CardSupportingText`, `CardActions` (`align`) and
  `CardPrimaryAction`. `variant` `filled` _(default)_ · `elevated` · `outlined`
  (style only — pick by desired separation); `shape` = the Expressive corner scale
  (`medium` 12dp default); `orientation` `vertical` · `horizontal`; `disabled`,
  `dragged`, `selected` (+ `checkIcon`). **Clickable card → put a
  `CardPrimaryAction href` (or `asChild` + router `Link`) inside the
  `CardHeadline`**; never wrap rich content (headings, buttons) in `<a>` or
  `<button>`. Only short, phrasing-only cards may **be** the control
  (`<Card asChild><a|button>`, auto-detected as interactive); those must not
  contain other actions. Selectable: `selected` on a `<button>` card
  (`aria-pressed`) or `<Card asChild checkIcon><label><input type="radio"
className="sr-only"/>…` (zero JS). Collections: `<ul>` + `<Card asChild><li>`.
  Full-bleed `CardMedia` is the default (`inset` for padded, optically round
  media); give horizontal media a width. Don't add hover / ripple / focus /
  elevation styles, don't add `"use client"`, and don't position wrappers between
  the card and its `CardPrimaryAction`. Tokens `--md-comp-card-*`.
- **`Tooltip`** (`@chatool/ui/tooltip`): wrap **one** ref-forwarding element:
  `<Tooltip content="Save"><IconButton aria-label="Save">…</IconButton></Tooltip>`
  or `relationship="label"` to let the tooltip text be the icon button's name.
  Plain for short labels (`top`, centred); **rich** when you pass `title` /
  `actions` (`<TooltipAction>`, max two) / `persistent` (click to open; `defaultOpen`
  for feature discovery). `side` `top`/`bottom`/`start`/`end`/`left`/`right`,
  `align` `center`/`start`/`end`/`before`/`after`, `caret`, `offset` (4 by default,
  8 for text). Controlled: `open` + `onOpenChange(open, { reason })`. App-wide
  timing: `<TooltipProvider showDelay hideDelay …>`. Usable from Server
  Components (no `"use client"` needed by you). The anchor must be focusable. Don't
  put essential info or the only path to an action in a tooltip; don't wrap a
  plain tooltip around an element whose visible text already says the same thing;
  don't add your own hover/focus handlers, `z-index` or portals. Tokens
  `--md-comp-plain-tooltip-*`, `--md-comp-rich-tooltip-*`, `--md-comp-overlay-*`.
- **`RichTooltip`** (`@chatool/ui/rich-tooltip`): MD3's rich tooltip with button
  actions, composable. Shorthand: `<RichTooltip subhead="…" supportingText="…"
actions={<RichTooltipAction>Got it</RichTooltipAction>}><Button>…</Button></RichTooltip>`.
  Composed: `<RichTooltip><RichTooltipTrigger><Button/></RichTooltipTrigger>
<RichTooltipContent><RichTooltipSubhead/><RichTooltipSupportingText/>
<RichTooltipActions><RichTooltipAction/></RichTooltipActions></RichTooltipContent></RichTooltip>`.
  `trigger` `hover` (default, transient) · `click` (persistent; `defaultOpen` for
  feature discovery) · `manual` (code only: `state={useRichTooltipState()}` +
  `show()` / `dismiss()` / `toggle()`, or `open` + `onOpenChange`). `anchor`
  takes an element, ref or virtual `{ getBoundingClientRect }`. Defaults follow
  MD3 (`side="bottom"`, `align="after"`, 8dp `positionStep`). `RichTooltipAction`
  closes on click (`closeOnClick={false}` to keep it) and awaits a returned
  promise with a spinner. `RichTooltipContent` takes `elevation` (0–5) and
  `maxWidth`; `caret` takes `true` or `{ width, height }`. At most two actions;
  don't use `click` on icon buttons; don't add `role`, `aria-*`, portals,
  `z-index` or your own Escape / outside-click handling — it's all built in.
  Tokens `--md-comp-rich-tooltip-*` (shared with `Tooltip`).
- **`TextField`** (`@chatool/ui/text-field`): `<TextField label="Email"
type="email" name="email" required errorText="…" />`. `variant` `filled`
  _(default)_ · `outlined`; every native input prop (`value`/`onChange`,
  `defaultValue`, `type`, `maxLength`, `pattern`, `autoComplete`, `ref`, …) goes to
  the `<input>`, `className` / `style` to the root (default width 280dp — use
  `className="w-full"` in forms). `multiline` → `<textarea>` (`minRows`/`maxRows`
  grow, `rows` = fixed text area). Parts: `leadingIcon`, `trailingIcon`, `prefix`,
  `suffix`, `supportingText`, `errorText` (swaps in while invalid), `clearable`,
  password toggle (automatic for `type="password"`), counter (automatic with
  `maxLength`), `labelPosition="above"`, `alwaysFloatLabel`, `density`, `color`,
  `labels` (i18n), `classNames`, `asChild` (custom input). Validation: `error`
  `true` / `false` / `undefined` (native `:user-invalid`). Server Component — don't
  add `"use client"`; don't put a `<label>` around it, don't hand-wire
  `aria-describedby` for its own texts, don't set `placeholder` to fake a label.
  Tokens `--md-comp-text-field-*`.
- **`Chip`** (`@chatool/ui/chip`) + **`ChipSet`** (`@chatool/ui/chip-set`):
  `<ChipSet aria-label="Cuisine" selectionMode="multiple" value={v}
onValueChange={setV}><Chip variant="filter" value="ramen">Ramen</Chip></ChipSet>`.
  `variant` `assist` _(default)_ · `filter` · `input` · `suggestion` (pick by
  purpose: action / filter / user-entered / generated). Parts: `icon`, `avatar`
  (input), `trailingIcon`, `selectedIcon` (`false` = no check). Filter / input
  selection: `selected` / `defaultSelected` / `onSelectedChange` standalone, or the
  set's `selectionMode` `single` / `multiple` + `value` / `defaultValue` /
  `onValueChange` + `required` + `name` (form). Removal: `onRemove` on the chip or
  the set (`(value) => …`), `removable`, `removeOnly`, `removeLabel`; Backspace /
  Delete and focus hand-off are built in — remove the chip from your state, don't
  manage focus. Also `elevated`, `expressive` (default `true`: 12dp → pill when
  selected → 8dp pressed; `false` = baseline 8dp), `loading`, `disabled`,
  `softDisabled`, `dragged`, `href` / `asChild` links, `layout="scroll"` on the
  set. `className` / `style` go to the chip container, other props to its primary
  action. `Chip` is a Server Component; `ChipSet` is client but usable from Server
  Components. Always label the set; show chips in a set, never alone; don't use
  chips for primary / final actions (use buttons); don't add your own key handlers,
  `role`s or `aria-pressed`. Tokens `--md-comp-chip-*`, `--md-comp-chip-set-*`.
- **`Tabs`** (`@chatool/ui/tabs`): `<Tabs defaultValue="a"><TabList
aria-label="…"><Tab value="a">A</Tab><Tab value="b">B</Tab></TabList><TabPanels><TabPanel
value="a">…</TabPanel><TabPanel value="b">…</TabPanel></TabPanels></Tabs>`. Every
  `Tab` / `TabPanel` needs a `value`; `Tabs` owns the selection (`value` /
  `defaultValue` / `onValueChange(value, { reason })`, `activationMode` `manual`
  default · `automatic`). `TabList`: `variant` `primary` · `secondary`, `layout`
  `fixed` · `scrollable`, `alignment` `fill` · `center` · `start`, `iconPosition`
  `top` · `start`, `indicatorMotion` `elastic` (default, MD3 Expressive) · `slide`
  · `fade`, `divider`, `scrollButtons`, `loop`. `Tab`: `icon`, `selectedIcon`,
  `badge` (`true` / number / string / `<Badge />`), `disabled`, `asChild` (route
  links), `classNames`. `TabPanels`: `swipeable`, `transition` `slide` · `fade` ·
  `none`; `TabPanel`: `keepMounted`. Client component usable from Server
  Components. Always name the tab list; give icon-only tabs an `aria-label`; use
  secondary tabs only below primary ones; don't add key handlers, roles,
  `aria-selected` or `tabIndex` yourself; don't hand-animate the indicator. Tokens
  `--md-comp-tabs-*`.
- **`Snackbar`** (`@chatool/ui/snackbar`): render **one** `<SnackbarHost />`
  near the app root (Server Component layouts are fine), then call
  `snackbar("Text")` / `snackbar({ message, action: "Undo", onAction })` from
  client code; `await handle.result` → `"action"` · `"timeout"` · `"dismiss"` ·
  `"swipe"` · `"escape"` · `"replaced"` · …; `snackbar.promise(p, { loading,
success, error })`; same `id` updates in place; `replace: true` /
  `strategy="replace"` swaps immediately. Use `createSnackbarQueue()` +
  `<SnackbarHost queue contained>` for scoped hosts and `useSnackbar()` inside a
  wrapping host. Host props: `side`, `align`, `fullWidth`, `offset`, `anchor`
  (sit above a FAB), `duration`, `swipeDirection`, `hotkey`, `renderSnackbar`.
  MD3 rules: one at a time, short text, at most one text action, actionable
  snackbars don't time out, no icons / links / filled buttons, and on the web also
  show the outcome inline. Don't render two hosts on the same queue, don't move
  focus to snackbars yourself, don't add live regions around them. Tokens
  `--md-comp-snackbar-*`.
- **`TreeView`** (`@chatool/ui/tree-view`, client) accepts nested `items` with
  stable IDs. Name the root and keep the row slots presentational. Control
  expansion via `expandedIds` and selection via `selectedIds` when the
  application owns that state. Use `hasChildren` and `loading` for branches
  fetched on demand. Theme with `--md-comp-tree-view-*` tokens.
- **`List`** (`@chatool/ui/list`): `List` + `ListItem` (Server Component) +
  `ListItemExpandable`, `ListItemIcon` / `ListItemAvatar` / `ListItemImage` /
  `ListItemVideo`, `ListItemDragHandle`, `ListDivider`. Rows: `children` (the
  headline), `overline`, `supportingText`, `trailingSupportingText`, `leading`,
  `trailing`. Make a row actionable with `href` / `onClick` / `asChild` (+
  `<Link>`); add secondary actions as `IconButton`s in `trailing`; put a
  `Checkbox` / `Radio` / `Switch` in `control` (not in `leading` / `trailing`) so
  the whole row is its label — use `controlPosition="end"` for switches and
  `selected={false}` for settings toggles. For managed selection use `List
  selectionMode="single" | "multiple"` + `value` / `onValueChange` and give each
  row a `value` (no interactive content inside options). `variant="segmented"`
  for contained groups (put it on a contrasting surface), `dividers` /
  `ListDivider` only in standard lists. Reorder: `reorderable` + `onReorder({
from, to })` + a `ListItemDragHandle` per row — apply the move yourself.
  Always name the list; never add roles, `tabIndex`, `aria-selected` or key
  handlers to rows. Tokens `--md-comp-list-*`.
- **`Menu`** (`@chatool/ui/menu`, client): `Menu` / `ContextMenu` roots +
  `MenuTrigger` (`asChild` with your `Button` / `IconButton`) /
  `ContextMenuTrigger`, `MenuContent`, `MenuItem`, `MenuCheckboxItem`,
  `MenuRadioGroup` + `MenuRadioItem`, `MenuGroup` (`label`), `MenuLabel`,
  `MenuDivider`, `MenuSub` + `MenuSubTrigger` + `MenuSubContent`. Items take
  `children` (label), `leadingIcon`, `selectedLeadingIcon`, `supportingText`,
  `trailingText` (+ `aria-keyshortcuts`), `trailingIcon`, `badge`, `inset`,
  `disabled`, `onSelect` (`event.preventDefault()` keeps the menu open),
  `closeOnSelect`; links via `href` or `asChild`. Use `MenuRadioItem` /
  `MenuCheckboxItem` for real choices (checkbox items stay open, radio items
  close); `MenuItem selected` is visual only. `MenuContent` takes `variant`
  (`standard` / `vibrant` — sparingly), `layout` (`standard` + `MenuDivider`, or
  `grouped` with `MenuGroup` children — no gaps in scrolling menus), `density`,
  `matchTriggerWidth`, Radix placement props. Disabled items stay focusable by
  default (MD3). Never set menu roles, `aria-checked` or key handlers yourself,
  never nest interactive controls in an item, and give icon-only triggers an
  `aria-label`. Tokens `--md-comp-menu-*`.
- **`Dialog`** (`@chatool/ui/dialog`, client): `Dialog` root (`open` /
  `defaultOpen` / `onOpenChange(open, { reason, returnValue, cancel })` /
  `onOpenChangeComplete`) + `DialogTrigger asChild`, `DialogContent`
  (`variant` `basic` / `full-screen` / `adaptive`, `position`, `density`,
  `role`, `dismissible`, `initialFocus`, `returnFocus`, `instant`,
  `keepMounted`; shorthand `icon` / `headline` / `supportingText` / `actions` /
  `closeButton`), `DialogIcon`, `DialogHeadline`, `DialogBody`,
  `DialogSupportingText`, `DialogActions` (`layout`, `justify`),
  `DialogAction` (text `Button`; `value`, `autoFocus`, async `onClick` holds
  it open), `DialogCloseButton` (✕), `DialogClose`, `DialogHeader` (full-screen
  header: ✕ + headline + confirm), `DialogForm` (`method="dialog"`; submit closes
  with the submitter's `value`). Imperative: render `<DialogHost />` once, then
  `await dialog.confirm({ headline, confirmLabel, destructive })` → boolean,
  `dialog.alert()`, `dialog.show({ actions: [{ label, value }] })` → value or
  `null`; `useDialog()` inside for `layout` / `close()` / `hold()`. MD3 rules:
  dialogs are interruptive (prefer a snackbar for low priority), a specific
  headline, at most two actions written dismissive-first (confirm ends up at the
  edge / on top), actions say what they do, full-screen only on compact windows
  (use `adaptive`). It is a native `<dialog>` in the top layer: never add a
  `z-index`, portal, focus trap, scroll lock or Escape handler around it, never
  set `aria-modal` / roles / `aria-labelledby` by hand, and don't nest a
  `DialogContent` in a `display: none` subtree. Tokens `--md-comp-dialog-*`.
- **`AppBar`** (`@chatool/ui/app-bar`, Server Component) supports four
  Expressive variants (`small`, `medium-flexible`, `large-flexible`, `search`).
  Set `headline` and optional `subtitle`, or pass a `search` slot with
  `AppBarSearch`. Compose labelled `AppBarIconButton` controls in
  `navigation` and `actions`. Opt into `pinned`, `enter-always`, or
  `exit-until-collapsed` at the start of the document or an enclosing
  `scrollContainer`. Customize via `--md-comp-app-bar-*` and `classNames`.
- **`NavigationBar`** (`@chatool/ui/navigation-bar`, Server Component) +
  **`NavigationRail`** (`@chatool/ui/navigation-rail`, server wrapper over a
  client root): MD3 Expressive navigation. Items (`NavigationBarItem` /
  `NavigationRailItem`) take `icon` + `selectedIcon` (filled) + `label`
  (required) + `selected` (→ `aria-current`) + `badge` (`true` / count / `Badge`
  props) + `disabled`; `href` → link, no `href` → button with `onClick`,
  `asChild` → router `<Link>`. Bar: `itemLayout` (default vertical → horizontal
  at 600px, or per window class), `arrangement`, `position="fixed"`,
  `hideOnScroll`, `visible`. Rail: `expanded` / `defaultExpanded` /
  `onExpandedChange`, `header={<><NavigationRailMenuButton /><NavigationRailFab
icon label /></>}`, `NavigationRailSection label` for secondary destinations,
  `modal` (or `{ compact: true, expanded: false }`) + `hideOnCollapse`,
  `arrangement`, `expandedWidth`, `collapsedLabels`, `indicator`, `color`,
  `divider`, `elevated`, `layoutClassName` (size the layout box, e.g. `h-dvh`
  / `sticky`); `useNavigationRail()` in client code for custom controls. MD3
  rules: bar for compact / medium windows (3–5 items), rail for medium+ (3–7
  collapsed), never both visible; always a label; filled icon when selected.
  Never set roles, `tabIndex`, `aria-current` or key handlers on items yourself,
  never wrap items in extra elements inside the list (they render their own
  `<li>`), and don't put a `z-index` / portal around a modal rail (it uses the
  top layer). Tokens `--md-comp-nav-bar-*` / `--md-comp-nav-rail-*` /
  `--md-comp-nav-*` (motion).
- **`Breadcrumbs`** (`@chatool/ui/breadcrumbs`, Server Component) takes linked
  `items` in root-to-parent order and a separate `current` location. Pass a
  `renderLink` adapter for router links, localize the landmark and overflow
  label, and use `--md-comp-breadcrumbs-*` tokens for customization. Deep trails
  collapse by container width after hydration. The app supplies the hierarchy.
- **`Pagination`** (`@chatool/ui/pagination`) uses one-based controlled pages.
  Use `getPageHref` for real links from either server or client, or
  `onPageChange` inside a client tree for in-place updates. Use `pageCount` for
  numbered navigation or `hasNextPage` for unknown totals. Customize with
  `--md-comp-pagination-*` tokens and localize labels via `messages`.
- **`DataTable`** (`@chatool/ui/data-table`, client) uses native table markup.
  Define column renderers in a client module and use stable row IDs. Local
  sorting happens before pagination. Server pagination keeps supplied rows
  in order and delegates page and sort changes to the query owner. The header
  checkbox acts on eligible rows on the visible page, while selected IDs can
  persist across pages. Theme with `--md-comp-data-table-*` tokens.
- **`AdaptiveLayout` / `AdaptiveFeed`** (`@chatool/ui/adaptive-layout`, Server
  Components) use CSS for adaptation. Compose list–detail, supporting, and split
  layouts with `children` plus optional `secondary` and `tertiary` slots. Use
  `activePane` for narrow navigation or `overflow="stack"` for reflow.
  Breakpoints use container width. Keep routing, focus, and selection in the
  app. Use `AdaptiveFeed` for intrinsic card columns.
- Token **colors carry a `color:` hint** (`text-[color:var(--…)]`) so `cn`/
  tailwind-merge keeps them next to the typescale class instead of dropping them.
- **Requires `@chatool/core`**: install it and import its CSS, or it renders
  unstyled.
- **Icons are not here** — import them from `@chatool/icons/<IconName>`.
- `react` / `react-dom` are peers supplied by the app.

## Related

- `@chatool/core` — required design tokens / theme CSS (install + import its CSS).
- `@chatool/utils` — provides `cn`.
- `@chatool/icons` — SVG icons used alongside these components.
