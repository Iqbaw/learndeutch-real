/** Side view of a yellow U-Bahn carriage, facing right. */
export function TrainArt({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 330 92" aria-hidden="true">
      <path d="M8 14 Q8 6 16 6 H292 Q312 6 318 30 L322 58 Q323 72 310 72 H16 Q8 72 8 64Z" fill="#F7C400" />
      <path d="M284 18 H296 Q305 18 308 32 L310 42 H284Z" fill="#1c1b17" />
      {[22, 98, 196].map((x) => <rect key={x} x={x} y="18" width="44" height="26" rx="4" fill="#1c1b17" />)}
      {[72, 148, 246].map((x) => <g key={x}><rect x={x} y="16" width="24" height="52" rx="3" fill="#e0b000" /><rect x={x + 4} y="21" width="16" height="22" rx="2" fill="#1c1b17" /></g>)}
      <circle cx="313" cy="58" r="4" fill="#fffbe6" />
      <rect x="20" y="72" width="284" height="6" fill="#34322b" />
      {[48, 84, 238, 274].map((x) => <circle key={x} cx={x} cy="80" r="9" fill="#4a473d" stroke="#8d8877" strokeWidth="3" />)}
    </svg>
  );
}
