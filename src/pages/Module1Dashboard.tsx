import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, MessageSquareReply, Ban, RefreshCw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LessonCard from '@/components/LessonCard';
import XpCard from '@/components/m1/XpCard';
import SophiaDice from '@/components/m1/SophiaDice';
import MessageBox from '@/components/m1/MessageBox';
import CopyButton from '@/components/m1/CopyButton';
import { getUser, isAuthenticated, isOnboardingComplete } from '@/lib/storage';
import { getAchievements } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';
import { lessons } from '@/data/lessons';
import { packs, respuestas, nuncaDecir, sophiaTips } from '@/data/mensajes';
import { generarDiagnostico } from '@/data/diagnostico';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4 },
});

const Module1Dashboard = () => {
  const navigate = useNavigate();
  const user = getUser();
  const prog = useProgress();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    if (!isOnboardingComplete()) navigate('/onboarding');
  }, [navigate]);

  const diag = useMemo(() => (prog.diag ? generarDiagnostico(prog.diag) : null), [prog.diag]);
  const tip = sophiaTips[new Date().getDate() % sophiaTips.length];

  if (!user) return null;

  const completed = user.modulo_1_lecciones_completadas;
  const achievements = getAchievements(user, prog);
  const doneAch = achievements.filter((a) => a.done).length;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 sm:py-8 max-w-4xl space-y-8">
          {/* Saludo */}
          <motion.div {...fade()}>
            <p className="text-sm text-muted-foreground">Hola, {user.nombre} 👋</p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Tu Protocolo de <span className="text-gradient">Mensajes Inteligentes</span>
            </h1>
            <p className="mt-1 text-sm sm:text-base text-muted-foreground">
              Qué enviar, cuándo enviarlo y cómo enviarlo, según tu caso.
            </p>
          </motion.div>

          <motion.div {...fade(0.05)}>
            <XpCard user={user} />
          </motion.div>

          {/* Diagnóstico */}
          <motion.section {...fade(0.1)}>
            {!diag ? (
              <button
                type="button"
                onClick={() => navigate('/diagnostico')}
                className="w-full text-left rounded-2xl p-5 gradient-primary shadow-lg active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-2 text-white/80 text-xs font-semibold uppercase tracking-wider mb-2">
                  <Compass className="w-4 h-4" /> Empieza aquí · 2 minutos
                </div>
                <h2 className="font-display text-xl font-bold text-white mb-1">Haz el diagnóstico de tu caso</h2>
                <p className="text-sm text-white/85 mb-4">
                  Responde 7 preguntas y recibe el mensaje exacto para tu situación, lo que no debes hacer y tu plan
                  de los próximos 7 días.
                </p>
                <span className="inline-flex items-center gap-2 rounded-xl bg-white text-primary font-semibold px-4 py-2.5 text-sm">
                  Empezar mi diagnóstico <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            ) : (
              <div className="rounded-2xl border-2 border-primary/40 bg-card p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">Tu diagnóstico</p>
                    <h2 className="font-display text-lg font-bold leading-snug">
                      {diag.perfil.icon} {diag.perfil.titulo}
                    </h2>
                    <p className="text-sm text-accent font-medium mt-0.5">{diag.fase.titulo}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/diagnostico?rehacer=1')}
                    className="shrink-0 p-2 text-muted-foreground hover:text-foreground"
                    aria-label="Rehacer diagnóstico"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-muted-foreground mb-1.5">
                  Tu mensaje recomendado: {diag.mensaje.title}
                </p>
                <MessageBox text={diag.mensaje.text} />
                <div className="mt-3 flex flex-wrap gap-2">
                  <CopyButton id={diag.mensaje.id} text={diag.mensaje.text} />
                  <button
                    type="button"
                    onClick={() => navigate('/diagnostico')}
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-4 py-2.5 text-sm font-medium hover:border-primary/50"
                  >
                    Ver mi plan completo <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.section>

          {/* Paquetes */}
          <motion.section {...fade(0.15)}>
            <h2 className="font-display text-lg sm:text-xl font-semibold mb-1">Tus 4 paquetes de mensajes</h2>
            <p className="text-sm text-muted-foreground mb-4">Listos para copiar, adaptar y enviar.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {packs.map((p) => {
                const used = p.scripts.filter((s) => prog.copiados.includes(s.id)).length;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate(`/mensajes/${p.id}`)}
                    className="text-left rounded-2xl border border-border bg-card p-4 hover:border-primary/50 transition-colors active:scale-[0.99]"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">
                        {p.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                          Paquete {p.numero}
                        </p>
                        <h3 className="font-display font-semibold leading-snug">{p.title}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{p.subtitle}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {p.scripts.length} mensajes{used > 0 ? ` · ${used} usados` : ''}
                      </span>
                      <span className="text-primary font-semibold inline-flex items-center gap-1">
                        Abrir <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.section>

          {/* Herramientas / bonos */}
          <motion.section {...fade(0.2)} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate('/respuestas')}
              className="text-left rounded-2xl border border-border bg-card p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
                  <MessageSquareReply className="w-5 h-5 text-success" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display font-semibold leading-snug">Qué responder si ella…</h3>
                  <p className="text-xs text-muted-foreground">{respuestas.length} situaciones con respuesta lista</p>
                </div>
              </div>
            </button>
            <button
              type="button"
              onClick={() => navigate('/nunca-decir')}
              className="text-left rounded-2xl border border-border bg-card p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
                  <Ban className="w-5 h-5 text-destructive" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-semibold leading-snug">Qué NUNCA decir</h3>
                    <span className="rounded-full bg-warning/20 text-warning text-[10px] font-bold px-2 py-0.5">BONO</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{nuncaDecir.length} frases que hunden y qué decir en su lugar</p>
                </div>
              </div>
            </button>
          </motion.section>

          <motion.div {...fade(0.25)}>
            <SophiaDice text={tip} title="Sophia dice · consejo del día" />
          </motion.div>

          {/* Lecciones */}
          <motion.section {...fade(0.3)}>
            <div className="flex items-end justify-between mb-4">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-semibold">Las 7 lecciones</h2>
                <p className="text-sm text-muted-foreground">Todas liberadas. Ve a tu ritmo.</p>
              </div>
              <span className="text-sm font-semibold text-muted-foreground">{completed.length}/7</span>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {lessons.map((lesson) => (
                <LessonCard
                  key={lesson.id}
                  id={lesson.id}
                  title={lesson.title}
                  subtitle={lesson.subtitle}
                  icon={lesson.icon}
                  isCompleted={completed.includes(lesson.id)}
                  isLocked={false}
                  onClick={() => navigate(`/lesson/${lesson.id}`)}
                />
              ))}
            </div>
          </motion.section>

          {/* Logros */}
          <motion.section {...fade(0.35)}>
            <div className="flex items-end justify-between mb-4">
              <h2 className="font-display text-lg sm:text-xl font-semibold">Tus logros 🏆</h2>
              <span className="text-sm font-semibold text-muted-foreground">
                {doneAch}/{achievements.length}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {achievements.map((a) => (
                <div
                  key={a.id}
                  className={`rounded-xl border p-2.5 text-center ${
                    a.done ? 'border-warning/50 bg-warning/10' : 'border-border bg-card opacity-50'
                  }`}
                >
                  <div className={`text-2xl ${a.done ? '' : 'grayscale'}`}>{a.icon}</div>
                  <p className="text-[11px] font-semibold leading-tight mt-1">{a.title}</p>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{a.desc}</p>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Module1Dashboard;
