"use server";

import { asc, desc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db/client";
import { wordMeanings, words } from "@/db/schema";
import { requireSession } from "@/lib/auth/actions";
import { WORD_CATEGORIES } from "@/lib/words/categories";

const wordSchema = z.object({
  word: z.string().trim().min(1, "Word is required").max(200),
  learningSentence: z.string().trim().max(1000).optional().default(""),
  meaning: z.string().trim().min(1, "Meaning is required").max(1000),
  category: z.enum(WORD_CATEGORIES, {
    errorMap: () => ({ message: "Category is required" }),
  }),
  priority: z.enum(["high", "low"]),
  moreInfo: z.string().max(5000).optional().default(""),
  extraMeanings: z
    .array(
      z.object({
        meaning: z.string().trim().max(1000),
        exampleSentence: z.string().trim().max(1000).optional().default(""),
      }),
    )
    .default([])
    .transform((items) =>
      items.filter((item) => item.meaning.length > 0),
    ),
});

export type WordFormState = {
  error?: string;
  fieldErrors?: {
    word?: string[];
    learningSentence?: string[];
    meaning?: string[];
    category?: string[];
    priority?: string[];
    moreInfo?: string[];
    extraMeanings?: string[];
  };
};

function parseWordForm(formData: FormData) {
  const extraMeanings = formData.getAll("extraMeaning").map((meaning, index) => ({
    meaning: String(meaning ?? ""),
    exampleSentence: String(formData.getAll("extraExample")[index] ?? ""),
  }));

  return wordSchema.safeParse({
    word: formData.get("word"),
    learningSentence: formData.get("learningSentence") ?? "",
    meaning: formData.get("meaning"),
    category: formData.get("category"),
    priority: formData.get("priority") ?? "low",
    moreInfo: formData.get("moreInfo") ?? "",
    extraMeanings,
  });
}

export async function createWord(
  _prevState: WordFormState,
  formData: FormData,
): Promise<WordFormState> {
  await requireSession();

  const parsed = parseWordForm(formData);
  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const { word, learningSentence, meaning, category, priority, moreInfo, extraMeanings } =
    parsed.data;

  const [created] = await db
    .insert(words)
    .values({
      word,
      learningSentence,
      category,
      priority,
      moreInfo,
    })
    .returning({ id: words.id });

  await db.insert(wordMeanings).values([
    {
      wordId: created.id,
      meaning,
      exampleSentence: "",
      sortOrder: 0,
    },
    ...extraMeanings.map((item, index) => ({
      wordId: created.id,
      meaning: item.meaning,
      exampleSentence: item.exampleSentence,
      sortOrder: index + 1,
    })),
  ]);

  revalidatePath("/words");
  redirect("/words/new");
}

export async function getAllWords() {
  await requireSession();
  return db.select().from(words).orderBy(desc(words.updatedAt));
}

export async function getWordById(wordId: number) {
  await requireSession();

  const [word] = await db.select().from(words).where(eq(words.id, wordId)).limit(1);
  if (!word) {
    return null;
  }

  const meanings = await db
    .select()
    .from(wordMeanings)
    .where(eq(wordMeanings.wordId, wordId))
    .orderBy(asc(wordMeanings.sortOrder));

  return { ...word, meanings };
}
