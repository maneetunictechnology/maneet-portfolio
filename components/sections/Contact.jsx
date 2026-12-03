"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEVELOPER_PROFILE } from "@/lib/constants";
import MagneticButton from "@/components/ui/MagneticButton";
import {
  Mail,
  Github,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "2982dc38-e584-4264-aff4-ce31d398e439";

const QUICK_TOPICS = [
  "Engineering Role",
  "Project Inquiry",
  "Technical Consultation",
  "Collaboration",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _gotcha: "",
};

export default function Contact() {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const formCardRef = useRef(null);

  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [feedback, setFeedback] = useState("");
  const [deliveredDirectly, setDeliveredDirectly] = useState(true);
  const [submittedPayload, setSubmittedPayload] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = [leftRef.current, formCardRef.current].filter(Boolean);
      if (targets.length > 0) {
        gsap.from(targets, {
          scrollTrigger: {
            trigger: container,
            start: "top 92%",
            once: true,
            fastScrollEnd: true,
          },
          y: 24,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(data?.subject || "Portfolio Inquiry");
    const body = encodeURIComponent(
      `Hi Maneet,\n\nName: ${data?.name || ""}\nEmail: ${data?.email || ""}\n\n${
        data?.message || ""
      }`
    );
    return `mailto:${DEVELOPER_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name (minimum 2 characters).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (trimmedSubject.length < 3) {
      setStatus("error");
      setFeedback("Please specify a brief subject (minimum 3 characters).");
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus("error");
      setFeedback("Please provide a brief message (minimum 10 characters).");
      return;
    }

    if (form._gotcha) {
      return;
    }

    setStatus("submitting");
    setFeedback("Sending...");

    try {
      const formData = new FormData(e.target);
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("from_name", "MANEET Portfolio");
      formData.append("replyto", trimmedEmail);
      formData.set("subject", `[Portfolio] ${trimmedSubject}`);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await res.json().catch(() => ({}));

      if (data.success) {
        setSubmittedPayload({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
        });
        setDeliveredDirectly(true);
        setStatus("success");
        setFeedback("Form Submitted Successfully. Your inquiry has been delivered.");
        setForm(INITIAL_FORM);
        e.target.reset();
      } else {
        setStatus("error");
        setFeedback(
          data.message || "Error submitting form. Please use direct email below."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please use the email client option instead.");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setFeedback("");
    setSubmittedPayload(null);
  };

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative py-24 sm:py-32 bg-[#0A0A0A] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Background dramatic ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.05] rounded-full blur-[180px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Info & Point-to-Point Summary */}
          <div ref={leftRef} className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent/30 bg-accent/[0.05] text-xs font-mono tracking-widest text-accent uppercase mb-6 shadow-[0_0_20px_rgba(199,255,74,0.15)]">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
              <span>Open to Opportunities</span>
            </div>

            <h2 className="text-4xl sm:text-5xl xl:text-6xl font-heading font-extrabold tracking-tightest leading-[0.98] text-text-primary uppercase mb-5 select-none">
              DIRECT{" "}
              <span className="text-accent underline decoration-accent/40 decoration-4 underline-offset-8 drop-shadow-[0_0_30px_rgba(199,255,74,0.25)]">
                INQUIRY.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-text-secondary font-light leading-relaxed mb-6">
              Structured communication for engineering roles, project consultations, and technical collaborations.
            </p>

            {/* Point-to-Point Highlights */}
            <ul className="space-y-3 mb-8 text-sm text-text-secondary">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Full-time Frontend &amp; Full-Stack Engineering roles</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Commercial web applications &amp; UI architecture</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Responses provided within one business day</span>
              </li>
            </ul>

            {/* Direct Email Card */}
            <div className="w-full p-5 rounded-2xl border border-white/10 bg-[#121212]/90 backdrop-blur-md mb-6 flex items-center justify-between gap-4 hover:border-accent/40 transition-all duration-300">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent shrink-0">
                  <Mail size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase text-text-muted tracking-widest">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${DEVELOPER_PROFILE.email}`}
                    className="block text-sm sm:text-base font-heading font-bold text-text-primary hover:text-accent transition-colors truncate"
                  >
                    {DEVELOPER_PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 text-xs font-mono text-text-secondary hover:text-accent hover:border-accent/40 flex items-center gap-1.5 transition-all active:scale-95 shrink-0"
                aria-label="Copy email address"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-accent" />
                    <span className="text-accent">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Secondary Links */}
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                as="a"
                href={DEVELOPER_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] text-text-primary font-heading font-bold text-xs tracking-wider uppercase flex items-center gap-2 hover:bg-white/10 hover:border-white/30 transition-all"
              >
                <Github size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                className="px-5 py-3 rounded-full border border-white/15 bg-white/[0.03] text-text-secondary font-heading font-bold text-xs tracking-wider uppercase flex items-center gap-2 hover:text-accent hover:border-accent/40 transition-all"
              >
                <Mail size={16} />
                <span>Email App</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div ref={formCardRef} className="lg:col-span-7">
            <div className="p-6 sm:p-8 md:p-10 rounded-3xl border border-white/10 bg-[#121212]/90 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-accent block mb-1">
                    Contact Form
                  </span>
                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-text-primary">
                    Submit an Inquiry
                  </h3>
                </div>
                <span className="text-xs font-mono text-text-muted hidden sm:inline">
                  &bull; Direct Delivery
                </span>
              </div>

              {status === "success" ? (
                <div className="py-8 text-center space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/40 flex items-center justify-center text-accent mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h4 className="text-2xl font-heading font-bold text-text-primary">
                      Inquiry Submitted
                    </h4>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {feedback}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {!deliveredDirectly && submittedPayload && (
                      <a
                        href={buildMailtoHref(submittedPayload)}
                        className="px-6 py-3 rounded-full bg-accent text-black font-heading font-bold text-xs tracking-wider uppercase inline-flex items-center gap-2 hover:bg-[#bbf63c] transition-all shadow-[0_0_25px_rgba(199,255,74,0.3)]"
                      >
                        <Mail size={15} />
                        <span>Open in Email Client</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-full border border-white/15 bg-white/[0.04] text-text-primary font-heading font-bold text-xs tracking-wider uppercase hover:border-accent/40 hover:text-accent transition-all"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot field */}
                  <input
                    type="text"
                    name="_gotcha"
                    value={form._gotcha}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        maxLength={80}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/60 focus:bg-white/[0.06] transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        maxLength={120}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/60 focus:bg-white/[0.06] transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject + Quick Topic Pills */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-mono uppercase tracking-wider text-text-secondary"
                      >
                        Subject
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {QUICK_TOPICS.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({ ...prev, subject: topic }))
                            }
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border transition-colors ${
                              form.subject === topic
                                ? "border-accent bg-accent/15 text-accent"
                                : "border-white/10 bg-white/[0.02] text-text-muted hover:text-text-primary hover:border-white/25"
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={120}
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Specify the role, project scope, or inquiry topic"
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/60 focus:bg-white/[0.06] transition-all"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono uppercase tracking-wider text-text-secondary mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      maxLength={3000}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Provide details regarding the role, project requirements, or expected timeline."
                      className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent/60 focus:bg-white/[0.06] transition-all resize-y min-h-[120px]"
                    />
                  </div>

                  {/* Error Banner */}
                  {status === "error" && feedback && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-xs sm:text-sm flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <AlertCircle size={16} className="shrink-0" />
                        <span>{feedback}</span>
                      </div>
                      <a
                        href={buildMailtoHref(form)}
                        className="text-xs font-mono underline text-accent shrink-0"
                      >
                        Use Email App
                      </a>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="px-8 py-3.5 rounded-full bg-accent text-black font-heading font-bold text-sm tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(199,255,74,0.3)] hover:bg-[#bbf63c] hover:shadow-[0_0_40px_rgba(199,255,74,0.45)] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 size={17} className="animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send size={16} />
                        </>
                      )}
                    </button>

                    <span className="text-[11px] font-mono text-text-muted">
                      Direct &amp; Confidential
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
