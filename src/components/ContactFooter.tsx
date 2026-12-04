import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  Server,
  User,
  Video,
} from 'lucide-react';
import { MEET_SLOTS, PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const SESSION_DURATIONS = ['15 min', '30 min', '45 min'] as const;
const GOOGLE_MEET_TOPIC = 'Google Meet Session';

function getDefaultDateString(): string {
  const now = new Date();
  now.setDate(now.getDate() + 1);
  return now.toISOString().split('T')[0];
}

function buildGoogleCalendarUrl(params: {
  name: string;
  organization: string;
  topic: string;
  message: string;
  date: string;
  slotId: string;
  duration: string;
}): string {
  const slotHoursMap: Record<string, { hour: number; minute: number }> = {
    'slot-1000': { hour: 10, minute: 0 },
    'slot-1200': { hour: 12, minute: 0 },
    'slot-1500': { hour: 15, minute: 0 },
    'slot-1730': { hour: 17, minute: 30 },
    'slot-2000': { hour: 20, minute: 0 },
  };
  const chosen = slotHoursMap[params.slotId] || { hour: 15, minute: 0 };
  const durationMins = parseInt(params.duration, 10) || 30;

  // PKT is UTC+5
  const [y, m, d] = (params.date || getDefaultDateString()).split('-').map(Number);
  const startUtc = new Date(Date.UTC(y, (m || 1) - 1, d || 1, chosen.hour - 5, chosen.minute));
  const endUtc = new Date(startUtc.getTime() + durationMins * 60 * 1000);

  const fmt = (dt: Date) =>
    dt
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  const title = `Google Meet: ${params.name || 'Consultation'} & Muhammad Hammad (GRC)`;
  const details = [
    `GRC Cyber Security Session with ${PROFILE.name} (${PROFILE.role})`,
    params.organization ? `Organization: ${params.organization}` : '',
    `Duration: ${params.duration}`,
    '',
    params.message || 'Discussion on ISO 27001, PTA CTDISR, or GRC project management.',
  ]
    .filter(Boolean)
    .join('\n');

  const query = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${fmt(startUtc)}/${fmt(endUtc)}`,
    details,
    location: 'Google Meet (Video Call)',
    add: PROFILE.email,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

export default function ContactFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const conduitRef = useRef<SVGPathElement>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-1500');
  const [sessionDuration, setSessionDuration] = useState<(typeof SESSION_DURATIONS)[number]>('30 min');
  const [meetDate, setMeetDate] = useState<string>(getDefaultDateString);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    topic: 'ISO 27001 / PTA CTDISR Audit',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const isMeetSelected = formState.topic === GOOGLE_MEET_TOPIC;

  useEffect(() => {
    const pathEl = conduitRef.current;
    if (!pathEl) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const length = pathEl.getTotalLength();
    gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to(pathEl, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const selectedSlot = useMemo(
    () => MEET_SLOTS.find((s) => s.id === selectedSlotId) || MEET_SLOTS[2],
    [selectedSlotId]
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim()) return;
    setSubmitted(true);
  };

  const googleCalendarUrl = useMemo(
    () =>
      buildGoogleCalendarUrl({
        ...formState,
        date: meetDate,
        slotId: selectedSlotId,
        duration: sessionDuration,
      }),
    [formState, meetDate, selectedSlotId, sessionDuration]
  );

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${isMeetSelected ? 'Google Meet Request' : 'Portfolio Inquiry'}] ${formState.topic} — ${
      formState.name || 'Visitor'
    }`
  )}&body=${encodeURIComponent(
    [
      `Name: ${formState.name}`,
      `Organization: ${formState.organization || 'N/A'}`,
      `Topic: ${formState.topic}`,
      isMeetSelected
        ? `Requested Google Meet: ${meetDate} · ${selectedSlot.timePkt} (${sessionDuration})`
        : '',
      '',
      formState.message,
    ]
      .filter((line) => line !== '')
      .join('\n')
  )}`;

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative bg-[#050511] pt-20 pb-12"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Top Section Header + Secure Connection Line Drawing */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#00F0FF]">04. Direct Communication</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Establish a Secure Connection
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Send a direct briefing or choose <span className="text-[#00F0FF]">Google Meet Session</span> in
              the engagement scope dropdown to select from recommended time slots.
            </p>
          </div>

          {/* Secure Connection Animation: User Icon -> Encrypted Line -> Server Icon */}
          <div
            className="hud-glass flex items-center gap-4 rounded-2xl px-6 py-4 lg:min-w-[380px]"
            aria-label="Encrypted connection schematic between visitor and portfolio server"
          >
            <div className="flex flex-col items-center gap-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#080E24] text-slate-200">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">Client</span>
            </div>

            <div className="relative flex-1">
              <svg viewBox="0 0 180 32" className="h-8 w-full overflow-visible" aria-hidden="true">
                <line
                  x1="4"
                  y1="16"
                  x2="176"
                  y2="16"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  ref={conduitRef}
                  d="M 4 16 L 176 16"
                  fill="none"
                  stroke="#00F0FF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border border-[#00F0FF]/40 bg-[#050511] p-1 text-[#00F0FF]">
                <Lock className="h-3 w-3" aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]">
                <Server className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="font-mono text-[11px] text-[#00F0FF]">GRC Node</span>
            </div>
          </div>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Portrait, Direct Links, Download Resume */}
          <div className="hud-glass flex flex-col justify-between rounded-2xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-5">
                {!imgError ? (
                  <img
                    src={PROFILE.photoPath}
                    alt="Portrait of Muhammad Hammad Ul Hassan"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-24 w-24 shrink-0 rounded-2xl border border-[#00F0FF]/30 bg-slate-100 object-cover object-top"
                  />
                ) : (
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#0B1633] font-display text-2xl font-bold text-[#00F0FF]">
                    MH
                  </div>
                )}

                <div>
                  <h3 className="font-display text-xl font-bold text-white">{PROFILE.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#00F0FF]">{PROFILE.role}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    BS Information Technology · Bahria University
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-3.5 border-t border-white/8 pt-6 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-slate-200 hover:text-[#00F0FF] transition-colors truncate"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/12 px-2.5 py-1 text-xs text-slate-300 hover:border-[#00F0FF]/40 hover:text-white shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <Phone className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums">{PROFILE.phone}</span>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>

                <div className="flex items-center gap-3 text-slate-300">
                  <Video className="h-4 w-4 shrink-0 text-[#00F0FF]" aria-hidden="true" />
                  <span>Google Meet Sessions · Mon–Fri (PKT / UTC+5)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons: LinkedIn, Email, Download Resume */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/8 pt-6">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#00F0FF]/50 hover:text-[#00F0FF] whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download="Muhammad_Hammad_Ul_Hassan_Resume.pdf"
                className="btn-cyber-glow inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-xs font-semibold whitespace-nowrap"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right: Direct Inquiry & Conditional Google Meet Session Scheduler Form */}
          <div className="hud-glass rounded-2xl p-7 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00F0FF]/40 bg-[#00F0FF]/12 text-[#00F0FF]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {isMeetSelected ? 'Google Meet Request Ready' : 'Inquiry Prepared'}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
                  {isMeetSelected ? (
                    <>
                      Your Google Meet session with{' '}
                      <span className="font-medium text-white">{PROFILE.name}</span> for{' '}
                      <span className="font-mono text-[#00F0FF]">
                        {meetDate} · {selectedSlot.timePkt} ({sessionDuration})
                      </span>{' '}
                      is ready to schedule. Add it directly to Google Calendar with Google Meet or
                      dispatch your request via email.
                    </>
                  ) : (
                    <>
                      Your message for <span className="font-medium text-white">{PROFILE.name}</span>{' '}
                      regarding <span className="text-[#00F0FF]">{formState.topic}</span> is ready.
                    </>
                  )}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {isMeetSelected && (
                    <a
                      href={googleCalendarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber-glow inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold whitespace-nowrap"
                    >
                      <Video className="h-4 w-4" aria-hidden="true" />
                      <span>Schedule Google Meet on Calendar</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={mailtoHref}
                    className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold whitespace-nowrap ${
                      isMeetSelected
                        ? 'border border-white/15 bg-white/5 text-white hover:border-[#00F0FF]/50 hover:text-[#00F0FF]'
                        : 'btn-cyber-glow'
                    }`}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email Client</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState({
                        name: '',
                        organization: '',
                        topic: 'ISO 27001 / PTA CTDISR Audit',
                        message: '',
                      });
                    }}
                    className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-white/35 hover:text-white"
                  >
                    Reset Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder="e.g. Ayesha Khan"
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-medium text-slate-300">
                      Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={formState.organization}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, organization: e.target.value }))
                      }
                      placeholder="Company or Agency"
                      className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                    Engagement Scope
                  </label>
                  <select
                    id="contact-topic"
                    value={formState.topic}
                    onChange={(e) => setFormState((s) => ({ ...s, topic: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white focus:border-[#00F0FF] focus:outline-none"
                  >
                    <option value="ISO 27001 / PTA CTDISR Audit">
                      ISO 27001 / PTA CTDISR Audit
                    </option>
                    <option value="GRC Project Management (Budgeting to Deployment)">
                      GRC Project Management (Budgeting to Deployment)
                    </option>
                    <option value="Security Awareness & Phishing Reduction">
                      Security Awareness & Phishing Reduction
                    </option>
                    <option value="Executive & Advisory Opportunity">
                      Executive & Advisory Opportunity
                    </option>
                    <option value={GOOGLE_MEET_TOPIC}>
                      Google Meet Session
                    </option>
                  </select>
                </div>

                {/* Google Meet Date, Duration & Recommended Time Slots — visible ONLY when "Google Meet Session" is selected */}
                {isMeetSelected && (
                  <div className="space-y-4 rounded-xl border border-[#00F0FF]/25 bg-[#060B1E]/90 p-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="meet-date"
                          className="flex items-center gap-1.5 text-xs font-medium text-slate-300"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
                          <span>Preferred Date</span>
                        </label>
                        <input
                          id="meet-date"
                          type="date"
                          value={meetDate}
                          min={getDefaultDateString()}
                          onChange={(e) => setMeetDate(e.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#050511] px-3 py-2 text-xs font-mono text-white focus:border-[#00F0FF] focus:outline-none"
                        />
                      </div>

                      <div>
                        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                          <Clock className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
                          <span>Session Duration</span>
                        </span>
                        <div className="mt-1.5 flex gap-1.5">
                          {SESSION_DURATIONS.map((dur) => (
                            <button
                              key={dur}
                              type="button"
                              onClick={() => setSessionDuration(dur)}
                              className={`flex-1 rounded-lg border py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                                sessionDuration === dur
                                  ? 'border-[#00F0FF] bg-[#00F0FF]/15 text-[#00F0FF]'
                                  : 'border-white/10 bg-[#050511] text-slate-300 hover:border-white/25'
                              }`}
                            >
                              {dur}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-300">
                          Recommended Google Meet Time Slots (PKT · UTC+5)
                        </span>
                        <span className="font-mono text-[#00F0FF]">{selectedSlot.timePkt}</span>
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {MEET_SLOTS.map((slot) => {
                          const isSelected = slot.id === selectedSlotId;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlotId(slot.id)}
                              className={`flex flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-colors ${
                                isSelected
                                  ? 'border-[#00F0FF] bg-[#0B1C38] text-white'
                                  : 'border-white/10 bg-[#050511] text-slate-300 hover:border-[#00F0FF]/40'
                              }`}
                            >
                              <span className="font-mono text-xs font-semibold text-white tabular-nums">
                                {slot.timePkt}
                              </span>
                              <span
                                className={`mt-0.5 text-[11px] ${
                                  slot.recommended ? 'text-[#00F0FF]' : 'text-slate-400'
                                }`}
                              >
                                {slot.windowLabel} · {slot.utcOffsetLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Briefing Notes
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Share your compliance objectives, audit scope, or meeting agenda..."
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#060B1E] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-slate-400">
                    {isMeetSelected
                      ? `Selected: ${meetDate} · ${selectedSlot.timePkt}`
                      : `Direct dispatch to ${PROFILE.email}`}
                  </span>
                  <button
                    type="submit"
                    className="btn-cyber-glow inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold whitespace-nowrap"
                  >
                    {isMeetSelected ? (
                      <>
                        <Video className="h-4 w-4" aria-hidden="true" />
                        <span>Request Google Meet</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Footer Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 {PROFILE.name}. GRC Cyber Security Project Manager.</p>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-white transition-colors">
              Top
            </a>
            <a href="#command-center" className="hover:text-white transition-colors">
              Command Center
            </a>
            <a href="#awareness-timeline" className="hover:text-white transition-colors">
              Awareness Week
            </a>
            <a href="#skills-toolkit" className="hover:text-white transition-colors">
              Skills
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
