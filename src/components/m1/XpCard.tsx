import { Zap } from 'lucide-react';
import { getLevel, totalXp } from '@/lib/progress';
import { useProgress } from '@/hooks/use-progress';
import type { UserData } from '@/lib/storage';

const XpCard = ({ user }: { user: UserData }) => {
  const prog = useProgress();
  const xp = totalXp(user, prog);
  const lvl = getLevel(xp);
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Nivel {lvl.numero}</p>
            <p className="font-display font-semibold truncate">{lvl.name}</p>
          </div>
        </div>
        <p className="font-display font-bold text-lg shrink-0">{xp} XP</p>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${lvl.pct}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-muted-foreground">
        {lvl.next ? `${(lvl.nextXp || 0) - xp} XP para "${lvl.next}"` : '¡Nivel máximo alcanzado!'}
      </p>
    </div>
  );
};

export default XpCard;
