"use client";

import { useActionState } from "react";
import Link from "next/link";
import {
  createNote,
  updateNote,
  type NoteFormState,
} from "@/lib/notes/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Note } from "@/db/schema";

const initialState: NoteFormState = {};

type NoteFormProps = {
  note?: Note;
};

export function NoteForm({ note }: NoteFormProps) {
  const action = note ? updateNote.bind(null, note.id) : createNote;

  const [state, formAction, pending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5">
      {state.error ? <Alert variant="destructive">{state.error}</Alert> : null}

      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          name="title"
          defaultValue={note?.title ?? ""}
          placeholder="Note title"
          required
        />
        {state.fieldErrors?.title?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.title[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={note?.content ?? ""}
          placeholder="Write your note..."
        />
        {state.fieldErrors?.content?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.content[0]}</p>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : note ? "Save changes" : "Create note"}
        </Button>
        <Link
          href={note ? `/notes/${note.id}` : "/notes"}
          className="inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
