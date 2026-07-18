import Link from "next/link";
import { Suspense } from "react";
import { NoteList } from "@/components/notes/note-list";
import { Spinner } from "@/components/ui/spinner";

export default function NotesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Notes</h1>
          <p className="mt-2 text-muted-foreground">Create, edit, and manage your personal notes.</p>
        </div>
        <Link
          href="/notes/new"
          className="inline-flex h-10 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
        >
          New note
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="flex justify-center py-12">
            <Spinner className="h-8 w-8" />
          </div>
        }
      >
        <NoteList />
      </Suspense>
    </div>
  );
}
