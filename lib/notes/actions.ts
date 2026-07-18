"use server";

import { desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db/client";
import { notes } from "@/db/schema";
import { requireSession } from "@/lib/auth/actions";

const noteSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  content: z.string().max(10000).optional().default(""),
});

export type NoteFormState = {
  error?: string;
  fieldErrors?: {
    title?: string[];
    content?: string[];
  };
};

function parseNoteForm(formData: FormData) {
  return noteSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content") ?? "",
  });
}

export async function createNote(
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  await requireSession();

  const parsed = parseNoteForm(formData);
  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const [note] = await db
    .insert(notes)
    .values({
      title: parsed.data.title,
      content: parsed.data.content,
    })
    .returning({ id: notes.id });

  revalidatePath("/notes");
  redirect(`/notes/${note.id}`);
}

export async function updateNote(
  noteId: number,
  _prevState: NoteFormState,
  formData: FormData,
): Promise<NoteFormState> {
  await requireSession();

  const parsed = parseNoteForm(formData);
  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const [updated] = await db
    .update(notes)
    .set({
      title: parsed.data.title,
      content: parsed.data.content,
      updatedAt: new Date(),
    })
    .where(eq(notes.id, noteId))
    .returning({ id: notes.id });

  if (!updated) {
    return { error: "Note not found" };
  }

  revalidatePath("/notes");
  revalidatePath(`/notes/${noteId}`);
  redirect(`/notes/${noteId}`);
}

export async function deleteNote(noteId: number): Promise<void> {
  await requireSession();

  await db.delete(notes).where(eq(notes.id, noteId));

  revalidatePath("/notes");
  redirect("/notes");
}

export async function getNoteById(noteId: number) {
  await requireSession();

  const [note] = await db.select().from(notes).where(eq(notes.id, noteId)).limit(1);
  return note ?? null;
}

export async function getAllNotes() {
  await requireSession();
  return db.select().from(notes).orderBy(desc(notes.updatedAt));
}
