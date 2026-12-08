import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScriptCard from '@/components/m1/ScriptCard';
import { packs, getPackById, escenarioLabels, Escenario } from '@/data/mensajes';
import { useProgress } from '@/hooks/use-progress';
import { isAuthenticated } from '@/lib/storage';

const Mensajes = () => {
  const { pack: packId } = useParams<{ pack: string }>();
  const navigate = useNavigate();
  const prog = useProgress();
  const [filtro, setFiltro] = useState<Escenario | 'todos'>('todos');
  const pack = getPackById(packId || '') || packs[0];
  const idx = packs.findIndex((p) => p.id === pack.id);

  useEffect(() => {
    if (!isAuthenticated()) navigate('/');
  }, [navigate]);

  useEffect(() => {
    setFiltro('todos');
    window.scrollTo(0, 0);
  }, [pack.id]);

  const disponibles = (Object.keys(escenarioLabels) as Escenario[]).filter((e) =>
    pack.scripts.some((s) => s.scenarios?.includes(e)),
  );
  const lista = pack.scripts.filter(
    (s) => filtro === 'todos' || !s.scenarios || s.scenarios.length === 0 || s.scenarios.includes(filtro),
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-5 max-w-3xl">
          {/* Abas dos pacotes */}
          <div className="-mx-4 px-4 overflow-x-auto no-scrollbar mb-5">
            <div className="flex gap-2 w-max">
              {packs.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate(`/mensajes/${p.id}`)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium border transition-colors ${
                    p.id === pack.id ? 'gradient-primary text-white border-transparent' : 'border-border bg-card text-muted-foreground'
                  }`}
                >
                  {p.icon} {p.numero}. {p.title.replace('Scripts de ', '')}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Paquete {pack.numero}</p>
          <h1 className="font-display text-2xl font-bold leading-tight">
            {pack.icon} {pack.title}
          </h1>
          <p className="text-sm text-accent font-medium mt-0.5">{pack.subtitle}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{pack.intro}</p>

          <div className="mt-4 flex gap-2 rounded-xl bg-warning/10 p-3 text-sm">
            <Info className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <span>
              Cambia lo que está entre <span className="text-warning font-semibold">[corchetes]</span> antes de enviar.
              Un mensaje a la vez, nunca de noche.
            </span>
          </div>

          {disponibles.length > 0 && (
            <div className="mt-5">
              <p className="text-xs text-muted-foreground mb-2">Filtrar por tu situación:</p>
              <div className="flex flex-wrap gap-2">
                {(['todos', ...disponibles] as const).map((e) => (
                  <button
                    key={e}
                    type="button"
                    onClick={() => setFiltro(e)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                      filtro === e ? 'border-primary bg-primary/15 text-foreground' : 'border-border bg-card text-muted-foreground'
                    }`}
                  >
                    {e === 'todos' ? 'Todos' : escenarioLabels[e]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 space-y-4">
            {lista.map((s) => (
              <ScriptCard key={s.id} script={s} copied={prog.copiados.includes(s.id)} />
            ))}
          </div>

          <div className="mt-8 flex gap-3">
            {idx > 0 && (
              <button type="button" onClick={() => navigate(`/mensajes/${packs[idx - 1].id}`)} className="btn-secondary inline-flex items-center justify-center gap-2">
                <ArrowLeft className="w-4 h-4" /> Anterior
              </button>
            )}
            {idx < packs.length - 1 ? (
              <button type="button" onClick={() => navigate(`/mensajes/${packs[idx + 1].id}`)} className="btn-primary inline-flex items-center justify-center gap-2">
                Paquete {idx + 2} <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button type="button" onClick={() => navigate('/respuestas')} className="btn-primary inline-flex items-center justify-center gap-2">
                Qué responder si ella… <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Mensajes;
