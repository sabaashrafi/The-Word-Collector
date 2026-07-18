import Link from "next/link";
import { getAllNotes } from "@/lib/notes/actions";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function DashboardPage() {
  const notes = await getAllNotes();
  const recentNotes = notes.slice(0, 3);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back. Manage your personal notes from here.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Total notes</CardDescription>
            <CardTitle className="text-3xl">{notes.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Storage</CardDescription>
            <CardTitle className="text-3xl">SQLite</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Local database file</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Status</CardDescription>
            <CardTitle className="text-3xl">Ready</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Single-user mode</p>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold">Recent notes</h2>
          <Link
            href="/notes/new"
            className="inline-flex h-8 items-center rounded-lg bg-secondary px-3 text-sm font-medium text-secondary-foreground"
          >
            New note
          </Link>
        </div>

        {recentNotes.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No notes yet</CardTitle>
              <CardDescription>Create your first note to see it here.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/notes/new"
                className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
              >
                Create a note
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {recentNotes.map((note) => (
              <Link key={note.id} href={`/notes/${note.id}`}>
                <Card className="transition-colors hover:border-primary/40">
                  <CardHeader>
                    <CardTitle>{note.title}</CardTitle>
                    <CardDescription>{note.content.slice(0, 100) || "No content"}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
