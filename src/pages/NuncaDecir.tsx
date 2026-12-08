import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle, CheckCircle2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SophiaDice from '@/components/m1/SophiaDice';
import { nuncaDecir } from '@/data/mensajes';
import { visit } from '@/lib/progress';
import { isAuthenticated } from '@/lib/storage';

const NuncaDecir = () => {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    visit('nunca');
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-6 max-w-3xl">
          <span className="inline-block rounded-full bg-warning/20 text-warning text-[11px] font-bold px-2.5 py-1 mb-2">BONO</span>
          <h1 className="font-display text-2xl font-bold leading-tight">🚫 Guía: Qué NUNCA decir</h1>
          <p className="mt-2 text-[15px] text-foreground/85">
            Estas frases parecen inofensivas, pero alejan a la mujer más rápido que el silencio. Para cada una, tienes
            qué decir en su lugar.
          </p>

          <div className="mt-5 space-y-3">
            {nuncaDecir.map((n, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-start gap-2 mb-2">
                  <XCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <p className="font-display font-semibold text-destructive leading-snug">{n.frase}</p>
                </div>
                <p className="text-sm text-muted-foreground mb-3 pl-7">{n.porQue}</p>
                <div className="flex items-start gap-2 rounded-xl bg-success/10 p-3">
                  <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  <p className="text-sm">
                    <strong className="text-success">Mejor: </strong>
                    {n.mejor}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <SophiaDice text="Si dudas entre mandar un mensaje o no mandarlo, casi siempre la respuesta es: no lo mandes hoy." />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NuncaDecir;
