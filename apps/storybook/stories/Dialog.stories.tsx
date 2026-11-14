import { useRef, useState } from "react";
import type * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Dialog, {
  DialogAction,
  DialogActions,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogForm,
  DialogHeader,
  DialogHeadline,
  DialogHost,
  DialogIcon,
  DialogSupportingText,
  DialogTrigger,
  createDialogStore,
  dialog,
  useDialog,
  type DialogChangeDetails,
  type DialogContentProps,
  type DialogPosition,
} from "@chatool/ui/dialog";
import Button from "@chatool/ui/button";
import Checkbox from "@chatool/ui/checkbox";
import Divider from "@chatool/ui/divider";
import Radio from "@chatool/ui/radio";
import RadioGroup from "@chatool/ui/radio-group";
import TextField from "@chatool/ui/text-field";
import DeleteOutlined from "@chatool/icons/DeleteOutlined";
import InfoOutlined from "@chatool/icons/InfoOutlined";
import LockOutlined from "@chatool/icons/LockOutlined";
import MailOutlined from "@chatool/icons/MailOutlined";
import NotificationsOutlined from "@chatool/icons/NotificationsOutlined";
import WarningOutlined from "@chatool/icons/WarningOutlined";

type PlaygroundArgs = Pick<
  DialogContentProps,
  | "variant"
  | "position"
  | "density"
  | "role"
  | "dismissible"
  | "instant"
  | "trapFocus"
> & {
  icon: boolean;
  closeButton: boolean;
  dir: "ltr" | "rtl";
};

const meta: Meta<PlaygroundArgs> = {
  title: "UI/Dialog",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    variant: "basic",
    position: "center",
    density: "default",
    role: undefined,
    dismissible: true,
    instant: false,
    trapFocus: true,
    icon: false,
    closeButton: false,
    dir: "ltr",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["basic", "full-screen", "adaptive"],
    },
    position: {
      control: "select",
      options: [
        "center",
        "top",
        "bottom",
        "start",
        "end",
        "top-start",
        "top-end",
        "bottom-start",
        "bottom-end",
      ],
    },
    density: { control: "inline-radio", options: ["default", "compact"] },
    role: {
      control: "inline-radio",
      options: [undefined, "alertdialog", "dialog"],
    },
    dismissible: { control: "boolean" },
    instant: { control: "boolean" },
    trapFocus: { control: "boolean" },
    icon: { control: "boolean" },
    closeButton: { control: "boolean" },
    dir: { control: "inline-radio", options: ["ltr", "rtl"] },
  },
};

export default meta;
type Story = StoryObj<PlaygroundArgs>;

const Caption = ({ children }: { children: React.ReactNode }) => (
  <span className="text-label-medium text-on-surface-variant">{children}</span>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <div className="gap-4 flex flex-wrap items-center justify-center">
    {children}
  </div>
);

const LOREM =
  "Dialogs disable all app functionality when they appear, and remain on screen until confirmed, dismissed, or a required action has been taken. They are purposefully interruptive, so use them sparingly.";

/**
 * Every control at once on MD3's canonical alert: a headline that asks a
 * specific question, supporting text that explains it, and a dismissive +
 * confirming action (confirm closest to the edge). Keyboard: focus lands on
 * the first action, Tab / Shift+Tab cycle, Escape closes, focus returns to
 * the trigger.
 */
export const Playground: Story = {
  render: ({ dir, icon, closeButton, ...content }) => (
    <div dir={dir}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="tonal">Open dialog</Button>
        </DialogTrigger>
        <DialogContent {...content} closeButton={closeButton}>
          {icon && (
            <DialogIcon>
              <DeleteOutlined />
            </DialogIcon>
          )}
          <DialogHeadline>Permanently delete?</DialogHeadline>
          <DialogSupportingText>
            Deleting the selected messages will also remove them from all synced
            devices.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Cancel</DialogAction>
            <DialogAction value="delete">Delete</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </div>
  ),
};

/**
 * The shorthand props build the common layout in one line: `icon`,
 * `headline`, `supportingText`, `actions`, `closeButton`.
 */
export const Shorthand: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outlined">Reset settings</Button>
      </DialogTrigger>
      <DialogContent
        icon={<WarningOutlined />}
        headline="Reset app settings?"
        supportingText="This resets your preferences to their defaults. Your files and accounts are not affected."
        actions={
          <>
            <DialogAction>Cancel</DialogAction>
            <DialogAction value="reset">Reset</DialogAction>
          </>
        }
      />
    </Dialog>
  ),
};

