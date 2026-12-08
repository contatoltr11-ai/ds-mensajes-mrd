import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { markCopied } from '@/lib/progress';

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
};

interface Props {
  id: string;
  text: string;
  label?: string;
  className?: string;
}

const CopyButton = ({ id, text, label = 'Copiar', className = '' }: Props) => {
  const [done, setDone] = useState(false);
  const onClick = async () => {
    const ok = await copyText(text);
    if (!ok) return;
    setDone(true);
    markCopied(id);
    setTimeout(() => setDone(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
        done ? 'bg-success text-white' : 'gradient-primary text-white'
      } ${className}`}
    >
      {done ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      {done ? '¡Copiado!' : label}
    </button>
  );
};

export default CopyButton;
