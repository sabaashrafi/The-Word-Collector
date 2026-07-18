import Link from "next/link";
import { getAllNotes } from "@/lib/notes/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate, truncate } from "@/utils/date";

export async function NoteList() {
  const notes = await getAllNotes();

  if (notes.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No notes yet</CardTitle>
          <CardDescription>Create your first note to get started.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {notes.map((note) => (
        <Link key={note.id} href={`/notes/${note.id}`} className="block">
          <Card className="transition-colors hover:border-primary/40">
            <CardHeader>
              <CardTitle>{note.title}</CardTitle>
              <CardDescription>Updated {formatDate(note.updatedAt)}</CardDescription>
            </CardHeader>
            {note.content ? (
              <CardContent>
                <p className="text-sm text-muted-foreground">{truncate(note.content, 160)}</p>
              </CardContent>
            ) : null}
          </Card>
        </Link>
      ))}
    </div>
  );
}
