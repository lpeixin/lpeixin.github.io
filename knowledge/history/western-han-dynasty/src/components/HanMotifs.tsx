import React from 'react';

export const HanCloudPattern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 34C24 34 32 14 54 14C70 14 76 26 92 26C106 26 114 10 132 10C152 10 158 28 176 28C194 28 202 16 220 16C228 16 234 20 238 24"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M48 14C52 8 60 8 62 13M126 10C131 4 140 5 142 11M214 16C218 11 225 11 227 16"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      opacity="0.7"
    />
    <circle cx="92" cy="26" r="2.2" fill="currentColor" opacity="0.65" />
    <circle cx="176" cy="28" r="2.2" fill="currentColor" opacity="0.65" />
  </svg>
);

export const BambooDivider: React.FC<{
  seal: string;
  title: string;
  subtitle?: string;
  id?: string;
}> = ({ seal, title, subtitle, id }) => (
  <div id={id} className="scroll-mt-20 mb-6 pt-2">
    <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[var(--han-border)] relative">
      {/* 竹简编绳节结装饰 */}
      <div className="flex items-center gap-3.5">
        <span className="han-seal px-2.5 py-1 rounded text-xs font-bold tracking-widest shrink-0">
          {seal}
        </span>
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-[var(--han-ink)]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-[var(--han-muted)] mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      <HanCloudPattern className="w-36 sm:w-48 h-8 text-[var(--han-gold)] opacity-45 hidden sm:block" />

      {/* 底部竹简契口装饰条 */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[1px] pointer-events-none"
        style={{
          background:
            'repeating-linear-gradient(90deg, var(--han-gold) 0px, var(--han-gold) 18px, transparent 18px, transparent 26px)',
          opacity: 0.35,
        }}
      />
    </div>
  </div>
);

export const SealStamp: React.FC<{
  label: string;
  value: string;
  variant?: 'vermilion' | 'gold' | 'jade';
  hint?: string;
}> = ({ label, value, variant = 'vermilion', hint }) => {
  const styles =
    variant === 'vermilion'
      ? 'border-[#B83B2A]/70 bg-[#B83B2A]/12 text-[#E57363] dark:text-[#F08C7E]'
      : variant === 'gold'
      ? 'border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#A97D19] dark:text-[#E5C86B]'
      : 'border-[#3E6B65]/70 bg-[#3E6B65]/12 text-[#2F5C56] dark:text-[#74B3AA]';

  return (
    <div
      className={`rounded-lg border px-3.5 py-2.5 flex flex-col justify-between transition-colors ${styles}`}
      title={hint}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] uppercase tracking-widest opacity-80 font-medium">{label}</span>
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
      </div>
      <div className="font-serif text-base sm:text-lg font-bold mt-1 tracking-wide">{value}</div>
      {hint && <div className="text-[11px] opacity-75 mt-0.5 leading-snug">{hint}</div>}
    </div>
  );
};
