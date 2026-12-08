// Caixa que parece uma bolha de chat, com o texto pronto para copiar.
interface Props {
  text: string;
}

const MessageBox = ({ text }: Props) => {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <div className="rounded-2xl rounded-tl-sm bg-[#1f3b2d] border border-success/30 px-4 py-3 text-[15px] leading-relaxed text-white whitespace-pre-line break-words">
      {parts.map((p, i) =>
        p.startsWith('[') ? (
          <span key={i} className="rounded bg-warning/20 px-1 text-warning font-medium">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </div>
  );
};

export default MessageBox;
