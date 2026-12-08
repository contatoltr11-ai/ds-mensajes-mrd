// Progresso extra do módulo 1 (XP, mensagens copiadas, quizzes, checklists, diagnóstico).
// Fica numa chave separada para não mexer na estrutura antiga do usuário.
import { toast } from 'sonner';
import type { DiagAnswers } from '@/data/diagnostico';
import type { UserData } from './storage';

const KEY = 'prp_m1_extra';

export interface ExtraData {
  xp: number;
  copiados: string[];
  diag: DiagAnswers | null;
  quizzes: Record<string, number>; // quizId -> opção escolhida
  checks: Record<string, boolean>;
  visitados: string[];
  testRuptura: Record<string, string>;
}

const empty = (): ExtraData => ({
  xp: 0,
  copiados: [],
  diag: null,
  quizzes: {},
  checks: {},
  visitados: [],
  testRuptura: {},
});

export const getExtra = (): ExtraData => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
};

const save = (d: ExtraData) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    /* sem storage: segue sem salvar */
  }
  window.dispatchEvent(new Event('prp-progress'));
};

const gain = (d: ExtraData, xp: number, msg: string) => {
  const before = getAchievements(null, d).filter((a) => a.done).map((a) => a.id);
  d.xp += xp;
  save(d);
  toast.success(`+${xp} XP`, { description: msg, duration: 1800 });
  const after = getAchievements(null, d).filter((a) => a.done);
  after
    .filter((a) => !before.includes(a.id))
    .forEach((a) => toast(`🏆 ¡Logro desbloqueado: ${a.title}!`, { description: a.desc, duration: 3500 }));
};

export const markCopied = (id: string) => {
  const d = getExtra();
  if (d.copiados.includes(id)) return;
  d.copiados.push(id);
  gain(d, 5, 'Mensaje copiado');
};

export const saveDiag = (answers: DiagAnswers) => {
  const d = getExtra();
  const first = !d.diag;
  d.diag = answers;
  if (first) gain(d, 50, 'Diagnóstico completado');
  else save(d);
};

export const answerQuiz = (id: string, option: number, correct: boolean) => {
  const d = getExtra();
  if (id in d.quizzes) return;
  d.quizzes[id] = option;
  if (correct) gain(d, 10, '¡Respuesta correcta!');
  else save(d);
};

export const toggleCheck = (id: string) => {
  const d = getExtra();
  const was = !!d.checks[id];
  d.checks[id] = !was;
  if (!was && !d.visitados.includes(`check:${id}`)) {
    d.visitados.push(`check:${id}`);
    gain(d, 5, 'Paso completado');
  } else save(d);
};

export const visit = (page: string) => {
  const d = getExtra();
  if (d.visitados.includes(page)) return;
  d.visitados.push(page);
  save(d);
};

export const saveTestRuptura = (answers: Record<string, string>, finished: boolean) => {
  const d = getExtra();
  const wasDone = Object.keys(d.testRuptura).length >= 5;
  d.testRuptura = answers;
  if (finished && !wasDone) gain(d, 20, 'Test de diagnóstico terminado');
  else save(d);
};

export const totalXp = (user: UserData | null, d: ExtraData = getExtra()) =>
  d.xp + (user?.modulo_1_lecciones_completadas.length || 0) * 100;

const levels = [
  { min: 0, name: 'Principiante' },
  { min: 150, name: 'En camino' },
  { min: 400, name: 'Estratega' },
  { min: 750, name: 'Comunicador' },
  { min: 1100, name: 'Maestro del Mensaje' },
];

export const getLevel = (xp: number) => {
  let idx = 0;
  levels.forEach((l, i) => {
    if (xp >= l.min) idx = i;
  });
  const next = levels[idx + 1];
  const cur = levels[idx];
  const pct = next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100;
  return { name: cur.name, numero: idx + 1, next: next?.name, nextXp: next?.min, pct };
};

export interface Achievement {
  id: string;
  icon: string;
  title: string;
  desc: string;
  done: boolean;
}

export const getAchievements = (user: UserData | null, d: ExtraData = getExtra()): Achievement[] => {
  const lessons = user?.modulo_1_lecciones_completadas.length ?? 0;
  const quizOk = Object.keys(d.quizzes).length;
  const checks = Object.values(d.checks).filter(Boolean).length;
  return [
    { id: 'diag', icon: '🧭', title: 'Primer paso', desc: 'Completa tu diagnóstico', done: !!d.diag },
    { id: 'copy1', icon: '📋', title: 'Primer mensaje', desc: 'Copia tu primer mensaje', done: d.copiados.length >= 1 },
    { id: 'copy10', icon: '📚', title: 'Arsenal listo', desc: 'Copia 10 mensajes distintos', done: d.copiados.length >= 10 },
    { id: 'nunca', icon: '🚫', title: 'Sin errores', desc: 'Lee la guía "Qué NUNCA decir"', done: d.visitados.includes('nunca') },
    { id: 'resp', icon: '💬', title: 'Lector de señales', desc: 'Abre "Qué responder si ella…"', done: d.visitados.includes('respuestas') },
    { id: 'quiz', icon: '🧠', title: 'Mente clara', desc: 'Responde 6 mini quizzes', done: quizOk >= 6 },
    { id: 'check', icon: '✅', title: 'Hombre de acción', desc: 'Marca 10 pasos de los checklists', done: checks >= 10 },
    { id: 'l3', icon: '🔥', title: 'A mitad del camino', desc: 'Completa 3 lecciones', done: lessons >= 3 },
    { id: 'l7', icon: '👑', title: 'Módulo completo', desc: 'Completa las 7 lecciones', done: lessons >= 7 },
  ];
};
