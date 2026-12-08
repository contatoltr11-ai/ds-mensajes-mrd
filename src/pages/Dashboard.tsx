import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Unlock, CheckCircle, Star, Users, ShieldCheck, Sparkles, Search } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProgressBar from '@/components/ProgressBar';
import { getUser, isAuthenticated, isOnboardingComplete } from '@/lib/storage';
import { useEffect } from 'react';

interface ModuleCardProps {
  moduleNumber: number;
  title: string;
  description: string;
  isUnlocked: boolean;
  progress?: number;
  price?: string;
  socialProof?: { buyers: number; successRate: number };
  onClick: () => void;
  icon: React.ReactNode;
  isComingSoon?: boolean;
}

const ModuleCard = ({ 
  moduleNumber, 
  title, 
  description, 
  isUnlocked, 
  progress, 
  price, 
  socialProof,
  onClick,
  icon,
  isComingSoon = false
}: ModuleCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: moduleNumber * 0.1 }}
      whileHover={!isComingSoon ? { y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' } : {}}
      onClick={!isComingSoon ? onClick : undefined}
      className={`
        relative p-6 rounded-2xl transition-all duration-300
        ${isComingSoon 
          ? 'bg-muted/30 border-2 border-border opacity-60 cursor-not-allowed' 
          : isUnlocked 
          ? 'bg-card border-2 border-success shadow-lg cursor-pointer' 
          : 'bg-muted/30 border-2 border-border opacity-90 cursor-pointer'
        }
      `}
    >
      {/* Status Badge */}
      <div className={`
        absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-semibold
        ${isComingSoon
          ? 'bg-warning text-warning-foreground'
          : isUnlocked 
          ? 'bg-success text-success-foreground' 
          : 'bg-muted text-muted-foreground'
        }
      `}>
        {isComingSoon ? '⏰ Pronto' : isUnlocked ? '✅ Desbloqueado' : '🔒 Bloqueado'}
      </div>

      {/* Module Header */}
      <div className="flex items-start gap-4 mt-2">
        <div className={`
          w-14 h-14 rounded-xl flex items-center justify-center shrink-0
          ${isComingSoon
            ? 'bg-warning/10 text-warning'
            : isUnlocked ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground'}
        `}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${isComingSoon ? 'text-warning' : isUnlocked ? 'text-success' : 'text-muted-foreground'}`}>
            MÓDULO {moduleNumber}
          </p>
          <h3 className="font-display text-xl font-bold truncate">{title}</h3>
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>

      {/* Progress (only for unlocked modules with progress) */}
      {isUnlocked && progress !== undefined && progress > 0 && (
        <div className="mt-4">
          <ProgressBar progress={progress} size="sm" showPercentage />
        </div>
      )}

      {/* Price or Coming Soon (only for locked modules) */}
      {!isUnlocked && (
        <div className="mt-4 flex items-center justify-between">
          <div>
            {isComingSoon ? (
              <p className="text-lg font-bold text-warning">Actualización en breve</p>
            ) : (
              <>
                <p className="text-2xl font-bold text-primary">{price}</p>
                <p className="text-xs text-muted-foreground">Acceso de por vida</p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Social Proof (only for locked modules that aren't coming soon) */}
      {!isUnlocked && !isComingSoon && socialProof && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {socialProof.buyers} personas compraron hoy
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-warning" />
              {socialProof.successRate}% de éxito
            </span>
          </div>
        </div>
      )}

      {/* CTA Button */}
      <div className="mt-6">
        <button
          disabled={isComingSoon}
          className={`
            w-full py-3 rounded-xl font-semibold transition-all
            ${isComingSoon
              ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
              : isUnlocked 
              ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
              : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }
          `}
        >
          {isComingSoon
            ? 'Actualización en breve'
            : isUnlocked 
            ? (progress && progress > 0 ? 'Continuar' : 'Comenzar') 
            : 'Desbloquear Ahora'
          }
        </button>
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(getUser());

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/');
      return;
    }
    
    if (!isOnboardingComplete()) {
      navigate('/onboarding');
      return;
    }
  }, [navigate]);

  if (!user) return null;

  const modules = [
    {
      number: 1,
      title: 'PRP · Mensajes Inteligentes',
      description: 'Tus mensajes listos para copiar, el diagnóstico de tu caso y las 7 lecciones con Sophia.',
      isUnlocked: true,
      progress: user.modulo_1_progreso,
      icon: <Sparkles className="w-7 h-7" />,
      isComingSoon: false,
    },
    {
      number: 2,
      title: 'Protocolo 89: Scripts Exactos',
      description: 'Scripts Exactos Para Reconquistarla. Accede al protocolo completo ahora mismo.',
      isUnlocked: true,
      icon: <ShieldCheck className="w-7 h-7" />,
      isComingSoon: false,
    },
    {
      number: 3,
      title: 'Diagnóstico de Ruptura',
      description: 'Análisis de Ruptura',
      isUnlocked: true,
      icon: <Search className="w-7 h-7" />,
      isComingSoon: false,
    },
  ];

  const handleModuleClick = (moduleNumber: number) => {
    if (moduleNumber === 1) {
      navigate('/modulo1');
    } else if (moduleNumber === 2) {
      navigate('/modulo2');
    } else if (moduleNumber === 3) {
      navigate('/modulo3');
    }
  };

  const features = [
    'Mensajes listos para copiar en cada situación',
    'Diagnóstico personalizado de tu caso',
    '7 lecciones prácticas con Sophia Sánchez',
    'Acceso de por vida',
  ];


  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center md:text-left"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
              Bienvenido, {user.nombre}
            </h1>
            <p className="text-muted-foreground text-lg">
              Tu viaje hacia la reconquista
            </p>
          </motion.div>

          {/* Modules Section */}
          <section className="mb-12">
            <h2 className="font-display text-xl font-semibold mb-6">Tus Módulos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => (
                <ModuleCard
                  key={module.number}
                  moduleNumber={module.number}
                  title={module.title}
                  description={module.description}
                  isUnlocked={module.isUnlocked}
                  progress={module.progress}
                  icon={module.icon}
                  isComingSoon={module.isComingSoon}
                  onClick={() => handleModuleClick(module.number)}
                />
              ))}
            </div>
          </section>

          {/* Features Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="font-display text-xl font-semibold mb-6">¿Por qué este programa?</h2>
            <div className="card-premium">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-success shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

        </div>
      </main>

      <Footer />

    </div>
  );
};

export default Dashboard;