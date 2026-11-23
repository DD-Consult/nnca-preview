import { useEffect, useState } from "react";
import { Phone, Mail, Copy, Check, Linkedin, ArrowRight, Menu, Workflow, TrendingUp, Cpu, Megaphone, GraduationCap, TrainFront, Truck, HeartPulse, Briefcase } from "lucide-react";

const SECTOR_ICONS = [GraduationCap, TrainFront, Truck, HeartPulse, Briefcase];

const PILLAR_ICONS = [Workflow, TrendingUp, Cpu, Megaphone];
import { Sheet, SheetContent, SheetTitle, SheetDescription, SheetTrigger } from "./ui/sheet";
import { motion, useScroll, useSpring, useTransform, useMotionValue, useReducedMotion } from "framer-motion";
import { Logo } from "./Logo";
import { Reveal, Intro, MaskLine, DrawRule } from "./motion";
import { NAV, TRUST, PAINS, PILLARS, STEPS, MODELS, SECTORS, scrollToId, PHONE_DISPLAY, PHONE_TEL, EMAIL } from "../data";

export const Eyebrow = ({ children, light = false }) => (
  <p className={`flex items-center gap-3 font-display text-xs sm:text-[13px] font-extrabold tracking-[0.22em] uppercase ${light ? "text-[#7FD0DA]" : "text-teal"}`}>
    <DrawRule className="block h-[3px] w-8 bg-current" />{children}
  </p>
);

const SectionHead = ({ eyebrow, title, sub, id, light = false }) => (
  <div className="grid lg:grid-cols-12 gap-6 mb-14 lg:mb-20">
    <div className="lg:col-span-7">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 id={id} className={`mt-4 font-display font-extrabold ${light ? "text-white" : "text-navy"} text-3xl sm:text-4xl lg:text-5xl leading-[1.08]`}><MaskLine delay={0.1}>{title}</MaskLine></h2>
    </div>
    {sub && <Reveal as="p" delay={0.25} className="lg:col-span-5 lg:self-end text-slate-600 text-base lg:text-lg leading-relaxed">{sub}</Reveal>}
  </div>
);

const Wrap = ({ children }) => <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">{children}</div>;

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState(null);
  const go = (id) => { setTarget(id); setOpen(false); };
  useEffect(() => { if (open) window.__lenis?.stop(); else window.__lenis?.start(); return () => window.__lenis?.start(); }, [open]);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="md:hidden h-11 w-11 flex items-center justify-center border border-hair text-navy hover:bg-tealsoft transition-colors duration-200" aria-label="Open menu" data-testid="mobile-menu-button">
          <Menu size={22} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="bg-white w-[85vw] max-w-sm p-0 border-l border-hair" data-testid="mobile-menu-drawer" data-lenis-prevent
        onCloseAutoFocus={(e) => { if (target) { e.preventDefault(); const id = target; setTarget(null); setTimeout(() => scrollToId(id), 50); } }}>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile" className="pt-16 px-6">
          {NAV.map((n, i) => (
            <button key={n.id} onClick={() => go(n.id)} data-testid={`mobile-nav-${n.id}`}
              className="w-full flex items-baseline gap-4 py-5 border-b border-hair text-left font-display font-bold text-xl text-navy hover:text-teal transition-colors duration-200">
              <span className="text-xs text-teal tabular-nums">0{i + 1}</span>{n.label}
            </button>
          ))}
          <button onClick={() => go("contact")} data-testid="mobile-nav-cta"
            className="btn-lift mt-8 w-full bg-navy hover:bg-teal text-white font-semibold h-14">
            Start a Conversation
          </button>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export const Header = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
  <header className="sticky top-0 z-50 bg-white border-b border-hair" data-testid="site-header">
    <motion.span className="absolute left-0 bottom-[-1px] h-[3px] w-full bg-teal origin-left z-10" style={{ scaleX: progress }} data-testid="scroll-progress" aria-hidden="true" />
    <Wrap>
      <div className="flex items-center justify-between h-[72px] gap-3">
        <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId("top"); }} aria-label="NN Consulting Australia home"><Logo /></a>
        <nav aria-label="Primary" className="hidden md:flex items-center gap-9">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}
              data-testid={`nav-link-${n.id}`}
              className="text-sm font-medium text-navy/80 hover:text-teal focus:outline-none focus-visible:text-teal transition-colors duration-200">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => scrollToId("contact")} data-testid="header-cta-button"
            className="btn-lift hidden sm:block bg-navy hover:bg-teal text-white text-sm font-semibold px-6 h-11">
            Start a Conversation
          </button>
          <MobileMenu />
        </div>
      </div>
    </Wrap>
  </header>
  );
};

