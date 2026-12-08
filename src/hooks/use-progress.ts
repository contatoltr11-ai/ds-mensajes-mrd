import { useEffect, useState } from 'react';
import { getExtra, ExtraData } from '@/lib/progress';

// Re-renderiza quando o progresso extra muda (XP, cópias, quizzes...).
export const useProgress = (): ExtraData => {
  const [data, setData] = useState<ExtraData>(getExtra());
  useEffect(() => {
    const on = () => setData(getExtra());
    window.addEventListener('prp-progress', on);
    return () => window.removeEventListener('prp-progress', on);
  }, []);
  return data;
};
