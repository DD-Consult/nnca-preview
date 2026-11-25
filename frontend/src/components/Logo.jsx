export const MARK_W = 535;
export const MARK_H = 348;

export const MARK_PATHS = {
  pillarL: "M0 0 H82 V348 H0 Z",
  pillarC: "M226 0 H308 V348 H226 Z",
  pillarR: "M453 0 H535 V348 H453 Z",
  ribbonA: "M0 0 H82 L308 348 H226 Z",
  fold: "M221.5 215 L308 348 H226 Z",
  ribbonB: "M226 0 H308 L535 348 H453 Z",
  wing: "M226 0 H272 L290 98 Z",
};

const PALETTE = {
  normal: { pillar: "#0F2942", ribbon: "#6FA6A6", fold: "#51898B", sky: "#9CC3E0", shade: "#84B0CE", text: "#0F2942", sub: "#1E7E8B" },
  reversed: { pillar: "#FFFFFF", ribbon: "#7FB8BC", fold: "#5E9DA2", sky: "#A9CCE4", shade: "#8FB9D6", text: "#FFFFFF", sub: "#7FD0DA" },
};

export const MarkShapes = ({ reversed = false }) => {
  const c = reversed ? PALETTE.reversed : PALETTE.normal;
  return (
    <>
      <path d={MARK_PATHS.pillarL} fill={c.pillar} />
      <path d={MARK_PATHS.pillarC} fill={c.pillar} />
      <path d={MARK_PATHS.pillarR} fill={c.pillar} />
      <path d={MARK_PATHS.ribbonA} fill={c.ribbon} />
      <path d={MARK_PATHS.fold} fill={c.fold} />
      <path d={MARK_PATHS.ribbonB} fill={c.sky} />
      <path d={MARK_PATHS.wing} fill={c.shade} />
    </>
  );
};

export const LogoMark = ({ reversed = false, height = 40, className = "" }) => (
  <svg height={height} width={(height * MARK_W) / MARK_H} viewBox={`0 0 ${MARK_W} ${MARK_H}`} className={className} role="img" aria-label="NN Consulting Australia mark" data-testid="brand-mark">
    <MarkShapes reversed={reversed} />
  </svg>
);

export const Logo = ({ light = false, height = 40 }) => {
  const c = light ? PALETTE.reversed : PALETTE.normal;
  return (
    <svg height={height} width={(height * 1602) / MARK_H} viewBox="0 0 1602 348" role="img" aria-label="NN Consulting Australia" data-testid="brand-logo" className="block">
      <MarkShapes reversed={light} />
      <text x="620" y="193" fill={c.text} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="136" textLength="982" lengthAdjust="spacingAndGlyphs">NN Consulting</text>
      <text x="620" y="278" fill={c.sub} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="62" textLength="677" lengthAdjust="spacing">AUSTRALIA</text>
    </svg>
  );
};