const NPath = "M0 300V0H34L86 200V0H120V300H86L34 100V300Z";

const HeroGraphic = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yNN = useTransform(scrollY, [0, 700], [0, -50]);
  const yBlock = useTransform(scrollY, [0, 700], [0, 36]);
  const yTop = useTransform(scrollY, [0, 700], [0, -24]);
  const yBottom = useTransform(scrollY, [0, 700], [0, -46]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 70, damping: 18 });
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), { stiffness: 70, damping: 18 });
  const onMove = (e) => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { mx.set(0); my.set(0); };
  const par = (y) => (reduce ? {} : { y });
  return (
    <Intro delay={0.5} y={30} className="hidden lg:block lg:col-span-5 relative h-[540px]" style={{ perspective: 1200 }}
      data-testid="hero-graphic" aria-hidden="true" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.div className="absolute right-[-48px] bottom-0 top-[250px] w-[72%] bg-navy" style={par(yBlock)} />
      <motion.svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 440 540" preserveAspectRatio="xMinYMin meet" fill="none" style={par(yNN)}>
        <g transform="translate(0.75 50) scale(1.4)">
          <path d={NPath} stroke="#0F2942" strokeWidth="1.2" opacity="0.4" />
          <path d={NPath} transform="translate(150 0)" stroke="#1E7E8B" strokeWidth="1.2" opacity="0.85" />
        </g>
      </motion.svg>
      <motion.div className="absolute inset-0" style={reduce ? {} : { rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}>
        <motion.div className="absolute left-0 top-0 w-[76%] bg-navy text-white p-7 border-t-4 border-teal shadow-sm" style={par(yTop)}>
          <p className="font-display text-xs font-extrabold tracking-[0.2em] uppercase text-[#7FD0DA]">Practical Execution</p>
          <p className="mt-3 font-display font-bold text-xl leading-snug">From bottleneck to measurable outcome in 4–12 week sprints.</p>
        </motion.div>
        <motion.div className="absolute left-[10%] top-[300px] w-[84%] bg-white border border-hair border-l-[3px] border-l-teal p-7 shadow-lg" style={par(yBottom)}>
          <p className="font-display text-xs font-extrabold tracking-[0.2em] uppercase text-teal">One Hands-On Partner</p>
          <p className="mt-3 font-display font-bold text-xl leading-snug text-navy">Commercial growth, process improvement, and safe, human-led AI.</p>
        </motion.div>
      </motion.div>
    </Intro>
  );
};

