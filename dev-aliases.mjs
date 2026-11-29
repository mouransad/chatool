import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Dev-only source map for **Vite-based** internal apps (currently
 * `apps/storybook`): maps each `@chatool/*` import specifier to its package
 * **source** instead of the prebuilt `dist/`, fed into Vite `resolve.alias` so
 * editing a package's `src/` hot-reloads instantly — no `pnpm build` + restart.
 *
 * The Next playground can't use these absolute paths (Turbopack `resolveAlias`
 * only takes module specifiers), so it does the same redirect via `tsconfig.json`
 * `paths` — keep the two in sync when you add a `@chatool/ui` component subpath.
 *
 * This is **never** part of the published packages: their `package.json`
 * `exports` still point at `dist/`, so real npm consumers are unaffected.
 */
const root = path.dirname(fileURLToPath(import.meta.url));
const pkg = (...p) => path.join(root, "packages", ...p);

/** Exact specifier → absolute source entry. */
export const sourceAliases = {
  "@chatool/utils": pkg("utils", "src", "index.ts"),
  "@chatool/utils/hooks": pkg("utils", "src", "hooks", "index.ts"),
  "@chatool/core": pkg("core", "src", "index.ts"),
  "@chatool/ui/button": pkg("ui", "src", "buttons", "button", "index.tsx"),
  "@chatool/ui/icon-button": pkg(
    "ui",
    "src",
    "buttons",
    "icon-button",
    "index.tsx",
  ),
  "@chatool/ui/split-button": pkg(
    "ui",
    "src",
    "buttons",
    "split-button",
    "index.tsx",
  ),
  "@chatool/ui/button-group": pkg(
    "ui",
    "src",
    "buttons",
    "button-group",
    "index.tsx",
  ),
  "@chatool/ui/fab": pkg("ui", "src", "buttons", "fab", "index.tsx"),
  "@chatool/ui/loading-indicator": pkg(
    "ui",
    "src",
    "loading",
    "loading-indicator",
    "index.tsx",
  ),
  "@chatool/ui/linear-progress": pkg(
    "ui",
    "src",
    "loading",
    "linear-progress",
    "index.tsx",
  ),
  "@chatool/ui/circular-progress": pkg(
    "ui",
    "src",
    "loading",
    "circular-progress",
    "index.tsx",
  ),
  "@chatool/ui/divider": pkg("ui", "src", "dividers", "divider", "index.tsx"),
  "@chatool/ui/avatar": pkg("ui", "src", "avatars", "avatar", "index.tsx"),
  "@chatool/ui/avatar-group": pkg(
    "ui",
    "src",
    "avatars",
    "avatar-group",
    "index.tsx",
  ),
  "@chatool/ui/badge": pkg("ui", "src", "badges", "badge", "index.tsx"),
  "@chatool/ui/checkbox": pkg(
    "ui",
    "src",
    "selection",
    "checkbox",
    "index.tsx",
  ),
  "@chatool/ui/radio": pkg("ui", "src", "selection", "radio", "index.tsx"),
  "@chatool/ui/radio-group": pkg(
    "ui",
    "src",
    "selection",
    "radio-group",
    "index.tsx",
  ),
  "@chatool/ui/switch": pkg("ui", "src", "selection", "switch", "index.tsx"),
  "@chatool/ui/slider": pkg("ui", "src", "sliders", "slider", "index.tsx"),
  "@chatool/ui/card": pkg("ui", "src", "cards", "card", "index.tsx"),
  "@chatool/ui/tooltip": pkg("ui", "src", "overlays", "tooltip", "index.tsx"),
  "@chatool/ui/rich-tooltip": pkg(
    "ui",
    "src",
    "overlays",
    "rich-tooltip",
    "index.tsx",
  ),
  "@chatool/ui/text-field": pkg(
    "ui",
    "src",
    "text-fields",
    "text-field",
    "index.tsx",
  ),
  "@chatool/ui/chip": pkg("ui", "src", "chips", "chip", "index.tsx"),
  "@chatool/ui/chip-set": pkg("ui", "src", "chips", "chip-set", "index.tsx"),
  "@chatool/ui/tabs": pkg("ui", "src", "tabs", "tabs", "index.tsx"),
  "@chatool/ui/snackbar": pkg(
    "ui",
    "src",
    "snackbars",
    "snackbar",
    "index.tsx",
  ),
  "@chatool/ui/accordion": pkg("ui", "src", "lists", "accordion", "index.tsx"),
  "@chatool/ui/list": pkg("ui", "src", "lists", "list", "index.tsx"),
  "@chatool/ui/tree-view": pkg("ui", "src", "lists", "tree-view", "index.tsx"),
  "@chatool/ui/menu": pkg("ui", "src", "menus", "menu", "index.tsx"),
  "@chatool/ui/dialog": pkg("ui", "src", "dialogs", "dialog", "index.tsx"),
  "@chatool/ui/app-bar": pkg("ui", "src", "app-bars", "app-bar", "index.tsx"),
  "@chatool/ui/navigation-bar": pkg(
    "ui",
    "src",
    "navigation",
    "navigation-bar",
    "index.tsx",
  ),
  "@chatool/ui/navigation-rail": pkg(
    "ui",
    "src",
    "navigation",
    "navigation-rail",
    "index.tsx",
  ),
  "@chatool/ui/data-table": pkg(
    "ui",
    "src",
    "tables",
    "data-table",
    "index.tsx",
  ),
  "@chatool/ui/breadcrumbs": pkg(
    "ui",
    "src",
    "navigation",
    "breadcrumbs",
    "index.tsx",
  ),
  "@chatool/ui/pagination": pkg(
    "ui",
    "src",
    "navigation",
    "pagination",
    "index.tsx",
  ),
  "@chatool/ui/adaptive-layout": pkg(
    "ui",
    "src",
    "layouts",
    "adaptive-layout",
    "index.tsx",
  ),
  "@chatool/ui/image-list": pkg(
    "ui",
    "src",
    "lists",
    "image-list",
    "index.tsx",
  ),
  // add one line per new @chatool/ui component subpath
};

/**
 * Icons are a wildcard subpath (`@chatool/icons/<Name>` → `src/<Name>.tsx`),
 * expressed as a Vite regex alias. (The playground covers this with a
 * `@chatool/icons/*` tsconfig `paths` entry.)
 */
export const iconsSrcDir = pkg("icons", "src");
