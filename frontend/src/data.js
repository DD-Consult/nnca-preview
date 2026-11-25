export const MARK_URL = "https://customer-assets-39nsmqrw.emergentagent.net/job_nnca-preview--74bvz02f/artifacts/0d888f2090310f25_NN%20Consulting%20Logo%202.png";
export const LOGO_FULL_URL = "https://customer-assets-39nsmqrw.emergentagent.net/job_nnca-preview--74bvz02f/artifacts/1b5b3d7428918000_NN%20Consulting%20Logo%202.webp";
export const LOGO_URL = "https://customer-assets-39nsmqrw.emergentagent.net/job_nnca-preview--74bvz02f/artifacts/13cd68de7d0f0dc5_NN%20Consulting%20Logo%202.png";
export const PHONE_DISPLAY = "0452 543 330";
export const PHONE_TEL = "0452543330";
export const EMAIL = "nnconsulting.aus@gmail.com";

export const NAV = [
  { label: "Capabilities", id: "capabilities" },
  { label: "How We Work", id: "how-we-work" },
  { label: "Sectors", id: "sectors" },
  { label: "FAQ", id: "faq" },
];

export const TRUST = ["Commercial Growth", "Business Improvement", "Workforce Development", "Practical AI"];

export const PAINS = [
  { tag: "Sales Follow-Up", q: "We get enquiries, but we are not following up consistently.", a: "We build structured CRM discipline, sales scripts, and repeatable follow-up campaigns so opportunities don't slip through the cracks." },
  { tag: "Operations & Systems", q: "Our processes are too manual, and systems do not work well together.", a: "We map workflows, document clear SOPs, and coordinate system improvements across your team." },
  { tag: "Practical AI", q: "We want to use AI but need a practical starting point.", a: "We identify high-value, low-risk AI use cases and coordinate safe, human-led automation workflows." },
  { tag: "LinkedIn Presence", q: "Our LinkedIn presence is inconsistent and we do not have the time to manage it.", a: "We create structured executive and company content calendars that build commercial credibility." },
];

export const PILLARS = [
  { n: "01", t: "Business Improvement", d: "Business process reviews, workflow mapping, SOPs and documentation, CRM/system implementation coordination, and quality/ISO readiness support." },
  { n: "02", t: "Sales & Business Development", d: "Sales prospecting, lead conversion, follow-up campaigns, CRM pipeline management, and employer/channel partnerships." },
  { n: "03", t: "AI & Automation Solutions", d: "AI opportunity and readiness reviews, practical use-case identification, routine workflow automation planning, and specialist-led implementation with human oversight." },
  { n: "04", t: "Content & Social Media", d: "LinkedIn strategy, executive and company positioning, content calendars, campaign coordination, and performance reporting." },
];

export const STEPS = [
  { n: "01", t: "Discovery", d: "A focused conversation about your biggest growth and operational challenges." },
  { n: "02", t: "Action Plan", d: "A practical shortlist of opportunities, quick wins, owners, and a delivery approach." },
  { n: "03", t: "Delivery", d: "Hands-on support through a defined sprint, project, or monthly allocation." },
  { n: "04", t: "Review", d: "Simple reporting on activities, outcomes, and recommended next steps." },
];

export const MODELS = [
  { t: "Targeted Sprints", tag: "4–12 weeks", ideal: "One defined growth or improvement priority.", d: "A 4–12 week engagement to address one defined growth or improvement priority." },
  { t: "Monthly Support", tag: "Ongoing", ideal: "Ongoing business development, content delivery, or project coordination.", d: "A predictable allocation of hours for ongoing business development, content delivery, or project coordination." },
  { t: "Project Coordination", tag: "Cross-functional", ideal: "Cross-functional initiatives, system changes, documentation, and external specialist delivery.", d: "Structured support for cross-functional initiatives, system changes, documentation, and external specialist delivery." },
  { t: "Specialist Collaboration", tag: "Alongside experts", ideal: "Work that needs deeper technical expertise alongside your qualified internal or external specialists.", d: "Working alongside your qualified internal or external specialists where deeper technical expertise is needed." },
];

export const SECTORS = [
  "Education & Training (RTOs)",
  "Infrastructure & Rail",
  "Supply Chain & Industrial",
  "Health & Aged Care",
  "Trades & Professional Services",
];

export const FAQS = [
  { q: "How do we get started with NN Consulting Australia?", a: "Getting started is simple. Send an enquiry through the form, call 0452 543 330, or email nnconsulting.aus@gmail.com. We begin with a focused discovery conversation about your growth and operational challenges, then outline a practical action plan. No large transformation program is required to begin working together." },
  { q: "How long is a typical business improvement or growth sprint?", a: "Targeted sprints typically run four to twelve weeks and focus on one defined growth or improvement priority, such as fixing CRM follow-up, documenting key processes, or building a content calendar. Scope, owners, and outcomes are agreed upfront so progress is measurable and the engagement stays practical." },
  { q: "Do you work with businesses outside of Sydney?", a: "Yes. NN Consulting Australia is based in Sydney, NSW, and services businesses Australia-wide. Most discovery conversations, planning, and delivery are coordinated remotely by phone, video, and shared tools, with on-site support considered where it adds value for your team and project." },
  { q: "How does NN Consulting approach AI and automation for SMEs?", a: "We start with a practical AI opportunity and readiness review, identifying high-value, low-risk use cases. We then plan routine workflow automation and coordinate specialist-led implementation with human oversight, so SMEs adopt AI safely, avoid unnecessary complexity, and keep people in control of important decisions." },
  { q: "What industries do you specialise in?", a: "We support small and medium-sized organisations across Education and Training (RTOs), Infrastructure and Rail, Supply Chain and Industrial, Health and Aged Care, and Trades and Professional Services. Our commercial and operational approach applies wherever practical growth and process support is needed." },
];

export const PRIORITIES = [
  "Business Improvement & Processes",
  "Sales & Pipeline Growth",
  "Practical AI & Automation",
  "LinkedIn & Content Strategy",
  "General Enquiry",
];

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
  else el.scrollIntoView({ behavior: "auto", block: "start" });
};
