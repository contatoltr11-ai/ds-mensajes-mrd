import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { saveTestRuptura } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';

const preguntas = [
  {
    id: 't1',
    q: 'En los últimos meses de la relación, ¿cuántas veces propusiste planes o sorpresas?',
    ops: ['Seguido, siempre buscaba sorprenderla', 'De vez en cuando, cuando me acordaba', 'Casi nunca'],
  },
  {
    id: 't2',
    q: '¿Cómo reaccionabas cuando ella opinaba distinto a ti?',
    ops: ['Lo hablábamos y respetaba su punto de vista', 'Cedía para evitar problemas', 'Me enojaba o me cerraba'],
  },
  {
    id: 't3',
    q: '¿Cómo repartías tu tiempo libre entre la relación y tú mismo?',
    ops: ['Mitad y mitad, con equilibrio', 'Casi todo para la relación', 'Todo para ella; me olvidé de mí'],
  },
  {
    id: 't4',
    q: '¿Cómo te describirían tus amigos durante la relación?',
    ops: ['El mismo de siempre', 'Un poco cambiado, pero con mi esencia', 'Perdido por completo en la relación'],
  },
  {
    id: 't5',
    q: '¿Cómo te cuidabas (salud, ropa, aspecto) comparado con cuando la conociste?',
    ops: ['Igual o mejor', 'Un poco menos', 'Mucho menos, me descuidé'],
  },
];

const resultados = {
  A: {
    titulo: 'Tu patrón: el problema no estaba solo en ti',
    texto:
      'Mantuviste tu esencia y tu equilibrio. La ruptura puede venir de heridas que no se hablaron, de presiones externas (familia, trabajo, otra persona) o de algo que ella vivía por dentro. Tu foco: entender qué sentía ella, más que cambiarte a ti. Empieza por el Paquete 4 (Resolución de Conflictos).',
  },
  B: {
    titulo: 'Tu patrón: monotonía y piloto automático',
    texto:
      'La relación cayó en la rutina y tú cediste para evitar problemas. Ella dejó de sentir novedad y desafío. Tu foco: volver a tener vida propia y mostrar seguridad, sin pedir permiso para existir. El Paquete 2 (Valor) es para ti.',
  },
  C: {
    titulo: 'Tu patrón: perdiste tu valor ante sus ojos',
    texto:
      'Te entregaste por completo y te dejaste a un lado. Sin querer, dejaste de ser el hombre del que ella se enamoró. Tu foco: recuperar tu vida, tu salud y tu calma antes de cualquier mensaje. Haz la pausa que indica tu diagnóstico.',
  },
};

const TestRuptura = () => {
  const prog = useProgress();
  const [ans, setAns] = useState<Record<string, string>>(prog.testRuptura || {});
  const total = Object.keys(ans).length;
  const done = total >= preguntas.length;

  const pick = (id: string, letter: string) => {
    const next = { ...ans, [id]: letter };
    setAns(next);
    saveTestRuptura(next, Object.keys(next).length >= preguntas.length);
  };

  let res: (typeof resultados)['A'] | null = null;
  if (done) {
    const count = { A: 0, B: 0, C: 0 } as Record<string, number>;
    Object.values(ans).forEach((l) => (count[l] += 1));
    const top = (['C', 'B', 'A'] as const).reduce((a, b) => (count[b] > count[a] ? b : a));
    res = resultados[top];
  }

  return (
    <div className="not-prose space-y-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {Math.min(total, preguntas.length)} de {preguntas.length} respondidas
        </span>
        {total > 0 && (
          <button type="button" onClick={() => { setAns({}); saveTestRuptura({}, false); }} className="inline-flex items-center gap-1 hover:text-foreground">
            <RotateCcw className="w-3 h-3" /> Rehacer
          </button>
        )}
      </div>
      {preguntas.map((p, pi) => (
        <div key={p.id} className="rounded-2xl border border-border bg-card p-4">
          <p className="font-semibold text-foreground mb-3 text-[15px]">
            {pi + 1}. {p.q}
          </p>
          <div className="space-y-2">
            {p.ops.map((op, i) => {
              const letter = String.fromCharCode(65 + i);
              const sel = ans[p.id] === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => pick(p.id, letter)}
                  className={`w-full text-left rounded-xl border px-3 py-2.5 text-sm transition-colors ${
                    sel ? 'border-primary bg-primary/15 text-foreground' : 'border-border bg-secondary/30 hover:border-primary/40'
                  }`}
                >
                  <span className="font-semibold mr-2">{letter})</span>
                  {op}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {res && (
        <div className="rounded-2xl border-2 border-primary/50 bg-primary/10 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Tu resultado</p>
          <h4 className="font-display font-bold text-lg text-foreground mb-2">{res.titulo}</h4>
          <p className="text-sm leading-relaxed text-foreground/90">{res.texto}</p>
        </div>
      )}
    </div>
  );
};

export default TestRuptura;
