import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Smartphone, Mail, Bookmark, Copy, Check } from 'lucide-react';

const PLAN_URL = 'https://reconquistapp-oi.vercel.app/';
const BIBLIOTECA_URL = '/';

// Página de entrega. "completo" = plano + upgrade; senão, só o plano.
const Acceso = ({ completo = false }: { completo?: boolean }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = 'Tu acceso · Compra confirmada';
  }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* sem clipboard */
    }
  };

  const fade = (d: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: d, duration: 0.4 },
  });

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-lg px-4 py-8 sm:py-12">
        <motion.div {...fade(0)} className="text-center mb-8">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-success/15 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-success" />
          </div>
          <h1 className="font-display text-3xl font-bold">¡Bienvenido!</h1>
          <p className="mt-2 text-muted-foreground">
            {completo ? 'Tu compra fue confirmada. Aquí tienes tus dos accesos.' : 'Tu compra fue confirmada. Aquí tienes tu acceso.'}
          </p>
        </motion.div>

        <div className="space-y-4">
          <motion.div {...fade(0.1)} className="rounded-2xl border-2 border-primary/40 bg-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">1️⃣</span>
              <span className="rounded-full bg-success/15 text-success text-[11px] font-bold px-2.5 py-1">PLAN CONFIRMADO</span>
            </div>
            <h2 className="font-display text-xl font-bold leading-snug">Tu Plan de Reconquista Personalizado</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">Es tu acceso principal. Empieza por aquí.</p>
            <a
              href={PLAN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl gradient-primary py-3.5 font-semibold text-white shadow-lg active:scale-[0.98] transition-transform"
            >
              Entrar a mi plan <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {completo && (
            <motion.div {...fade(0.2)} className="rounded-2xl border-2 border-warning/40 bg-card p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">2️⃣</span>
                <span className="rounded-full bg-warning/20 text-warning text-[11px] font-bold px-2.5 py-1">UPGRADE CONFIRMADO</span>
              </div>
              <h2 className="font-display text-xl font-bold leading-snug">Biblioteca de Mensajes y Diagnóstico</h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Haz el diagnóstico de tu caso (2 minutos) y recibe el mensaje exacto para tu situación, lo que no debes
                hacer ahora y qué responder según lo que ella te diga.
              </p>
              <a
                href={BIBLIOTECA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-warning py-3.5 font-semibold text-black shadow-lg active:scale-[0.98] transition-transform"
              >
                Entrar a mi biblioteca <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </div>

        <motion.div {...fade(0.3)} className="mt-6 rounded-2xl border border-border bg-card p-5">
          <h3 className="font-display font-semibold mb-3">Cómo entrar</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-primary shrink-0" />
              <span>Toca el botón {completo ? 'de cada acceso' : 'de arriba'}. Funciona en el celular y en la computadora.</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-primary shrink-0" />
              <span>Escribe el mismo correo que usaste en la compra.</span>
            </li>
            <li className="flex items-start gap-3">
              <Bookmark className="w-5 h-5 text-primary shrink-0" />
              <span>Guarda esta página para tener {completo ? 'tus accesos' : 'tu acceso'} siempre a mano.</span>
            </li>
          </ul>
          <button
            type="button"
            onClick={copyLink}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 text-sm font-medium hover:border-primary/50"
          >
            {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
            {copied ? '¡Enlace copiado!' : 'Copiar el enlace de esta página'}
          </button>
        </motion.div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          ¿Alguna duda para entrar? Responde al mensaje o correo donde recibiste este enlace.
        </p>
      </main>
    </div>
  );
};

export default Acceso;
