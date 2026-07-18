"use client";

import { useTransition } from "react";
import { deleteNote } from "@/lib/notes/actions";
import { Button } from "@/components/ui/button";

export function DeleteNoteButton({ noteId }: { noteId: number }) {
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="danger"
      size="sm"
      disabled={pending}
      onClick={() => {
        if (!window.confirm("Delete this note? This action cannot be undone.")) {
          return;
        }

        startTransition(async () => {
          await deleteNote(noteId);
        });
      }}
    >
      {pending ? "Deleting..." : "Delete"}
    </Button>
  );
}
