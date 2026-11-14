import {
  type DialogAlertOptions,
  type DialogConfirmOptions,
  type DialogEntry,
  type DialogHandle,
  type DialogOptions,
  type DialogStore,
} from "./dialog.types";

/*
 * A framework-free store of **imperative dialogs** — `dialog.confirm()`,
 * `dialog.alert()`, `dialog.show()` — rendered by a `DialogHost`. Each entry
 * resolves a promise with the chosen action's `value` (`null` when
 * dismissed) as soon as it starts closing, then stays in the list until its
 * exit motion has finished. React reads it through `useSyncExternalStore`;
 * snapshots are immutable.
 */

interface Record {
  entry: DialogEntry;
  resolve: (value: string | null) => void;
  settled: boolean;
}

let counter = 0;
const nextId = () => `chatool-dialog-${(counter += 1)}`;

const activeElement = (): HTMLElement | null => {
  if (typeof document === "undefined") return null;
  let element = document.activeElement;
  while (element?.shadowRoot?.activeElement) {
    element = element.shadowRoot.activeElement;
  }
  return element instanceof HTMLElement && element !== document.body
    ? element
    : null;
};

/** Creates an independent store for a scoped `DialogHost`. */
export const createDialogStore = (): DialogStore => {
  let records: Record[] = [];
  let snapshot: readonly DialogEntry[] = [];
  const listeners = new Set<() => void>();

  const emit = () => {
    snapshot = records.map((record) => record.entry);
    for (const listener of listeners) listener();
  };

  const find = (id: string) => records.find((r) => r.entry.id === id);

  const close = (id: string, value: string | null = null) => {
    const record = find(id);
    if (!record || !record.entry.open) return;
    record.entry = { ...record.entry, open: false };
    if (!record.settled) {
      record.settled = true;
      record.resolve(value);
      try {
        record.entry.options.onClose?.(value);
      } catch (error) {
        queueMicrotask(() => {
          throw error;
        });
      }
    }
    emit();
  };

  const remove = (id: string) => {
    const before = records.length;
    records = records.filter((r) => r.entry.id !== id || r.entry.open);
    if (records.length !== before) emit();
  };

  const update = (id: string, patch: Partial<Omit<DialogOptions, "id">>) => {
    const record = find(id);
    if (!record) return;
    record.entry = {
      ...record.entry,
      version: record.entry.version + 1,
      options: { ...record.entry.options, ...patch },
    };
    emit();
  };

  const results = new WeakMap<Record, Promise<string | null>>();
  const handleFor = (record: Record): DialogHandle => {
    const { id } = record.entry;
    return {
      id,
      result: results.get(record) ?? Promise.resolve(null),
      update: (patch) => update(id, patch),
      close: (value = null) => close(id, value),
    };
  };

  const show = (options: DialogOptions): DialogHandle => {
    const { id: requested, ...rest } = options;
    const id = requested ?? nextId();
    const existing = find(id);
    if (existing?.entry.open) {
      update(id, rest);
      return handleFor(existing);
    }

    let resolve!: (value: string | null) => void;
    const result = new Promise<string | null>((done) => {
      resolve = done;
    });
    const record: Record = {
      entry: {
        id,
        version: 0,
        open: true,
        options: rest,
        trigger: activeElement(),
        close: (value) => close(id, value),
        remove: () => remove(id),
      },
      resolve,
      settled: false,
    };
    results.set(record, result);
    // A closed entry with the same id that is still animating out yields.
    records = [...records.filter((r) => r.entry.id !== id), record];
    emit();
    return handleFor(record);
  };

  const confirm = ({
    confirmLabel,
    dismissLabel,
    confirmVariant,
    destructive = false,
    onConfirm,
    ...options
  }: DialogConfirmOptions) =>
    show({
      ...options,
      actions: [
        {
          label: dismissLabel,
          kind: "dismiss",
          value: "dismiss",
          autoFocus: destructive,
        },
        {
          label: confirmLabel,
          kind: "confirm",
          value: "confirm",
          variant: confirmVariant,
          onClick: onConfirm,
        },
      ],
    }).result.then((value) => value === "confirm");

  const alert = ({ acknowledgeLabel, ...options }: DialogAlertOptions) =>
    show({
      ...options,
      actions: [
        { label: acknowledgeLabel, kind: "acknowledge", value: "acknowledge" },
      ],
    }).result.then(() => undefined);

  return {
    show,
    confirm,
    alert,
    close,
    closeAll: () => {
      for (const record of records) close(record.entry.id, null);
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot: () => snapshot,
  };
};

const globalStore = createDialogStore();

/**
 * Imperative MD3 dialogs, rendered by a `<DialogHost />` near the root of
 * the app:
 *
 * ```ts
 * if (await dialog.confirm({ headline: "Discard draft?", confirmLabel: "Discard" })) …
 * await dialog.alert({ headline: "Couldn't sync", supportingText: "Check your connection." });
 * const { result } = dialog.show({ headline: "Ringtone", content: <List … />, actions: […] });
 * ```
 *
 * `show()` resolves with the chosen action's `value` (`null` when
 * dismissed); `confirm()` with `true` / `false`; `alert()` when
 * acknowledged. Focus returns to whatever was focused when it was called.
 */
export const dialog: Omit<DialogStore, "subscribe" | "getSnapshot"> & {
  /** The global store (for a `DialogHost store={…}` or tests). */
  readonly store: DialogStore;
} = {
  show: globalStore.show,
  confirm: globalStore.confirm,
  alert: globalStore.alert,
  close: globalStore.close,
  closeAll: globalStore.closeAll,
  store: globalStore,
};