/**
 * MD3 anatomy: **hero icon** (24dp, `secondary`) — with it the headline
 * centers; without it, both start-align.
 */
export const HeroIcon: Story = {
  render: () => (
    <Row>
      <Dialog>
        <DialogTrigger asChild>
          <Button>With icon</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogIcon>
            <LockOutlined />
          </DialogIcon>
          <DialogHeadline>Turn on screen lock?</DialogHeadline>
          <DialogSupportingText>
            A screen lock keeps your messages private if your device is lost or
            stolen.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Not now</DialogAction>
            <DialogAction value="on">Turn on</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outlined">Without icon</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeadline>Turn on screen lock?</DialogHeadline>
          <DialogSupportingText>
            A screen lock keeps your messages private if your device is lost or
            stolen.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Not now</DialogAction>
            <DialogAction value="on">Turn on</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </Row>
  ),
};

/**
 * MD3: "a single action may be provided only if it's an acknowledgement".
 * No headline: the dialog needs an `aria-label`.
 */
export const Acknowledgement: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outlined">Show notice</Button>
      </DialogTrigger>
      <DialogContent aria-label="Backup complete" role="dialog">
        <DialogSupportingText>
          Your photos were backed up. You can free up space on this device from
          Settings.
        </DialogSupportingText>
        <DialogActions>
          <DialogAction>Got it</DialogAction>
        </DialogActions>
      </DialogContent>
    </Dialog>
  ),
};

const RINGTONES = [
  "None",
  "Callisto",
  "Ganymede",
  "Luna",
  "Oberon",
  "Phobos",
  "Dione",
  "Titan",
  "Europa",
  "Io",
  "Rhea",
  "Triton",
];

/**
 * A **scrolling** picker: the headline and actions stay pinned while the
 * list scrolls, and MD3's dividers appear only while content is scrolled
 * away beneath them (`dividers="auto"`). A picker isn't an alert, so it is
 * `role="dialog"`; the confirm stays disabled until a choice is made (MD3:
 * "disable confirming actions until a choice is made").
 */
export const ScrollingPicker: Story = {
  render: () => {
    const Picker = () => {
      const [value, setValue] = useState<string | null>(null);
      const [chosen, setChosen] = useState("Callisto");
      return (
        <Dialog
          onOpenChange={(open, details) => {
            if (!open && details.returnValue === "ok" && value) {
              setChosen(value);
            }
            if (open) setValue(null);
          }}
        >
          <DialogTrigger asChild>
            <Button variant="outlined">Ringtone: {chosen}</Button>
          </DialogTrigger>
          <DialogContent role="dialog" className="max-h-[26rem]">
            <DialogHeadline>Phone ringtone</DialogHeadline>
            <DialogBody>
              <RadioGroup
                aria-label="Ringtones"
                value={value}
                onValueChange={(next) => setValue(next)}
                itemsClassName="gap-0"
              >
                {RINGTONES.map((name) => (
                  <Radio key={name} value={name} label={name} />
                ))}
              </RadioGroup>
            </DialogBody>
            <DialogActions>
              <DialogAction>Cancel</DialogAction>
              <DialogAction value="ok" disabled={value === null}>
                OK
              </DialogAction>
            </DialogActions>
          </DialogContent>
        </Dialog>
      );
    };
    return <Picker />;
  },
};

/**
 * Long content: `describe={false}` (APG: structured content reads better
 * navigated than announced) and `initialFocus="surface"` so a screen reader
 * starts at the top instead of jumping to the actions. The dividers show
 * while there's more above / below; `always` / `never` force them.
 */
export const LongContent: Story = {
  render: () => (
    <Row>
      {(["auto", "always", "never"] as const).map((dividers) => (
        <Dialog key={dividers}>
          <DialogTrigger asChild>
            <Button variant="outlined">dividers=&quot;{dividers}&quot;</Button>
          </DialogTrigger>
          <DialogContent
            role="dialog"
            describe={false}
            initialFocus="surface"
            className="max-h-[28rem]"
          >
            <DialogHeadline>Terms of service</DialogHeadline>
            <DialogBody dividers={dividers}>
              {Array.from({ length: 6 }, (_, index) => (
                <DialogSupportingText key={index}>{LOREM}</DialogSupportingText>
              ))}
            </DialogBody>
            <DialogActions>
              <DialogAction>Decline</DialogAction>
              <DialogAction value="accept">Accept</DialogAction>
            </DialogActions>
          </DialogContent>
        </Dialog>
      ))}
    </Row>
  ),
};

