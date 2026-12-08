import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, XCircle, Lightbulb } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MessageBox from '@/components/m1/MessageBox';
import CopyButton from '@/components/m1/CopyButton';
import SophiaDice from '@/components/m1/SophiaDice';
import { respuestas } from '@/data/mensajes';
import { visit } from '@/lib/progress';
import { isAuthenticated } from '@/lib/storage';

const Respuestas = () => {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [open, setOpen] = useState<string | null>(hash ? hash.slice(1) : null);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    visit('respuestas');
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
  }, [navigate, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 max-w-3xl">
          <h1 className="font-display text-2xl font-bold leading-tight">💬 Qué responder si ella…</h1>
          <p className="mt-2 text-[15px] text-foreground/85">
            Toca la situación que estás viviendo. Vas a ver qué significa, qué responder y qué evitar.
          </p>

          <div className="mt-5 space-y-3">
            {respuestas.map((r) => {
              const isOpen = open === r.id;
              const silencio = r.responde.startsWith('(');
              return (
                <div key={r.id} id={r.id} className={`scroll-mt-20 rounded-2xl border bg-card ${isOpen ? 'border-primary/50' : 'border-border'}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : r.id)}
                    className="w-full flex items-center gap-3 p-4 text-left"
                  >
                    <span className="text-2xl shrink-0">{r.icon}</span>
                    <span className="flex-1 font-display font-semibold leading-snug">{r.ellaDice}</span>
                    <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 space-y-3 text-sm">
                      <div className="flex gap-2 rounded-xl bg-primary/10 p-3">
                        <Lightbulb className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <p><strong>Qué significa: </strong>{r.significa}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-success mb-1.5">Qué responder</p>
                        {silencio ? (
                          <p className="rounded-xl border border-success/30 bg-success/10 p-3 font-medium">{r.responde.slice(1, -1)}</p>
                        ) : (
                          <>
                            <MessageBox text={r.responde} />
                            <div className="mt-2">
                              <CopyButton id={`resp-${r.id}`} text={r.responde} />
                            </div>
                          </>
                        )}
                      </div>
                      {r.alternativa && (
                        <p className="rounded-xl bg-secondary/40 p-3">
                          <strong>Además: </strong>
                          {r.alternativa}
                        </p>
                      )}
                      <div className="flex gap-2 rounded-xl bg-destructive/10 p-3">
                        <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                        <p><strong>No hagas esto: </strong>{r.noHagas}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6">
            <SophiaDice text="No respondas en el mismo minuto en que llega su mensaje. Respira, léelo dos veces y después contesta." />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Respuestas;