export const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="relative bg-white overflow-hidden">
    <div className="relative">
    <div className="absolute right-0 top-0 h-full w-[42%] bg-tint hidden lg:block border-l border-hair" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M48 0H0V48" fill="none" stroke="#CBD5E1" strokeWidth="1" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
    </div>
    <Wrap>
      <div className="relative grid lg:grid-cols-12 gap-12 pt-16 pb-20 lg:pt-28 lg:pb-28">
        <div className="lg:col-span-7">
          <Intro as="p" delay={0.1} data-testid="hero-eyebrow" className="inline-block bg-tealsoft text-teal border-l-[3px] border-teal font-display text-xs font-extrabold tracking-[0.18em] px-4 py-2.5">
            SYDNEY, NSW • SERVICING AUSTRALIA-WIDE
          </Intro>
          <h1 id="hero-title" data-testid="hero-title" className="mt-8 font-display font-extrabold text-navy text-4xl sm:text-5xl lg:text-7xl leading-[1.02]">
            <MaskLine onLoad delay={0.25}>Grow smarter.{" "}</MaskLine>
            <MaskLine onLoad delay={0.4}><span className="text-teal">Operate better.</span></MaskLine>
          </h1>
          <Intro as="p" delay={0.65} className="mt-8 text-lg sm:text-xl text-navy font-medium max-w-3xl leading-relaxed">
            Flexible business improvement, commercial growth, and practical AI support for ambitious Australian businesses.
          </Intro>
          <Intro as="p" delay={0.78} className="mt-5 text-slate-600 max-w-3xl leading-relaxed">
            We partner with small and medium-sized organisations that need experienced, hands-on support to improve the way they operate, build stronger sales pipelines, and turn priorities into measurable outcomes—with no large transformation program required to get started.
          </Intro>
          <Intro delay={0.9} className="mt-10 flex flex-wrap gap-4">
            <button onClick={() => scrollToId("contact")} data-testid="hero-primary-cta"
              className="btn-lift group inline-flex items-center gap-2 bg-navy hover:bg-teal text-white font-semibold px-7 h-14">
              Start a Conversation <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button onClick={() => scrollToId("capabilities")} data-testid="hero-secondary-cta"
              className="btn-lift border border-teal bg-tealsoft text-navy hover:bg-teal hover:text-white font-semibold px-7 h-14">
              Explore Capabilities
            </button>
          </Intro>
        </div>
        <HeroGraphic />
      </div>
    </Wrap>
    </div>
    <div className="relative z-10 w-full bg-navy overflow-hidden" data-testid="trust-strip">
      <div className="marquee-track flex w-max items-center py-6 font-display text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-white">
        {[0, 1, 2, 3, 4, 5].map((c) => (
          <ul key={c} aria-hidden={c > 0 ? "true" : undefined} className="marquee-set flex shrink-0 items-center">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center whitespace-nowrap">
                <span className="px-8 sm:px-10">{t}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export const Pains = () => (
  <section aria-labelledby="pains-title" className="bg-band py-24 lg:py-32">
    <Wrap>
      <SectionHead id="pains-title" eyebrow="Where we start" title="When businesses call us" sub="Practical support for the everyday bottlenecks that slow down growing SMEs." />
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8" data-testid="pain-grid">
        {PAINS.map((p, i) => (
          <Reveal key={i} delay={(i % 2) * 0.1 + Math.floor(i / 2) * 0.12} className="h-full">
          <article data-testid={`pain-card-${i + 1}`}
            className="group relative h-full bg-white border border-hair border-l-[3px] border-l-teal shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-teal p-8 lg:p-12 transition-[box-shadow,transform,border-color] duration-200 ease-out">
            <p className="mb-4 font-display text-xs font-extrabold tracking-[0.18em] uppercase text-teal" data-testid={`pain-tag-${i + 1}`}>{p.tag}</p>
            <h3 className="font-display font-bold text-navy text-xl lg:text-[22px] leading-snug">“{p.q}”</h3>
            <p className="mt-5 text-slate-600 leading-relaxed">{p.a}</p>
          </article>
          </Reveal>
        ))}
      </div>
    </Wrap>
  </section>
);

export const Capabilities = () => (
  <section id="capabilities" aria-labelledby="cap-title" className="bg-white py-24 lg:py-32">
    <Wrap>
      <SectionHead id="cap-title" eyebrow="Capabilities" title="Four ways we can help" sub="Commercial and operational thinking in one hands-on partner." />
      <div className="grid md:grid-cols-2 gap-6 lg:gap-8" data-testid="capabilities-grid">
        {PILLARS.map((p, idx) => {
          const Icon = PILLAR_ICONS[idx];
          return (
          <Reveal key={p.n} delay={(idx % 2) * 0.1 + Math.floor(idx / 2) * 0.12} className="h-full">
          <article data-testid={`pillar-${p.n}`} className="group h-full bg-tint border border-hair border-l-[3px] border-l-teal shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-teal p-8 lg:p-12 transition-[box-shadow,transform,border-color] duration-200 ease-out">
            <div className="flex items-baseline gap-4">
              <span className="font-display font-extrabold text-6xl text-navy tabular-nums leading-none">{p.n}</span>
              <DrawRule className="block h-[3px] flex-1 bg-teal" delay={0.35 + (idx % 2) * 0.1 + Math.floor(idx / 2) * 0.12} />
              <Reveal as="span" y={8} delay={1.1 + (idx % 2) * 0.1 + Math.floor(idx / 2) * 0.12} className="flex h-12 w-12 shrink-0 items-center justify-center bg-tealsoft self-center" data-testid={`pillar-icon-${p.n}`} aria-hidden="true">
                <Icon size={24} strokeWidth={1.75} className="text-teal" />
              </Reveal>
            </div>
            <h3 className="mt-6 font-display font-bold text-navy text-2xl">{p.t}</h3>
            <p className="mt-4 text-slate-600 leading-relaxed">{p.d}</p>
          </article>
          </Reveal>
          );
        })}
      </div>
    </Wrap>
  </section>
);

const StepBadge = ({ children, delay }) => {
  const reduce = useReducedMotion();
  const cls = "inline-flex h-11 w-11 items-center justify-center text-white font-display font-extrabold text-sm tracking-wider";
  if (reduce) return <span className={`${cls} bg-teal`}>{children}</span>;
  return (
    <motion.span className={cls} initial={{ backgroundColor: "rgba(255,255,255,0.14)" }}
      whileInView={{ backgroundColor: "#1E7E8B" }} viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay }}>{children}</motion.span>
  );
};

export const HowWeWork = () => (
  <section id="how-we-work" aria-labelledby="how-title" className="bg-navy py-24 lg:py-32">
    <Wrap>
      <SectionHead light id="how-title" eyebrow="How we work" title="Flexible support, without unnecessary complexity" />
      <ol className="grid md:grid-cols-4" data-testid="process-stepper">
          {STEPS.map((s, i) => (
            <li key={s.n} data-testid={`step-${s.n}`} className="relative pt-8 pb-10 md:pr-8">
              <span className="absolute top-0 left-0 h-1 w-full bg-white/15" aria-hidden="true" />
              <DrawRule className="absolute top-0 left-0 block h-1 w-full bg-teal" delay={0.3 + i * 0.55} />
              <StepBadge delay={0.3 + i * 0.55}>{s.n}</StepBadge>
              <Reveal as="div" delay={0.2 + i * 0.55}>
                <h3 className="mt-4 font-display font-extrabold text-white text-xl">{s.t}</h3>
                <p className="mt-3 text-slate-300 text-sm leading-relaxed">{s.d}</p>
              </Reveal>
            </li>
          ))}
      </ol>
    </Wrap>
  </section>
);

export const Engagement = () => {
  const [active, setActive] = useState(0);
  const m = MODELS[active];
  return (
    <section id="engagement" aria-label="Engagement models" className="bg-white py-24 lg:py-32">
      <Wrap>
        <div className="grid lg:grid-cols-12 gap-10" data-testid="engagement-selector">
          <Reveal className="lg:col-span-4">
            <Eyebrow>Engagement models</Eyebrow>
            <h3 className="mt-4 font-display font-bold text-navy text-2xl">Choose the shape that fits.</h3>
            <div role="tablist" aria-label="Engagement models" className="mt-8 border-t border-hair">
              {MODELS.map((x, i) => (
                <button key={x.t} role="tab" aria-selected={active === i} id={`tab-${i}`} aria-controls="model-panel"
                  data-testid={`engagement-tab-${i + 1}`} onClick={() => setActive(i)}
                  className={`w-full flex items-center justify-between text-left px-4 py-4 border-b border-hair font-display font-semibold transition-[padding,background-color,color] duration-200 border-l-[3px] ${active === i ? "border-l-teal bg-tealsoft text-navy" : "border-l-transparent text-navy/70 hover:bg-tint hover:text-navy hover:pl-5"}`}>
                  <span>{x.t}</span>
                  <span className="text-sm text-teal font-extrabold tabular-nums">0{i + 1}</span>
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.15} id="model-panel" role="tabpanel" aria-labelledby={`tab-${active}`} data-testid="engagement-panel"
            className="lg:col-span-8 border border-teal/25 border-t-4 border-t-navy bg-tealsoft p-8 lg:p-14 flex flex-col justify-between min-h-[280px]">
            <div key={active} className="rise">
              <span className="inline-block bg-white border border-teal/30 text-teal text-xs font-display font-extrabold tracking-[0.18em] uppercase px-3 py-1.5">{m.tag}</span>
              <h4 className="mt-6 font-display font-extrabold text-navy text-3xl lg:text-4xl">{m.t}</h4>
              <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-xl">{m.d}</p>
              <div className="mt-8 pt-6 border-t border-navy/15 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6" data-testid="engagement-ideal-for">
                <span className="shrink-0 font-display text-xs font-extrabold tracking-[0.2em] uppercase text-teal border-l-[3px] border-teal pl-3">Ideal for</span>
                <span className="text-navy font-semibold leading-snug max-w-md">{m.ideal}</span>
              </div>
            </div>
            <button onClick={() => scrollToId("contact")} data-testid="engagement-cta"
              className="mt-10 self-start inline-flex items-center gap-2 text-navy font-semibold hover:text-teal transition-colors duration-200 border-b border-navy hover:border-teal pb-1">
              Discuss this option <ArrowRight size={16} />
            </button>
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
};

export const Sectors = () => (
  <section id="sectors" aria-labelledby="sectors-title" className="bg-band py-24 lg:py-32 border-y border-hair">
    <Wrap>
      <SectionHead id="sectors-title" eyebrow="Sectors" title="Built for your business" />
      <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-hair border border-hair" data-testid="sector-list">
        {SECTORS.map((s, i) => {
          const Icon = SECTOR_ICONS[i];
          return (
          <Reveal as="li" key={s} delay={i * 0.09} data-testid={`sector-${i + 1}`} className="bg-white border-l-[3px] border-l-teal p-6 min-h-[190px] flex flex-col gap-8 hover:bg-tealsoft transition-colors duration-200">
            <div className="flex items-start justify-between">
              <span className="font-display text-xl font-extrabold text-navy tracking-wider border-b-[3px] border-teal pb-1">0{i + 1}</span>
            </div>
            <div>
              <Icon size={20} strokeWidth={1.75} className="text-teal mb-3" data-testid={`sector-icon-${i + 1}`} aria-hidden="true" />
              <span className="block font-display font-bold text-navy text-lg leading-snug">{s}</span>
            </div>
          </Reveal>
          );
        })}
      </ul>
      <Reveal as="article" className="mt-16 grid lg:grid-cols-12 gap-8 bg-navy text-white p-8 lg:p-14" data-testid="differentiator-callout">
        <div className="lg:col-span-3"><p className="font-display text-xs font-extrabold tracking-[0.2em] uppercase text-[#7FD0DA]">What sets us apart</p></div>
        <div className="lg:col-span-9">
          <p className="font-display font-bold text-2xl lg:text-3xl leading-snug">Commercial and operational thinking in one partner.</p>
          <p className="mt-5 text-white/80 text-lg leading-relaxed max-w-3xl">We focus on the practical work between a good idea and a measurable outcome: the calls, follow-ups, systems, documentation, and stakeholder coordination needed to make progress.</p>
        </div>
      </Reveal>
    </Wrap>
  </section>
);

export const Footer = () => (
  <footer className="bg-navy text-white border-t border-white/15" data-testid="site-footer">
    <Wrap>
      <div className="py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5"><Logo light /><p className="mt-5 text-white/70 text-sm max-w-sm">Flexible business improvement, commercial growth, and practical AI support for ambitious Australian businesses.</p></div>
        <nav aria-label="Footer" className="md:col-span-4 flex flex-col gap-3 text-sm">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }} data-testid={`footer-link-${n.id}`} className="text-white/80 hover:text-[#7FD0DA] transition-colors w-fit">{n.label}</a>
          ))}
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }} className="text-white/80 hover:text-[#7FD0DA] transition-colors w-fit">Contact</a>
        </nav>
        <div className="md:col-span-3 text-sm space-y-3">
          <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2 text-white/80 hover:text-[#7FD0DA]"><Phone size={15} />{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-white/80 hover:text-[#7FD0DA] break-all"><Mail size={15} />{EMAIL}</a>
          <a href="#" title="LinkedIn page coming soon" data-placeholder="linkedin-url" data-testid="footer-linkedin-link" className="flex items-center gap-2 text-white/80 hover:text-[#7FD0DA]"><Linkedin size={15} />LinkedIn</a>
        </div>
      </div>
      <div className="border-t border-white/15 py-6 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/60">
        <p>© 2026 NN Consulting Australia. All rights reserved.</p>
        <p>Sydney, NSW • Australia-Wide Service</p>
      </div>
    </Wrap>
  </footer>
);

export const CopyEmail = ({ dark = false }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch (e) {
      const t = document.createElement("textarea"); t.value = EMAIL; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" onClick={copy} data-testid="copy-email-button" aria-label="Copy email address"
      className={`inline-flex items-center gap-1.5 border text-xs font-semibold px-2.5 h-8 transition-colors duration-200 ${dark ? "border-white/30 text-white hover:bg-white/10 hover:border-[#7FD0DA]" : "border-hair hover:border-teal hover:bg-tealsoft text-navy"}`}>
      {copied ? <Check size={14} className={dark ? "text-[#7FD0DA]" : "text-teal"} /> : <Copy size={14} />}
      <span data-testid="copy-email-feedback" aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
};