/**
 * **Stacked actions.** `layout="auto"` (default) keeps one row while the
 * buttons fit and stacks them — confirming action **on top**, as MD3 and
 * Compose do — when they don't. `stacked` forces it; `justify` aligns
 * (`between` puts a neutral action at the start).
 */
export const ActionLayouts: Story = {
  render: () => (
    <Row>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outlined">Auto (wraps)</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeadline>Use location service?</DialogHeadline>
          <DialogSupportingText>
            Let the app help determine location. This means sending anonymous
            location data, even when no apps are running.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Don&apos;t allow location access</DialogAction>
            <DialogAction value="allow">Allow while using the app</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outlined">Stacked</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeadline>Save to drafts?</DialogHeadline>
          <DialogSupportingText>
            Your message hasn&apos;t been sent yet.
          </DialogSupportingText>
          <DialogActions layout="stacked">
            <DialogAction>Discard</DialogAction>
            <DialogAction value="save">Save draft</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outlined">Neutral at start</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeadline>Sync paused</DialogHeadline>
          <DialogSupportingText>
            Sync resumes when you&apos;re back on Wi-Fi.
          </DialogSupportingText>
          <DialogActions justify="between">
            <DialogAction value="settings">Settings</DialogAction>
            <DialogAction>OK</DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outlined">Emphasized confirm</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeadline>Publish your story?</DialogHeadline>
          <DialogSupportingText>
            It will be visible to everyone who follows you.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Cancel</DialogAction>
            <DialogAction variant="filled" value="publish">
              Publish
            </DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
    </Row>
  ),
};

const EventForm = () => (
  <div className="gap-4 flex flex-col [&>*]:w-full">
    <TextField variant="outlined" label="Event name" name="name" required />
    <Divider />
    <div className="gap-4 grid grid-cols-2">
      <TextField variant="outlined" label="From" name="from" type="date" />
      <TextField variant="outlined" label="To" name="to" type="date" />
    </div>
    <Checkbox label="All day" name="allDay" />
    <TextField
      variant="outlined"
      label="Description"
      name="description"
      multiline
      minRows={3}
    />
  </div>
);

/**
 * **Full-screen** (MD3: for compact windows; tasks with several steps,
 * keyboard input, unsaved changes). The header holds the ✕ ("the only
 * navigation option"), a `title-large` headline and the confirm. The header
 * turns `surface-container` once the content scrolls. Closing with unsaved
 * changes asks first (MD3: "a basic dialog appears … to confirm selections
 * should be discarded") — `details.cancel()` + `dialog.confirm()`.
 */
export const FullScreen: Story = {
  parameters: { layout: "fullscreen" },
  render: () => {
    const Demo = () => {
      const [open, setOpen] = useState(false);
      const dirty = useRef(false);
      const onOpenChange = (next: boolean, details: DialogChangeDetails) => {
        if (next) {
          dirty.current = false;
          setOpen(true);
          return;
        }
        if (dirty.current && details.reason !== "form") {
          details.cancel();
          void dialog
            .confirm({
              headline: "Discard changes?",
              supportingText: "Your event hasn't been saved.",
              confirmLabel: "Discard",
              dismissLabel: "Keep editing",
              destructive: true,
            })
            .then((discard) => discard && setOpen(false));
          return;
        }
        setOpen(false);
      };
      return (
        <div className="p-6 flex justify-center">
          <DialogHost />
          <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>
              <Button>New event</Button>
            </DialogTrigger>
            <DialogContent variant="full-screen">
              <DialogForm
                onChange={() => {
                  dirty.current = true;
                }}
              >
                <DialogHeader>
                  <DialogCloseButton />
                  <DialogHeadline>New event</DialogHeadline>
                  <DialogAction type="submit" value="save">
                    Save
                  </DialogAction>
                </DialogHeader>
                <DialogBody>
                  <EventForm />
                </DialogBody>
              </DialogForm>
            </DialogContent>
          </Dialog>
        </div>
      );
    };
    return <Demo />;
  },
};

