import Button from "../../../components/ui/Button";
import TextArea from "../../../components/ui/TextArea";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-6">
      <div className="max-w-3xl w-full">
        <h1 className="text-center text-5xl font-bold text-white">
          AI Study Assistant
        </h1>

        <p className="mt-4 mb-10 text-center text-lg text-slate-400">
          Turn your notes into interactive flashcards and quizzes using AI.
        </p>

        <TextArea placeholder="Paste your notes or enter any topic..." />

        <div className="mt-6 flex justify-center">
          <Button>
            Generate Study Material
          </Button>
        </div>
      </div>
    </main>
  );
}