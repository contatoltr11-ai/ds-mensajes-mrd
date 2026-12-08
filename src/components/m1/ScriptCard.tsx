import { useState } from 'react';
import { ChevronDown, MessageCircle, User, AlertTriangle, Lightbulb } from 'lucide-react';
import type { Script } from '@/data/mensajes';
import { escenarioLabels } from '@/data/mensajes';
import CopyButton from './CopyButton';
import MessageBox from './MessageBox';

interface Props {
  script: Script;
  copied?: boolean;
  defaultOpen?: boolean;
}

const ScriptCard = ({ script, copied, defaultOpen = false }: Props) => {
  const [open, setOpen] = useState(defaultOpen);
  const presencial = script.canal === 'en persona';
  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display font-semibold text-base sm:text-lg leading-snug">{script.title}</h3>
        {copied && <span className="shrink-0 text-[11px] font-semibold text-success">✓ Usado</span>}
      </div>
      <p className="text-sm text-muted-foreground mb-3">
        <span className="font-semibold text-foreground">Cuándo: </span>
        {script.when}
      </p>

      <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground mb-1.5">
        {presencial ? <User className="w-3.5 h-3.5" /> : <MessageCircle className="w-3.5 h-3.5" />}
        {presencial ? 'Dilo en persona' : 'Mensaje'}
      </div>
      <MessageBox text={script.text} />

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <CopyButton id={script.id} text={script.text} />
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          Por qué funciona
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="mt-3 space-y-2.5 text-sm">
          <div className="flex gap-2 rounded-xl bg-primary/10 p-3">
            <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-foreground/90">{script.why}</p>
          </div>
          {script.avoid && (
            <div className="flex gap-2 rounded-xl bg-destructive/10 p-3">
              <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
              <p className="text-foreground/90">{script.avoid}</p>
            </div>
          )}
          {script.scenarios && script.scenarios.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {script.scenarios.map((s) => (
                <span key={s} className="rounded-full bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground">
                  {escenarioLabels[s]}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScriptCard;
