import { WordForm } from "@/components/words/word-form";

export default function NewWordPage() {
  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">New word</h1>
        <p className="mt-2 text-muted-foreground">
          Save a word when you learn it, with meaning and context.
        </p>
      </div>

      <WordForm />
    </div>
  );
}
