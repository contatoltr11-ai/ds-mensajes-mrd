import { useEffect, useState, ReactNode } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Check, Sparkles, Brain, ExternalLink } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import QuestionField from '@/components/QuestionField';
import SophiaDice from '@/components/m1/SophiaDice';
import QuizBlock from '@/components/m1/QuizBlock';
import ChecklistBlock from '@/components/m1/ChecklistBlock';
import TestRuptura from '@/components/m1/TestRuptura';
import MessageReview from '@/components/m1/MessageReview';
import { getLessonById, getNextLessonId, getPreviousLessonId, lessonQuestions } from '@/data/lessons';
import { lessonExtras, reviewedQuestions } from '@/data/lessonExtras';
import { getUser, completeLesson, isAuthenticated, isOnboardingComplete, saveLessonResponses, getLessonResponses, LessonResponses } from '@/lib/storage';

const fmt = (t: string) =>
  t
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-accent">$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-secondary px-2 py-1 rounded-lg text-sm text-accent">$1</code>');

// Converte o texto das aulas (markdown simples) em blocos, sem perder linhas de título antes das listas.
const formatContent = (content: string) => {
  const out: ReactNode[] = [];
  content.split('\n\n').forEach((paragraph, pi) => {
    if (paragraph.trim() === '---') {
      out.push(<hr key={`hr${pi}`} className="my-8 border-border/50" />);
      return;
    }
    const lines = paragraph.split('\n');
    let buf: { kind: 'p' | 'li' | 'chk'; lines: string[] } | null = null;
    const flush = (k: string) => {
      if (!buf) return;
      if (buf.kind === 'p') {
        out.push(
          <p key={k} className="mb-4 leading-relaxed text-muted-foreground" dangerouslySetInnerHTML={{ __html: buf.lines.map(fmt).join('<br/>') }} />,
        );
      } else if (buf.kind === 'li') {
        out.push(
          <ul key={k} className="mb-5 space-y-2.5">
            {buf.lines.map((l, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span dangerouslySetInnerHTML={{ __html: fmt(l.substring(2)) }} />
              </li>
            ))}
          </ul>,
        );
      } else {
        out.push(
          <ul key={k} className="mb-5 space-y-2">
            {buf.lines.map((l, i) => (
              <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/30">
                <span className="text-lg leading-none">{l.substring(0, 2)}</span>
                <span dangerouslySetInnerHTML={{ __html: fmt(l.substring(2).trim()) }} />
              </li>
            ))}
          </ul>,
        );
      }
      buf = null;
    };
    lines.forEach((line, li) => {
      if (!line.trim()) return;
      const kind = line.startsWith('- ') ? 'li' : line.startsWith('✅') || line.startsWith('❌') ? 'chk' : 'p';
      if (!buf || buf.kind !== kind) {
        flush(`${pi}-${li}`);
        buf = { kind, lines: [] };
      }
      buf.lines.push(line);
    });
    flush(`${pi}-end`);
  });
  return out;
};

const diasFeedback = (v: string) => {
  const d = parseInt(v, 10);
  if (isNaN(d)) return '';
  if (d < 7) return 'Sophia: es muy reciente. Las emociones están a flor de piel, las de ella y las tuyas. No le escribas todavía; esta semana es para calmarte y entender qué pasó.';
  if (d < 21) return 'Sophia: estás en la ventana del silencio. Si le rogaste o discutieron, completa al menos 21 días sin escribirle. Si no, prepara tu primer mensaje con calma.';
  if (d < 90) return 'Sophia: buen momento para un primer contacto suave, si todavía no lo hiciste. Revisa tu diagnóstico para saber cuál mensaje usar.';
  return 'Sophia: pasó bastante tiempo, y eso juega a tu favor: ella ya no tiene fresca la última pelea. Un mensaje ligero, como "La pregunta práctica", es ideal.';
};

