"use client";

import { useState } from "react";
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
  DialogSupportingText,
  DialogTrigger,
  dialog,
} from "@chatool/ui/dialog";
import Button from "@chatool/ui/button";
import TextField from "@chatool/ui/text-field";
import DeleteOutlined from "@chatool/icons/DeleteOutlined";

/** `dialog.confirm()` / `dialog.alert()` through a `DialogHost`. */
export function DialogImperativeDemo() {
  const [log, setLog] = useState("—");
  return (
    <div className="gap-3 flex items-center">
      <DialogHost />
      <Button
        variant="tonal"
        onClick={async () => {
          const ok = await dialog.confirm({
            icon: <DeleteOutlined />,
            headline: "Delete 3 photos?",
            supportingText: "They'll be removed from all synced devices.",
            confirmLabel: "Delete",
            destructive: true,
          });
          if (ok) {
            await dialog.alert({
              headline: "Deleted",
              supportingText: "3 photos removed.",
            });
          }
          setLog(`confirm → ${ok}`);
        }}
      >
        dialog.confirm()
      </Button>
      <span className="text-label-medium text-on-surface-variant">{log}</span>
    </div>
  );
}

/** An async confirm that holds the dialog open, then reports the result. */
export function DialogAsyncDemo() {
  const [result, setResult] = useState("—");
  return (
    <div className="gap-3 flex items-center">
      <Dialog
        onOpenChange={(open, details) => {
          if (!open)
            setResult(`${details.reason} ${details.returnValue ?? ""}`);
        }}
      >
        <DialogTrigger asChild>
          <Button variant="outlined">Async archive</Button>
        </DialogTrigger>
        <DialogContent closeButton>
          <DialogHeadline>Archive project?</DialogHeadline>
          <DialogSupportingText>
            The action spins for 1.2s while the dialog holds open.
          </DialogSupportingText>
          <DialogActions>
            <DialogAction>Cancel</DialogAction>
            <DialogAction
              value="archive"
              onClick={() =>
                new Promise((resolve) => setTimeout(resolve, 1200))
              }
            >
              Archive
            </DialogAction>
          </DialogActions>
        </DialogContent>
      </Dialog>
      <span className="text-label-medium text-on-surface-variant">
        {result}
      </span>
    </div>
  );
}

/** Full-screen form (`adaptive`: basic from 600dp up). */
export function DialogFullScreenDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>New event (full-screen)</Button>
      </DialogTrigger>
      <DialogContent variant="full-screen">
        <DialogForm>
          <DialogHeader>
            <DialogCloseButton />
            <DialogHeadline>New event</DialogHeadline>
            <DialogAction type="submit" value="save">
              Save
            </DialogAction>
          </DialogHeader>
          <DialogBody>
            <div className="gap-4 flex flex-col [&>*]:w-full">
              <TextField
                variant="outlined"
                label="Event name"
                name="name"
                required
              />
              <TextField variant="outlined" label="Location" name="location" />
              <TextField
                variant="outlined"
                label="Notes"
                name="notes"
                multiline
                minRows={4}
              />
            </div>
          </DialogBody>
        </DialogForm>
      </DialogContent>
    </Dialog>
  );
}
