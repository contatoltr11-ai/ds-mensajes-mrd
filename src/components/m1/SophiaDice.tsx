import sophia from '@/assets/sophia.jpg';

interface Props {
  text: string;
  title?: string;
}

const SophiaDice = ({ text, title = 'Sophia dice' }: Props) => (
  <div className="flex gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-4">
    <img
      src={sophia}
      alt="Sophia Sánchez"
      className="w-11 h-11 rounded-full object-cover shrink-0 ring-2 ring-accent/40"
      loading="lazy"
    />
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">{title}</p>
      <p className="text-sm sm:text-[15px] leading-relaxed text-foreground/90 font-quote italic">"{text}"</p>
    </div>
  </div>
);

export default SophiaDice;