const Lesson = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isCompleting, setIsCompleting] = useState(false);
  const [responses, setResponses] = useState<LessonResponses>({});

  const lessonId = parseInt(id || '1');
  const lesson = getLessonById(lessonId);
  const user = getUser();
  const questions = lessonQuestions[lessonId] || [];
  const extra = lessonExtras[lessonId];

  useEffect(() => {
    setResponses(getLessonResponses(1, lessonId) || {});
    window.scrollTo(0, 0);
  }, [lessonId]);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    if (!isOnboardingComplete()) navigate('/onboarding');
  }, [navigate]);

  if (!lesson || !user) return null;

  const previousLessonId = getPreviousLessonId(lessonId);
  const nextLessonId = getNextLessonId(lessonId);
  const isCompleted = user.modulo_1_lecciones_completadas.includes(lessonId);

  const handleResponseChange = (questionId: string, value: string) => {
    const next = { ...responses, [questionId]: value };
    setResponses(next);
    saveLessonResponses(1, lessonId, next);
  };

  const handleComplete = async () => {
    setIsCompleting(true);
    saveLessonResponses(1, lessonId, responses);
    await new Promise((r) => setTimeout(r, 500));
    if (!isCompleted) toast.success('+100 XP', { description: `Lección ${lessonId} completada`, duration: 2000 });
    completeLesson(lessonId);
    setIsCompleting(false);
    navigate(nextLessonId ? `/lesson/${nextLessonId}` : '/modulo1');
  };

  const feedbackFor = (qid: string, value: string): ReactNode => {
    if (!value?.trim()) return null;
    if (reviewedQuestions.includes(qid)) return <MessageReview text={value} />;
    let txt = '';
    if (qid === 'dias_ruptura') txt = diasFeedback(value);
    else txt = extra?.feedback[qid]?.[value] || '';
    if (!txt) return null;
    return (
      <div className="rounded-xl border border-accent/30 bg-accent/10 p-3 text-sm leading-relaxed text-foreground/90">{txt}</div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-4 sm:py-8 max-w-3xl">
          <button
            onClick={() => navigate('/modulo1')}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 sm:mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al Módulo 1</span>
          </button>

          {/* Encabezado */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6 sm:mb-8">
            <div className="flex items-start gap-3 mb-3">
              <div className="icon-container text-2xl sm:text-3xl shrink-0 w-11 h-11 sm:w-14 sm:h-14">{lesson.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Lección {lesson.id} de 7</span>
                  {isCompleted && (
                    <span className="badge-success text-xs">
                      <Check className="w-3 h-3" /> Completada
                    </span>
                  )}
                </div>
                <h1 className="font-display text-xl sm:text-3xl font-bold text-gradient leading-tight">{lesson.title}</h1>
              </div>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground">{lesson.subtitle}</p>
          </motion.div>

          {extra && (
            <div className="mb-8">
              <SophiaDice text={extra.sophia} />
            </div>
          )}

          {/* Conteúdo */}
          <div className="max-w-none">
            {lesson.sections.map((section, index) => (
              <section key={index} className="mb-10">
                <h2 className="font-display text-lg sm:text-2xl font-bold mb-4 text-foreground flex items-start gap-3">
                  <span className="w-1 h-7 rounded-full bg-gradient-to-b from-primary to-accent shrink-0 mt-0.5" />
                  {section.title}
                </h2>
                <div className="text-muted-foreground text-[15px] sm:text-base">{formatContent(section.content)}</div>
                {section.interactive === 'test-ruptura' && <TestRuptura />}
              </section>
            ))}

            {lesson.image && (
              <div className="my-8 rounded-2xl overflow-hidden border border-border/50 shadow-lg bg-secondary/20">
                <img src={lesson.image} alt={lesson.title} className="w-full h-auto object-contain" loading="lazy" />
              </div>
            )}
          </div>

          {/* Perguntas sobre o caso */}
          {questions.length > 0 && (
            <section className="mt-10 mb-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div>
                  <h2 className="font-display text-lg sm:text-2xl font-bold text-foreground">Aplícalo a tu caso</h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">Responde y Sophia te orienta. Se guarda solo.</p>
                </div>
              </div>
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <div key={question.id} id={`question-${question.id}`}>
                    <QuestionField
                      question={question}
                      value={responses[question.id] || ''}
                      onChange={(value) => handleResponseChange(question.id, value)}
                      index={index}
                      feedback={feedbackFor(question.id, responses[question.id] || '')}
                    />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Mini quiz + checklist */}
          {extra && (
            <section className="mb-10 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-5 h-5 text-primary" />
                  <h2 className="font-display text-lg sm:text-xl font-bold">Mini quiz</h2>
                </div>
                <QuizBlock quiz={extra.quiz} />
              </div>
              <ChecklistBlock items={extra.checklist} />
              {extra.related && extra.related.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {extra.related.map((r) => (
                    <Link
                      key={r.to}
                      to={r.to}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3.5 py-2.5 text-sm font-semibold text-foreground"
                    >
                      {r.label} <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Navegação */}
          <div className="sticky bottom-0 bg-background/95 backdrop-blur-premium border-t border-border py-3 sm:py-5 -mx-4 px-4">
            <div className="flex items-stretch gap-3">
              {previousLessonId && (
                <button
                  onClick={() => navigate(`/lesson/${previousLessonId}`)}
                  className="btn-secondary !w-auto flex items-center justify-center gap-2 shrink-0"
                  aria-label="Lección anterior"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
              )}
              <button
                onClick={handleComplete}
                disabled={isCompleting}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {isCompleting ? (
                  <span className="animate-pulse">Guardando...</span>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>
                      {isCompleted
                        ? nextLessonId ? 'Siguiente lección' : 'Volver al Módulo 1'
                        : nextLessonId ? 'Completar y seguir' : 'Completar módulo'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Lesson;