/** The confirm moves to the header only when the layout is full-screen. */
const AdaptiveParts = () => {
  const { layout } = useDialog();
  const save = (
    <DialogAction type="submit" value="save">
      Save
    </DialogAction>
  );
  return (
    <DialogForm>
      <DialogHeader>
        {layout === "full-screen" && <DialogCloseButton />}
        <DialogHeadline>Add contact</DialogHeadline>
        {layout === "full-screen" && save}
      </DialogHeader>
      <DialogBody>
        <div className="gap-4 pt-2 flex flex-col [&>*]:w-full">
          <TextField variant="outlined" label="Name" name="name" required />
          <TextField
            variant="outlined"
            label="Email"
            name="email"
            type="email"
          />
          <TextField variant="outlined" label="Phone" name="phone" type="tel" />
        </div>
      </DialogBody>
      {layout === "basic" && (
        <DialogActions>
          <DialogClose asChild>
            <Button variant="text">Cancel</Button>
          </DialogClose>
          {save}
        </DialogActions>
      )}
    </DialogForm>
  );
};

/**
 * **Adaptive** (MD3: "a full-screen dialog can change into a basic dialog at
 * larger breakpoints"): full-screen below 600dp, basic from 600dp. Resize
 * the canvas (or use the mobile viewport) while it's open. `useDialog()`
 * tells the parts which layout they're in.
 */
export const Adaptive: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add contact</Button>
      </DialogTrigger>
      <DialogContent variant="adaptive" role="dialog">
        <AdaptiveParts />
      </DialogContent>
    </Dialog>
  ),
};

const POSITIONS: DialogPosition[] = [
  "top-start",
  "top",
  "top-end",
  "start",
  "center",
  "end",
  "bottom-start",
  "bottom",
  "bottom-end",
];

/**
 * **Custom positioning** (MD3: "basic dialogs can be custom-positioned
 * anywhere on larger screens, respecting [a 56dp] margin"). Bottom positions
 * rise from below. Logical, so RTL mirrors them.
 */
export const Positions: Story = {
  render: () => (
    <div className="gap-3 grid grid-cols-3">
      {POSITIONS.map((position) => (
        <Dialog key={position}>
          <DialogTrigger asChild>
            <Button variant="outlined">{position}</Button>
          </DialogTrigger>
          <DialogContent
            position={position}
            headline="Positioned dialog"
            supportingText={`position="${position}" — 56dp from the window edges on medium+ windows.`}
            actions={<DialogAction>Close</DialogAction>}
          />
        </Dialog>
      ))}
    </div>
  ),
};

/**
 * **Density.** `compact` is Compose's precision-pointer sizing for desktop
 * UIs: 20dp padding, 16dp from the body to the actions, a 20 / 26 headline.
 */
export const Density: Story = {
  render: () => (
    <Row>
      {(["default", "compact"] as const).map((density) => (
        <Dialog key={density}>
          <DialogTrigger asChild>
            <Button variant="outlined">{density}</Button>
          </DialogTrigger>
          <DialogContent density={density} icon={<MailOutlined />}>
            <DialogHeadline>Send the email?</DialogHeadline>
            <DialogSupportingText>
              It will be delivered to 12 recipients.
            </DialogSupportingText>
            <DialogActions>
              <DialogAction>Cancel</DialogAction>
              <DialogAction value="send">Send</DialogAction>
            </DialogActions>
          </DialogContent>
        </Dialog>
      ))}
    </Row>
  ),
};

/**
 * **Async actions.** Return a promise from `onClick`: the button spins and
 * the dialog holds open (Escape, scrim and ✕ are ignored) until it settles;
 * it closes on success and stays open on failure so the person can retry.
 */
export const AsyncAction: Story = {
  render: () => {
    const Demo = () => {
      const [fail, setFail] = useState(true);
      return (
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="tonal">Archive project</Button>
          </DialogTrigger>
          <DialogContent closeButton>
            <DialogHeadline>Archive “Apollo”?</DialogHeadline>
            <DialogSupportingText>
              {fail
                ? "The first attempt fails (the dialog stays open); the retry succeeds."
                : "Archived projects are read-only."}
            </DialogSupportingText>
            <DialogActions>
              <DialogAction>Cancel</DialogAction>
              <DialogAction
                value="archive"
                onClick={() =>
                  new Promise<void>((resolve, reject) =>
                    setTimeout(() => {
                      if (fail) {
                        setFail(false);
                        reject(new Error("network"));
                      } else {
                        resolve();
                      }
                    }, 1500),
                  )
                }
              >
                Archive
              </DialogAction>
            </DialogActions>
          </DialogContent>
        </Dialog>
      );
    };
    return <Demo />;
  },
};

