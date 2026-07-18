import { notFound } from "next/navigation";
import { getNoteById } from "@/lib/notes/actions";
import { NoteForm } from "@/components/notes/note-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type EditNotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditNotePage({ params }: EditNotePageProps) {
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
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Edit note</h1>
        <p className="mt-2 text-muted-foreground">Update the title or content of your note.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{note.title}</CardTitle>
          <CardDescription>Changes are saved to your local database.</CardDescription>
        </CardHeader>
        <CardContent>
          <NoteForm note={note} />
        </CardContent>
      </Card>
    </div>
  );
}
