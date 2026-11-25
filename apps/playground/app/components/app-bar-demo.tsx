"use client";

import { useId, useRef, useState } from "react";
import AppBar, {
  AppBarIconButton,
  AppBarSearch,
  type AppBarScrollBehavior,
} from "@chatool/ui/app-bar";
import Dialog, {
  DialogContent,
  DialogHeadline,
  DialogTrigger,
} from "@chatool/ui/dialog";
import ArrowBackOutlined from "@chatool/icons/ArrowBackOutlined";
import SearchOutlined from "@chatool/icons/SearchOutlined";
import StarOutlined from "@chatool/icons/StarOutlined";
import StarFilled from "@chatool/icons/StarFilled";

const trails = [
  "Juniper Ridge",
  "Cascade Falls",
  "Cedar Grove",
  "Summit Lake",
  "Fern Canyon",
  "Pine Meadow",
  "Granite Pass",
  "Willow Creek",
  "Eagle Bluff",
  "Aspen Loop",
];

export function AppBarDemo() {
  const scrollId = useId();
  const searchId = useId();
  const searchField = useRef<HTMLInputElement>(null);
  const [behavior, setBehavior] = useState<AppBarScrollBehavior>(
    "exit-until-collapsed",
  );
  const [saved, setSaved] = useState(false);
  const [query, setQuery] = useState("");
  const matches = trails.filter((trail) =>
    trail.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <div className="gap-4 lg:grid-cols-2 grid w-full">
      <div className="min-w-0 gap-2 grid">
        <label className="gap-4 flex items-center justify-between text-label-large">
          Scroll behavior
          <select
            className="px-2 py-1 rounded-sm border border-outline"
            value={behavior}
            onChange={(event) =>
              setBehavior(event.target.value as AppBarScrollBehavior)
            }
          >
            <option value="none">Static</option>
            <option value="pinned">Pinned</option>
            <option value="enter-always">Enter always</option>
            <option value="exit-until-collapsed">Exit until collapsed</option>
          </select>
        </label>
        <section
          id={scrollId}
          tabIndex={0}
          aria-label="Trail guide scroll demo"
          className="h-80 overflow-auto rounded-xl border border-outline-variant"
        >
          <AppBar
            variant="large-flexible"
            headline="Trail guide"
            headlineAs="h3"
            subtitle="Pacific Northwest"
            scrollBehavior={behavior}
            scrollContainer={scrollId}
            navigation={
              <AppBarIconButton asChild aria-label="Back to catalog">
                <a href="#app-bar-demo">
                  <ArrowBackOutlined />
                </a>
              </AppBarIconButton>
            }
            actions={
              <AppBarIconButton
                variant="tonal"
                aria-label="Save trail guide"
                selected={saved}
                selectedIcon={<StarFilled />}
                onClick={() => setSaved(!saved)}
              >
                <StarOutlined />
              </AppBarIconButton>
            }
          />
          <ul className="space-y-2 px-4 pt-2 pb-4">
            {trails.map((trail) => (
              <li
                key={trail}
                className="p-3 rounded-lg bg-surface-container-low text-body-medium"
              >
                {trail}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section
        aria-label="Trail search demo"
        className="min-w-0 self-end overflow-clip rounded-xl border border-outline-variant"
      >
        <Dialog
          onOpenChange={(open) => {
            if (open) setQuery("");
          }}
        >
          <AppBar
            variant="search"
            search={
              <DialogTrigger asChild>
                <AppBarSearch
                  label="Search trails"
                  leadingIcon={<SearchOutlined />}
                />
              </DialogTrigger>
            }
            actions={
              <span
                aria-label="Alex Morgan"
                role="img"
                className="me-2 size-8 flex items-center justify-center rounded-full bg-tertiary-container text-label-medium text-on-tertiary-container"
              >
                AM
              </span>
            }
          />
          <DialogContent
            variant="adaptive"
            initialFocus={searchField}
            closeButton
          >
            <DialogHeadline>Find a trail</DialogHeadline>
            <label htmlFor={searchId} className="sr-only">
              Search trails
            </label>
            <input
              ref={searchField}
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by trail name"
              className="px-5 py-4 w-full rounded-full bg-surface-container-high text-body-large"
            />
            <p
              className="mt-4 text-body-medium text-on-surface-variant"
              aria-live="polite"
            >
              {matches.length === 1
                ? "1 trail found"
                : `${matches.length} trails found`}
            </p>
            <ul className="divide-y divide-outline-variant">
              {matches.map((trail) => (
                <li key={trail} className="py-3">
                  {trail}
                </li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
        <ul className="space-y-2 px-4 pt-2 pb-4">
          {trails.slice(0, 4).map((trail) => (
            <li
              key={trail}
              className="p-3 rounded-lg bg-surface-container-low text-body-medium"
            >
              {trail}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
