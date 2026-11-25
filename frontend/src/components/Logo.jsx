import { LOGO_FULL_URL, MARK_URL } from "../data";

export const MARK_W = 112;
export const MARK_H = 96;

export const MARK_PATHS = {
  pillarL: "M0 0H16V96H0Z",
  pillarC: "M48 0H64V96H48Z",
  pillarR: "M96 0H112V96H96Z",
  ribbonA: "M0 0L18 0L64 96L46 96Z",
  ribbonB: "M48 0L66 0L112 96L94 96Z",
};

const PALETTE = {
  normal: { pillar: "#0F2942", ribbon: "#5D9499", sky: "#92BBD9", text: "#0F2942", sub: "#1E7E8B" },
  reversed: { pillar: "#FFFFFF", ribbon: "#7FB8BC", sky: "#A9CCE4", text: "#FFFFFF", sub: "#7FD0DA" },
};

export const MarkShapes = ({ reversed = false }) => {
  const c = reversed ? PALETTE.reversed : PALETTE.normal;
  return (
    <>
      <rect x="0" y="0" width="16" height="96" fill={c.pillar} />
      <rect x="48" y="0" width="16" height="96" fill={c.pillar} />
      <rect x="96" y="0" width="16" height="96" fill={c.pillar} />
      <polygon points="0,0 18,0 64,96 46,96" fill={c.ribbon} />
      <polygon points="48,0 66,0 112,96 94,96" fill={c.sky} />
    </>
  );
};

export const LogoMark = ({ reversed = false, height = 40, className = "" }) => (
  <svg height={height} width={(height * MARK_W) / MARK_H} viewBox={`0 0 ${MARK_W} ${MARK_H}`} fill="none" className={className} role="img" aria-label="NN Consulting Australia mark" data-testid="brand-mark">
    <MarkShapes reversed={reversed} />
  </svg>
);

export const Logo = ({ light = false, height = 36 }) => {
  const c = light ? PALETTE.reversed : PALETTE.normal;
  return (
    <svg height={height} width={(height * 439) / 96} viewBox="0 0 439 96" fill="none" role="img" aria-label="NN Consulting Australia" data-testid="brand-logo" className="block">
      <MarkShapes reversed={light} />
      <text x="138" y="50" fill={c.text} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="800" fontSize="40" textLength="301" lengthAdjust="spacingAndGlyphs">NN Consulting</text>
      <text x="138" y="77" fill={c.sub} fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="19" textLength="208" lengthAdjust="spacing">AUSTRALIA</text>
    </svg>
  );
};

const CROPS = {
  full: { ratio: 1622 / 367, size: "123.3% auto", pos: "50% 50%" },
  icon: { ratio: 556 / 367, size: "359.7% auto", pos: "13.1% 50%" },
};

export const LogoBadge = ({ variant = "full", height = 44, testId }) => {
  const c = CROPS[variant];
  return (
    <span className="inline-block bg-white rounded-md px-3.5 py-2 shadow-sm" data-testid={testId}>
      <span role="img" aria-label="NN Consulting Australia" className="block bg-no-repeat"
        style={{ height, width: height * c.ratio, backgroundImage: `url("${LOGO_FULL_URL}")`, backgroundSize: c.size, backgroundPosition: c.pos }} />
    </span>
  );
};

export const LogoImage = ({ height = 44, testId }) => {
  const c = CROPS.full;
  return (
    <span role="img" aria-label="NN Consulting Australia" data-testid={testId} className="block bg-no-repeat mix-blend-multiply"
      style={{ height, width: height * c.ratio, backgroundImage: `url("${LOGO_FULL_URL}")`, backgroundSize: c.size, backgroundPosition: c.pos }} />
  );
};

export const LogoReversed = ({ height = 48, testId }) => (
  <img src="/assets/logo-reversed.png" alt="NN Consulting Australia" data-testid={testId} className="block w-auto" style={{ height }} />
);

export const BrandLockup = ({ reversed = false, markHeight = 40, testId }) => {
  const w = markHeight * (687 / 447);
  return (
    <span className="flex items-center gap-3" data-testid={testId} role="img" aria-label="NN Consulting Australia">
      {reversed ? (
        <img src="/assets/nn-mark-reversed.png" alt="" style={{ height: markHeight, width: w }} className="block" />
      ) : (
        <span className="block bg-no-repeat mix-blend-multiply" aria-hidden="true"
          style={{ height: markHeight, width: w, backgroundImage: `url("${MARK_URL}")`, backgroundSize: "116.2% auto", backgroundPosition: "27% 52.8%" }} />
      )}
      <span className="leading-none">
        <span className={`block font-display font-extrabold text-[19px] tracking-tight ${reversed ? "text-white" : "text-navy"}`}>NN Consulting</span>
        <span className={`mt-1.5 block font-display font-bold text-[9.5px] tracking-[0.42em] ${reversed ? "text-[#7FD0DA]" : "text-teal"}`}>AUSTRALIA</span>
      </span>
    </span>
  );
};
