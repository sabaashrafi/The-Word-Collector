"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { createWord, type WordFormState } from "@/lib/words/actions";
import { WORD_CATEGORIES } from "@/lib/words/categories";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const initialState: WordFormState = {};

type ExtraMeaning = {
  id: string;
  meaning: string;
  exampleSentence: string;
};

function createExtraMeaning(): ExtraMeaning {
  return {
    id: crypto.randomUUID(),
    meaning: "",
    exampleSentence: "",
  };
}

export function WordForm() {
  const [state, formAction, pending] = useActionState(createWord, initialState);
  const [extraMeanings, setExtraMeanings] = useState<ExtraMeaning[]>([createExtraMeaning()]);

  function addExtraMeaning() {
    setExtraMeanings((current) => [...current, createExtraMeaning()]);
  }

  function updateExtraMeaning(
    id: string,
    field: "meaning" | "exampleSentence",
    value: string,
  ) {
    setExtraMeanings((current) =>
      current.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error ? <Alert variant="destructive">{state.error}</Alert> : null}

      <div className="space-y-2">
        <Label htmlFor="word">New word:</Label>
        <Input id="word" name="word" required />
        {state.fieldErrors?.word?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.word[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="learningSentence">Sentence where we learn it:</Label>
        <Input id="learningSentence" name="learningSentence" />
        {state.fieldErrors?.learningSentence?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.learningSentence[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="meaning">Meaning:</Label>
        <Input id="meaning" name="meaning" required />
        {state.fieldErrors?.meaning?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.meaning[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category:</Label>
        <Select id="category" name="category" defaultValue="" required>
          <option value="" disabled>
            Select a category
          </option>
          {WORD_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
        {state.fieldErrors?.category?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.category[0]}</p>
        ) : null}
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium leading-none text-foreground">Priority:</legend>
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="priority"
              value="high"
              className="size-4 accent-foreground"
            />
            High
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="priority"
              value="low"
              defaultChecked
              className="size-4 accent-foreground"
            />
            low
          </label>
        </div>
        {state.fieldErrors?.priority?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.priority[0]}</p>
        ) : null}
      </fieldset>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium">Next meaning</p>
          <button
            type="button"
            onClick={addExtraMeaning}
            aria-label="Add another meaning"
            className="inline-flex size-8 items-center justify-center rounded-md text-lg font-semibold text-destructive transition-colors hover:bg-muted"
          >
            +
          </button>
        </div>

        {extraMeanings.map((item) => (
          <div key={item.id} className="space-y-4 border-l-2 border-border pl-4">
            <div className="space-y-2">
              <Label htmlFor={`extra-meaning-${item.id}`}>Meaning:</Label>
              <Input
                id={`extra-meaning-${item.id}`}
                name="extraMeaning"
                value={item.meaning}
                onChange={(event) =>
                  updateExtraMeaning(item.id, "meaning", event.target.value)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`extra-example-${item.id}`}>Sentence example:</Label>
              <Input
                id={`extra-example-${item.id}`}
                name="extraExample"
                value={item.exampleSentence}
                onChange={(event) =>
                  updateExtraMeaning(item.id, "exampleSentence", event.target.value)
                }
              />
            </div>
          </div>
        ))}

        {state.fieldErrors?.extraMeanings?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.extraMeanings[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="moreInfo">More information:</Label>
        <Textarea id="moreInfo" name="moreInfo" />
        {state.fieldErrors?.moreInfo?.[0] ? (
          <p className="text-sm text-destructive">{state.fieldErrors.moreInfo[0]}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <Link
          href="/dashboard"
          className="inline-flex h-10 min-w-28 items-center justify-center rounded-lg bg-secondary px-4 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
        >
          Cancel
        </Link>
        <Button type="submit" disabled={pending} className="min-w-36">
          {pending ? "Adding..." : "Add new word"}
        </Button>
      </div>
    </form>
  );
}
