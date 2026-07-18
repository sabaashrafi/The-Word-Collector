import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoteById } from "@/lib/notes/actions";
import { DeleteNoteButton } from "@/components/notes/delete-note-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/utils/date";

type NoteDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
  const { id } = await params;
  const noteId = Number(id);

  if (!Number.isInteger(noteId) || noteId <= 0) {
    notFound();
  }

  const note = await getNoteById(noteId);
  if (!note) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">{note.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Updated {formatDate(note.updatedAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/notes/${note.id}/edit`}
            className="inline-flex h-9 items-center rounded-lg bg-secondary px-3 text-sm font-medium text-secondary-foreground"
          >
            Edit
          </Link>
          <DeleteNoteButton noteId={note.id} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Content</CardTitle>
          <CardDescription>Created {formatDate(note.createdAt)}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-sm leading-7">
            {note.content || "This note has no content."}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