/**
 * **Forms.** `DialogForm` is a `<form method="dialog">`: Enter submits,
 * native validation runs, and a successful submit closes the dialog (after
 * the exit motion) with the submitter's `value` as the return value.
 */
export const Form: Story = {
  render: () => {
    const Demo = () => {
      const [result, setResult] = useState("—");
      return (
        <div className="gap-3 flex flex-col items-center">
          <Dialog
            onOpenChange={(open, details) => {
              if (!open) {
                setResult(
                  `${details.reason}${details.returnValue ? ` → ${details.returnValue}` : ""}`,
                );
              }
            }}
          >
            <DialogTrigger asChild>
              <Button>Rename file</Button>
            </DialogTrigger>
            <DialogContent role="dialog">
              <DialogForm>
                <DialogHeadline>Rename</DialogHeadline>
                <DialogBody>
                  <TextField
                    variant="outlined"
                    label="File name"
                    name="name"
                    defaultValue="Quarterly report.pdf"
                    required
                    className="pt-1"
                  />
                </DialogBody>
                <DialogActions>
                  <DialogAction value="cancel">Cancel</DialogAction>
                  <DialogAction type="submit" value="rename">
                    Rename
                  </DialogAction>
                </DialogActions>
              </DialogForm>
            </DialogContent>
          </Dialog>
          <Caption>Last close: {result}</Caption>
        </div>
      );
    };
    return <Demo />;
  },
};

const scopedStore = createDialogStore();

/**
 * **Imperative API.** Render a `<DialogHost />` once, then
 * `await dialog.confirm(…)` → `true` / `false`, `dialog.alert(…)`, or
 * `dialog.show(…)` → the chosen action's `value` (`null` = dismissed).
 * `destructive` focuses the dismissive action first (APG). Labels can be
 * localized once on the host. A scoped store (`createDialogStore()`) drives
 * its own host.
 */
export const Imperative: Story = {
  render: () => {
    const Demo = () => {
      const [log, setLog] = useState("—");
      return (
        <div className="gap-4 flex flex-col items-center">
          <DialogHost store={scopedStore} labels={{ dismiss: "Cancel" }} />
          <Row>
            <Button
              onClick={async () => {
                const ok = await scopedStore.confirm({
                  icon: <DeleteOutlined />,
                  headline: "Delete 3 photos?",
                  supportingText:
                    "They'll be removed from all your synced devices.",
                  confirmLabel: "Delete",
                  destructive: true,
                });
                setLog(`confirm → ${ok}`);
              }}
            >
              confirm()
            </Button>
            <Button
              variant="tonal"
              onClick={async () => {
                await scopedStore.alert({
                  headline: "Couldn't sync",
                  supportingText: "Check your connection and try again.",
                });
                setLog("alert → acknowledged");
              }}
            >
              alert()
            </Button>
            <Button
              variant="outlined"
              onClick={async () => {
                const { result } = scopedStore.show({
                  icon: <NotificationsOutlined />,
                  headline: "Allow notifications?",
                  supportingText: "Get notified about new messages.",
                  closeButton: true,
                  actions: [
                    { label: "Don't allow", value: "deny" },
                    {
                      label: "Allow",
                      value: "allow",
                      onClick: () =>
                        new Promise((resolve) => setTimeout(resolve, 800)),
                    },
                  ],
                });
                setLog(`show → ${String(await result)}`);
              }}
            >
              show()
            </Button>
          </Row>
          <Caption>{log}</Caption>
        </div>
      );
    };
    return <Demo />;
  },
};

/**
 * **Required action.** `dismissible={false}`: Escape and the scrim don't
 * close it (MD3: "require a person to take action before it will close").
 */
export const RequiredAction: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="tonal">Accept updated terms</Button>
      </DialogTrigger>
      <DialogContent dismissible={false} icon={<InfoOutlined />}>
        <DialogHeadline>Updated terms</DialogHeadline>
        <DialogSupportingText>
          We&apos;ve updated our terms of service. Review and accept them to
          keep using the app.
        </DialogSupportingText>
        <DialogActions>
          <DialogAction value="review">Review</DialogAction>
          <DialogAction value="accept">Accept</DialogAction>
        </DialogActions>
      </DialogContent>
    </Dialog>
  ),
};

/**
 * **Accessibility.** An irreversible action focuses the least destructive
 * action first (`autoFocus`, APG); the ✕ has an accessible name and an
 * optional tooltip; the headline names the dialog, the supporting text
 * describes it; basic dialogs are `alertdialog` (MD3).
 */
