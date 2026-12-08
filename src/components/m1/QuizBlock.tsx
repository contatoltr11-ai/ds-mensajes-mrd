import { Check, X } from 'lucide-react';
import type { QuizQ } from '@/data/lessonExtras';
import { answerQuiz } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';

const QuizBlock = ({ quiz }: { quiz: QuizQ[] }) => {
  const prog = useProgress();
  return (
    <div className="space-y-4">
      {quiz.map((q, qi) => {
        const chosen = prog.quizzes[q.id];
        const answered = chosen !== undefined;
        return (
          <div key={q.id} className="rounded-2xl border border-border bg-card p-4 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
              Pregunta {qi + 1} de {quiz.length}
            </p>
            <h4 className="font-display font-semibold mb-3">{q.pregunta}</h4>
            <div className="space-y-2">
              {q.opciones.map((op, i) => {
                const isCorrect = i === q.correcta;
                const isChosen = chosen === i;
                let cls = 'border-border bg-secondary/30 hover:border-primary/50';
                if (answered && isCorrect) cls = 'border-success bg-success/10';
                else if (answered && isChosen) cls = 'border-destructive bg-destructive/10';
                else if (answered) cls = 'border-border bg-secondary/20 opacity-60';
                return (
                  <button
                    key={i}
                    type="button"
                    disabled={answered}
                    onClick={() => answerQuiz(q.id, i, isCorrect)}
                    className={`w-full text-left flex items-start gap-3 rounded-xl border px-3 py-3 text-sm transition-colors ${cls}`}
                  >
                    <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full border border-current flex items-center justify-center text-[11px]">
                      {answered && isCorrect ? <Check className="w-3 h-3" /> : answered && isChosen ? <X className="w-3 h-3" /> : String.fromCharCode(65 + i)}
                    </span>
                    <span>{op}</span>
                  </button>
                );
              })}
            </div>
            {answered && (
              <p className={`mt-3 text-sm rounded-xl p-3 ${chosen === q.correcta ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>
                <strong>{chosen === q.correcta ? '¡Correcto! ' : 'Casi. '}</strong>
                <span className="text-foreground/90">{q.explicacion}</span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default QuizBlock;
