import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input";
import { DialogClose } from "@radix-ui/react-dialog";
import { Label } from "@radix-ui/react-label";
import { useActionState } from "react";
import { createEvent } from "@/app/actions/dashboard/event";
import { redirect } from "next/navigation";

export default function CreateEventDialog() {
  const [state, formAction, isPending] = useActionState(createEvent, {
    status: false,
    message: ""
  })

  if (state.status) {
    redirect("/dashboard/events")
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Create Event</Button>
      </DialogTrigger>
      <DialogContent>
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle>Create a New Event</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">Name</Label>
              <Input disabled={isPending} required id="name" name="name" placeholder="Event Name" />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="description">Description</Label>
              <Textarea disabled={isPending} className="min-h-50" name="description" placeholder="Project description(optional)" />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-3">
            <DialogClose asChild>
              <Button disabled={isPending} variant="secondary">Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>{(!isPending) ? "Create Event" : "Loading..."}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog >
  );
}