export const Accessibility: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outlined" startIcon={<DeleteOutlined />}>
          Delete account
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogCloseButton label="Close dialog" tooltip />
        <DialogHeadline>Delete your account?</DialogHeadline>
        <DialogSupportingText>
          All of your data will be permanently removed. This can&apos;t be
          undone.
        </DialogSupportingText>
        <DialogActions>
          <DialogAction autoFocus>Keep account</DialogAction>
          <DialogAction value="delete">Delete</DialogAction>
        </DialogActions>
      </DialogContent>
    </Dialog>
  ),
};

/**
 * **Stacking.** A dialog can open another (each above the last in the top
 * layer); Escape closes one at a time and focus walks back.
 */
export const Nested: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="tonal">Open settings</Button>
      </DialogTrigger>
      <DialogContent role="dialog">
        <DialogHeadline>Backup settings</DialogHeadline>
        <DialogSupportingText>
          Backups run every night while charging.
        </DialogSupportingText>
        <DialogActions justify="between">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="text">Turn off…</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeadline>Turn off backups?</DialogHeadline>
              <DialogSupportingText>
                New photos won&apos;t be saved to your account.
              </DialogSupportingText>
              <DialogActions>
                <DialogAction>Cancel</DialogAction>
                <DialogAction value="off">Turn off</DialogAction>
              </DialogActions>
            </DialogContent>
          </Dialog>
          <DialogAction>Done</DialogAction>
        </DialogActions>
      </DialogContent>
    </Dialog>
  ),
};

/**
 * **Controlled** with every change reported: `onOpenChange(open, { reason,
 * returnValue })` and `onOpenChangeComplete` after the motion. `instant`
 * skips the motion.
 */
export const ControlledAndInstant: Story = {
  render: () => {
    const Demo = () => {
      const [open, setOpen] = useState(false);
      const [instant, setInstant] = useState(false);
      const [log, setLog] = useState<string[]>([]);
      const push = (line: string) =>
        setLog((all) => [line, ...all].slice(0, 6));
      return (
        <div className="gap-3 flex flex-col items-center">
          <Row>
            <Button onClick={() => setOpen(true)}>Open (controlled)</Button>
            <Checkbox
              label="instant"
              checked={instant}
              onChange={(event) => setInstant(event.currentTarget.checked)}
            />
          </Row>
          <Dialog
            open={open}
            onOpenChange={(next, details) => {
              push(
                `onOpenChange(${next}, ${details.reason}${details.returnValue ? `, ${details.returnValue}` : ""})`,
              );
              setOpen(next);
            }}
            onOpenChangeComplete={(next) => push(`complete(${next})`)}
          >
            <DialogContent instant={instant} closeButton>
              <DialogHeadline>Controlled dialog</DialogHeadline>
              <DialogSupportingText>
                Close it with Escape, the scrim, the ✕ or an action and watch
                the reasons.
              </DialogSupportingText>
              <DialogActions>
                <DialogAction value="no">No</DialogAction>
                <DialogAction value="yes">Yes</DialogAction>
              </DialogActions>
            </DialogContent>
          </Dialog>
          <pre className="text-body-small text-on-surface-variant">
            {log.join("\n") || "—"}
          </pre>
        </div>
      );
    };
    return <Demo />;
  },
};

/**
 * **Theming.** Every role reads a `--md-comp-dialog-*` token first:
 * container color / shape / max width, scrim opacity, headline color, …
 */
export const CustomTokens: Story = {
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outlined">Custom tokens</Button>
      </DialogTrigger>
      <DialogContent
        style={
          {
            "--md-comp-dialog-container-color":
              "var(--md-sys-color-tertiary-container)",
            "--md-comp-dialog-headline-color":
              "var(--md-sys-color-on-tertiary-container)",
            "--md-comp-dialog-supporting-text-color":
              "var(--md-sys-color-on-tertiary-container)",
            "--md-comp-dialog-icon-color": "var(--md-sys-color-tertiary)",
            "--md-comp-dialog-container-shape": "48px",
          } as React.CSSProperties
        }
        layerClassName="[--md-comp-dialog-scrim-opacity:0.5]"
        icon={<InfoOutlined />}
        headline="Tertiary dialog"
        supportingText="Container, shape, text, icon and scrim tokens overridden."
        actions={<DialogAction>Nice</DialogAction>}
      />
    </Dialog>
  ),
};
