export const MARK_W = 535;
export const MARK_H = 348;

export const MARK_PATHS = {
  pillarL: "M0 24 L82 136 V348 H0 Z",
  pillarC: "M222 0 H304 V348 H222 Z",
  pillarR: "M452 0 H535 V348 H452 Z",
  ribbonA: "M0 24 V20 Q0 0 22 0 H75 L320 335 Q326 348 308 348 H237 Z",
  fold: "M232 200 L322 315 L318 336 Q314 348 296 348 H237 Z",
  ribbonB: "M222 22 Q222 0 244 0 H297 L535 326 V334 Q535 348 521 348 H460 Z",
  wing: "M222 18 Q222 0 242 0 H275 L240 110 L193 135 Z",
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
