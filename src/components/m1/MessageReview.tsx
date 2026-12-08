import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { reviewMessage } from '@/data/lessonExtras';

// Revisor automático do mensagem que o cliente escreveu.
const MessageReview = ({ text }: { text: string }) => {
  const items = reviewMessage(text);
  if (!items.length) return null;
  return (
    <div className="mt-3 rounded-xl border border-primary/30 bg-primary/5 p-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Revisión de Sophia</p>
      <ul className="space-y-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2 text-sm">
            {it.ok ? (
              <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            )}
            <span className="text-foreground/90">{it.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MessageReview;
