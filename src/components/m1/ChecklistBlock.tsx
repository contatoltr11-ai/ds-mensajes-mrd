import { Check } from 'lucide-react';
import { toggleCheck } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';

const ChecklistBlock = ({ items }: { items: { id: string; text: string }[] }) => {
  const prog = useProgress();
  const done = items.filter((i) => prog.checks[i.id]).length;
  return (
    <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-display font-semibold">Tu checklist</h4>
        <span className="text-xs font-semibold text-muted-foreground">
          {done}/{items.length}
        </span>
      </div>
      <div className="space-y-2">
        {items.map((it) => {
          const on = !!prog.checks[it.id];
          return (
            <button
              key={it.id}
              type="button"
              onClick={() => toggleCheck(it.id)}
              className={`w-full text-left flex items-start gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${
                on ? 'bg-success/10' : 'bg-secondary/30 hover:bg-secondary/50'
              }`}
            >
              <span
                className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center ${
                  on ? 'bg-success border-success' : 'border-muted-foreground/50'
                }`}
              >
                {on && <Check className="w-3.5 h-3.5 text-white" />}
              </span>
              <span className={on ? 'line-through text-muted-foreground' : ''}>{it.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ChecklistBlock;
