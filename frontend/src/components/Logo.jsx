export const Logo = ({ light = false }) => (
  <div className="flex items-center gap-3" data-testid="brand-logo">
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
      <rect width="38" height="38" fill={light ? "#FFFFFF" : "#0F2942"} />
      <path d="M9 28V10l10 18V10M19 28V10l10 18V10" fill="none" stroke={light ? "#0F2942" : "#FFFFFF"} strokeWidth="2.4" strokeLinejoin="miter" />
      <rect x="9" y="31" width="20" height="2" fill="#1E7E8B" />
    </svg>
    <div className="leading-tight">
      <div className={`font-display font-bold text-[15px] tracking-tight ${light ? "text-white" : "text-navy"}`}>NN Consulting Australia</div>
      <div className="mt-0.5 inline-block bg-tealsoft text-teal font-display text-[10px] font-bold tracking-[0.18em] px-1.5 py-px">NNCA</div>
    </div>
  </div>
);
