import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { NoteForm } from "@/components/notes/note-form";

export default function NewNotePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">New note</h1>
        <p className="mt-2 text-muted-foreground">Add a new personal note.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Note details</CardTitle>
          <CardDescription>Title and content are stored locally in SQLite.</CardDescription>
        </CardHeader>
        <CardContent>
          <NoteForm />
        </CardContent>
      </Card>
    </div>
  );
}
