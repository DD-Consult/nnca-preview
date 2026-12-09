import { useState } from "react";
import { Phone, Mail, Linkedin, MapPin, CheckCircle2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Eyebrow, CopyEmail } from "./Sections";
import { Reveal, MaskLine } from "./motion";
import { BrandLockup } from "./Logo";
import { FAQS, PRIORITIES, PHONE_DISPLAY, PHONE_TEL, EMAIL } from "../data";

export const Faq = () => (
  <section id="faq" aria-labelledby="faq-title" className="bg-white py-24 lg:py-32">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq-title" className="mt-4 font-display font-extrabold text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"><MaskLine delay={0.1}>Common questions</MaskLine></h2>
      </div>
      <div className="lg:col-span-8">
        <Accordion type="single" collapsible defaultValue="faq-0" className="border-t border-hair" data-testid="faq-accordion">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.08}><AccordionItem value={`faq-${i}`} className="group border-b border-hair px-4 hover:bg-tealsoft hover:border-b-teal transition-[background-color,border-color] duration-200 ease-in-out" data-testid={`faq-item-${i + 1}`}>
              <AccordionTrigger className="py-6 text-left font-display font-bold text-navy text-lg hover:no-underline group-hover:text-teal transition-colors duration-200" data-testid={`faq-trigger-${i + 1}`}>
                <span className="pr-4">{f.q}</span>
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed pb-6 max-w-2xl">{f.a}</AccordionContent>
            </AccordionItem></Reveal>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

const empty = { full_name: "", company: "", email: "", phone: "", priority: "", message: "" };

