import type { Lang } from '../lib/i18n';

interface Props {
  value: Lang;
  onChange: (v: Lang) => void;
}

export function LangSwitch({ value, onChange }: Props) {
  return (
    <div
      role="radiogroup"
      aria-label="Idioma"
      className="relative inline-flex p-[3px] bg-verd/[0.08] border border-verd/[0.15] rounded-full select-none"
    >
      <div
        className="absolute top-[3px] bottom-[3px] w-[calc(50%-3px)] bg-paper rounded-full shadow-[0_1px_2px_#1a332c26,0_0_0_1px_#5DA68426] transition-[left] duration-200"
        style={{ left: value === 'ca' ? 3 : 'calc(50% + 1.5px)' }}
      />
      <button
        type="button"
        role="radio"
        aria-checked={value === 'ca'}
        onClick={() => onChange('ca')}
        className={`relative z-10 appearance-none border-0 bg-transparent text-[11px] font-bold tracking-[0.1em] text-verd-fons px-3 py-1.5 rounded-full cursor-pointer transition-opacity transition-colors ${
          value === 'ca' ? 'opacity-100 text-verd-dark' : 'opacity-55'
        }`}
      >
        CA
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={value === 'es'}
        onClick={() => onChange('es')}
        className={`relative z-10 appearance-none border-0 bg-transparent text-[11px] font-bold tracking-[0.1em] text-verd-fons px-3 py-1.5 rounded-full cursor-pointer transition-opacity transition-colors ${
          value === 'es' ? 'opacity-100 text-verd-dark' : 'opacity-55'
        }`}
      >
        ES
      </button>
    </div>
  );
}
