import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, XCircle, CalendarCheck, RefreshCw, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MessageBox from '@/components/m1/MessageBox';
import CopyButton from '@/components/m1/CopyButton';
import SophiaDice from '@/components/m1/SophiaDice';
import { diagQuestions, generarDiagnostico, DiagAnswers } from '@/data/diagnostico';
import { respuestas } from '@/data/mensajes';
import { saveDiag } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';
import { isAuthenticated } from '@/lib/storage';

const Diagnostico = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const prog = useProgress();
  const rehacer = params.get('rehacer') === '1';
  const [editing, setEditing] = useState(rehacer || !prog.diag);
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Partial<DiagAnswers>>(rehacer ? {} : prog.diag || {});

  useEffect(() => {
    if (!isAuthenticated()) navigate('/');
  }, [navigate]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step, editing]);

  const result = useMemo(() => (prog.diag && !editing ? generarDiagnostico(prog.diag) : null), [prog.diag, editing]);

  const q = diagQuestions[step];
  const pick = (value: string) => {
    const next = { ...ans, [q.id]: value };
    setAns(next);
    setTimeout(() => {
      if (step < diagQuestions.length - 1) setStep(step + 1);
      else {
        saveDiag(next as DiagAnswers);
        setEditing(false);
        navigate('/diagnostico', { replace: true });
      }
    }, 220);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 max-w-2xl">
          {editing ? (
            <div>
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <span>Diagnóstico de tu caso</span>
                  <span>
                    {step + 1} de {diagQuestions.length}
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${((step + 1) / diagQuestions.length) * 100}%` }} />
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.2 }}
                >
                  <h1 className="font-display text-xl sm:text-2xl font-bold mb-1 leading-snug">{q.question}</h1>
                  {q.help && <p className="text-sm text-muted-foreground mb-4">{q.help}</p>}
                  <div className="space-y-2.5 mt-4">
                    {q.options.map((o) => {
                      const sel = ans[q.id] === o.value;
                      return (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => pick(o.value)}
                          className={`w-full text-left flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-[15px] transition-colors active:scale-[0.99] ${
                            sel ? 'border-primary bg-primary/15' : 'border-border bg-card hover:border-primary/50'
                          }`}
                        >
                          {o.icon && <span className="text-xl shrink-0">{o.icon}</span>}
                          <span className="font-medium">{o.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-4 h-4" /> Anterior
                </button>
              )}
            </div>
          ) : result ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">Tu diagnóstico</p>
                <h1 className="font-display text-2xl font-bold leading-tight">
                  {result.perfil.icon} {result.perfil.titulo}
                </h1>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">{result.perfil.texto}</p>
              </div>

              <div className="rounded-2xl border border-accent/40 bg-accent/10 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <CalendarCheck className="w-5 h-5 text-accent" />
                  <h2 className="font-display font-bold">{result.fase.titulo}</h2>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{result.fase.texto}</p>
              </div>

              <section>
                <h2 className="font-display text-lg font-semibold mb-1">✉️ Tu mensaje recomendado</h2>
                <p className="text-sm text-muted-foreground mb-2">
                  {result.mensaje.title}
                  {result.fase.dias ? ` · envíalo el día ${result.fase.dias}` : ''}
                </p>
                <MessageBox text={result.mensaje.text} />
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <CopyButton id={result.mensaje.id} text={result.mensaje.text} />
                </div>
                <p className="mt-3 text-sm text-foreground/85 rounded-xl bg-primary/10 p-3">
                  <strong>Por qué este: </strong>
                  {result.mensaje.why}
                </p>
                {result.mensajeAlterno && (
                  <details className="mt-3 rounded-xl border border-border bg-card p-3">
                    <summary className="cursor-pointer text-sm font-semibold">
                      Opción alternativa: {result.mensajeAlterno.title}
                    </summary>
                    <div className="mt-3">
                      <MessageBox text={result.mensajeAlterno.text} />
                      <div className="mt-3">
                        <CopyButton id={result.mensajeAlterno.id} text={result.mensajeAlterno.text} />
                      </div>
                    </div>
                  </details>
                )}
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold mb-3">🚫 Lo que NO debes hacer ahora</h2>
                <ul className="space-y-2">
                  {result.noHacer.map((t, i) => (
                    <li key={i} className="flex gap-2 rounded-xl bg-destructive/10 p-3 text-sm">
                      <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold mb-3">🗓️ Tu plan de los próximos 7 días</h2>
                <ol className="relative border-l-2 border-primary/30 ml-2 space-y-4">
                  {result.plan.map((p, i) => (
                    <li key={i} className="pl-4">
                      <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-primary" />
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">{p.dia}</p>
                      <p className="text-sm text-foreground/90 leading-relaxed">{p.accion}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <div className="rounded-2xl border border-success/40 bg-success/10 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-5 h-5 text-success" />
                  <h2 className="font-display font-bold">{result.errorTip.titulo}</h2>
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">{result.errorTip.texto}</p>
              </div>

              <section className="rounded-2xl border border-border bg-card p-4">
                <h2 className="font-display font-semibold mb-1">💬 ¿Y si ella responde?</h2>
                <p className="text-sm text-muted-foreground mb-3">
                  Por lo que me contaste, lo más probable es:{' '}
                  <strong className="text-foreground">
                    {respuestas.find((r) => r.id === result.respuestaId)?.ellaDice || 'que responda seca'}
                  </strong>
                </p>
                <Link
                  to={`/respuestas#${result.respuestaId}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
                >
                  Ver qué responder <ArrowRight className="w-4 h-4" />
                </Link>
              </section>

              <SophiaDice text="Guarda este plan. Cuando la ansiedad te pida escribirle, vuelve aquí antes de tocar el celular." />

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button type="button" onClick={() => navigate('/modulo1')} className="btn-primary inline-flex items-center justify-center gap-2">
                  Ir a mis mensajes <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAns({});
                    setStep(0);
                    setEditing(true);
                  }}
                  className="btn-secondary inline-flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Rehacer diagnóstico
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Diagnostico;