const validate = (v) => {
  const e = {};
  if (v.full_name.trim().length < 2) e.full_name = "Please enter your full name.";
  if (!v.company.trim()) e.company = "Please enter your company name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim())) e.email = "Please enter a valid work email.";
  if (v.phone && !/^[+\d][\d\s()-]{7,}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (!v.priority) e.priority = "Please choose a primary priority.";
  if (v.message.trim().length < 5) e.message = "Please tell us a little about what you need.";
  return e;
};

const Field = ({ label, name, error, children }) => (
  <div>
    <label htmlFor={name} className="block text-sm font-semibold text-navy mb-2">{label}</label>
    {children}
    {error && <p className="mt-1.5 text-sm text-red-600" data-testid={`error-${name}`} role="alert">{error}</p>}
  </div>
);

const inputCls = "w-full h-12 px-4 bg-white border border-[#CBD5E1] text-navy placeholder:text-slate-400 focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal transition-colors duration-200";

const LeadForm = () => {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [bot, setBot] = useState("");
  const set = (k) => (e) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus("sending");
    try {
      const body = new URLSearchParams({ "form-name": "enquiry", ...v, "bot-field": bot }).toString();
      const res = await fetch("/__forms.html", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!res.ok && process.env.NODE_ENV === "production") throw new Error("submit failed");
      setStatus("sent");
      setV(empty);
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-hair bg-tealsoft p-10 h-full flex flex-col justify-center" data-testid="enquiry-success" role="status">
        <CheckCircle2 size={36} className="text-teal" />
        <h3 className="mt-5 font-display font-extrabold text-navy text-2xl">Thanks — your enquiry is in.</h3>
        <p className="mt-3 text-slate-600">Nikheel will review it and be in touch shortly. For anything urgent, call {PHONE_DISPLAY}.</p>
        <button onClick={() => setStatus("idle")} data-testid="enquiry-send-another" className="mt-6 self-start text-navy font-semibold border-b border-navy hover:text-teal hover:border-teal">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative border border-[#CBD5E1] bg-tint p-6 sm:p-10 pt-8 sm:pt-12 space-y-5" data-testid="enquiry-form">
      <span className="absolute inset-x-0 top-0 h-1 bg-teal" aria-hidden="true" />
      <p className="hidden" aria-hidden="true">
        <label>Leave this field empty: <input name="bot-field" tabIndex={-1} autoComplete="off" value={bot} onChange={(e) => setBot(e.target.value)} /></label>
      </p>
      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full Name" name="full_name" error={errors.full_name}><input id="full_name" data-testid="input-full-name" className={inputCls} value={v.full_name} onChange={set("full_name")} autoComplete="name" /></Field>
        <Field label="Company Name" name="company" error={errors.company}><input id="company" data-testid="input-company" className={inputCls} value={v.company} onChange={set("company")} autoComplete="organization" /></Field>
        <Field label="Work Email" name="email" error={errors.email}><input id="email" type="email" data-testid="input-email" className={inputCls} value={v.email} onChange={set("email")} autoComplete="email" /></Field>
        <Field label="Phone Number" name="phone" error={errors.phone}><input id="phone" type="tel" data-testid="input-phone" className={inputCls} value={v.phone} onChange={set("phone")} autoComplete="tel" /></Field>
      </div>
      <Field label="Primary Priority" name="priority" error={errors.priority}>
        <select id="priority" data-testid="input-priority" className={inputCls} value={v.priority} onChange={set("priority")}>
          <option value="">Select a priority…</option>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </Field>
      <Field label="Message" name="message" error={errors.message}>
        <textarea id="message" rows={5} data-testid="input-message" className={`${inputCls} h-auto py-3 resize-y`} value={v.message} onChange={set("message")} />
      </Field>
      {status === "error" && <p className="text-sm text-red-600" data-testid="enquiry-error" role="alert">Something went wrong sending your enquiry. Please try again or email {EMAIL}.</p>}
      <button type="submit" disabled={status === "sending"} data-testid="enquiry-submit-button"
        className="btn-lift w-full sm:w-auto bg-teal hover:bg-navy disabled:opacity-60 text-white font-semibold px-10 h-14">
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
};

export const Contact = () => (
  <section id="contact" aria-labelledby="contact-title" className="bg-navy text-white py-24 lg:py-32">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <div className="max-w-3xl mb-14">
        <Eyebrow light>Contact</Eyebrow>
        <h2 id="contact-title" className="mt-4 font-display font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-[1.08]"><MaskLine delay={0.1}>Ready for a practical{" "}</MaskLine><MaskLine delay={0.22}>conversation?</MaskLine></h2>
        <Reveal as="p" delay={0.3} className="mt-6 text-white/80 text-lg leading-relaxed">Tell us what is taking too much time, where sales opportunities are being lost, or what your team wants to achieve.</Reveal>
      </div>
      <div className="grid lg:grid-cols-12 gap-10">
        <Reveal as="article" className="lg:col-span-5 bg-[#163A5C] border border-white/15 border-l-[3px] border-l-[#7FD0DA] p-8 lg:p-10 self-start" data-testid="founder-card">
          <BrandLockup reversed markHeight={46} testId="contact-logo" />
          <h3 className="mt-6 font-display font-extrabold text-white text-2xl">Nikheel Naidu</h3>
          <p className="text-[#7FD0DA] font-semibold text-sm mt-1">Founder & Business Consultant</p>
          <p className="mt-5 text-white/80 text-sm flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-[#7FD0DA]" /><span>Sydney, NSW | Servicing Australia-Wide</span></p>
          <dl className="mt-6 divide-y divide-white/15 border-t border-white/15 text-sm">
            <div className="py-4 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-white/60"><Phone size={15} />Phone</dt>
              <dd><a href={`tel:${PHONE_TEL}`} data-testid="contact-phone-link" className="font-semibold text-white hover:text-[#7FD0DA]">{PHONE_DISPLAY}</a></dd>
            </div>
            <div className="py-4 flex flex-wrap items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-white/60"><Mail size={15} />Email</dt>
              <dd className="flex items-center gap-3 flex-wrap"><a href={`mailto:${EMAIL}`} data-testid="contact-email-link" className="font-semibold text-white hover:text-[#7FD0DA] break-all">{EMAIL}</a><CopyEmail dark /></dd>
            </div>
            <div className="py-4 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-white/60"><Linkedin size={15} />LinkedIn</dt>
              <dd><a href="#" title="LinkedIn page coming soon" data-placeholder="linkedin-url" data-testid="contact-linkedin-link" className="font-semibold text-white hover:text-[#7FD0DA]">Coming soon</a></dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.15} className="lg:col-span-7"><LeadForm /></Reveal>
      </div>
    </div>
  </section>
);
