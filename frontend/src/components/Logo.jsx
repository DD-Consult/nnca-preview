export const MARK_PATHS = {
  pillarL: "M0 0H16V96H0Z",
  pillarC: "M48 0H64V96H48Z",
  pillarR: "M96 0H112V96H96Z",
  ribbonA: "M0 0L18 0L64 96L46 96Z",
  ribbonB: "M48 0L66 0L112 96L94 96Z",
};

export const BrandLockup = ({ reversed = false, markHeight = 40, testId }) => {
  const w = markHeight * (687 / 447);
  const src = reversed ? "/assets/nn-mark-reversed.png" : "/assets/nn-mark.png";
  return (
    <span className="flex items-center gap-3" data-testid={testId} role="img" aria-label="NN Consulting Australia">
      <img src={src} alt="" width={w} height={markHeight} style={{ height: markHeight, width: w }}
        className={`block ${reversed ? "" : "mix-blend-multiply"}`} />
      <span className="leading-none">
        <span className={`block font-display font-extrabold text-[19px] tracking-tight ${reversed ? "text-white" : "text-navy"}`}>NN Consulting</span>
        <span className={`mt-1.5 block font-display font-bold text-[9.5px] tracking-[0.42em] ${reversed ? "text-[#7FD0DA]" : "text-teal"}`}>AUSTRALIA</span>
      </span>
    </span>
  );
};
