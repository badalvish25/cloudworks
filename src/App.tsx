import { useRef, useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react';
import {
  ABOUT_DETAILS,
  CASE_STUDIES,
  CREATOR_PROFILE,
  SERVICES,
  TESTIMONIALS,
  type CaseStudy,
  type ServiceCategory,
} from './data/profile';
import { ResilientImage } from './components/ResilientImage';
import { CaseStudyModal } from './components/CaseStudyModal';

const FILTER_OPTIONS: ServiceCategory[] = ['All', 'Paid Growth', 'Content', 'Retention'];

const FOCUS_OPTIONS = [
  'Paid Social & Growth',
  'Short-Form Video & Content',
  'Email & Retention Funnels',
  'Brand Launch Strategy',
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('All');
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    focus: string;
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const filteredStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeFilter);

  const scrollToSection = (id: string, focusContact = false) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusContact) {
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 350);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyHandle = async (channelName: string, handle: string) => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopiedChannel(channelName);
      window.setTimeout(() => setCopiedChannel(null), 2000);
    } catch {
      setCopiedChannel(null);
    }
  };

  const handleInquireFromModal = (category: string) => {
    const mappedFocus =
      category === 'Paid Growth'
        ? FOCUS_OPTIONS[0]
        : category === 'Content'
          ? FOCUS_OPTIONS[1]
          : FOCUS_OPTIONS[2];
    setFocus(mappedFocus);
    setSubmittedData(null);
    setSelectedStudy(null);
    scrollToSection('contact', true);
  };

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setFormError('Please share a brief note about your project (at least 10 characters).');
      return;
    }

    setFormError(null);
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      focus,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      {/* Top Navigation: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#FAFAFA]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToSection('top');
            }}
            className="font-display text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
          >
            {CREATOR_PROFILE.name}
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#about"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('about');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline underline-offset-4 decoration-zinc-300 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('services');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline underline-offset-4 decoration-zinc-300 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
            >
              Services
            </a>
            <a
              href="#work"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('work');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline underline-offset-4 decoration-zinc-300 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
            >
              Work
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('contact');
              }}
              className="whitespace-nowrap shrink-0 py-1 hover:text-zinc-950 hover:underline underline-offset-4 decoration-zinc-300 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E40AF]"
            >
              Contact
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0 md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Compact Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-zinc-200 bg-white px-5 py-3 md:hidden"
          >
            <div className="flex items-center justify-between gap-4">
              {(['About', 'Services', 'Work', 'Contact'] as const).map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.toLowerCase());
                  }}
                  className="py-2 text-sm font-medium text-zinc-700 hover:text-zinc-950 whitespace-nowrap"
                >
                  {item}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Hero Split + Full-Width Proof Strip */}
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-between gap-8 lg:col-span-7 py-2">
              <div className="space-y-6">
                <p className="text-xs font-medium text-zinc-500 sm:text-sm">
                  {CREATOR_PROFILE.kicker}
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-tight text-zinc-950 max-w-2xl">
                  {CREATOR_PROFILE.heroHeadline}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                  {CREATOR_PROFILE.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('contact', true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                >
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#work"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('work');
                  }}
                  className="inline-flex h-11 items-center px-2 text-sm font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 transition-colors duration-150 hover:text-zinc-950 hover:decoration-zinc-950 whitespace-nowrap shrink-0"
                >
                  See Selected Work
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ResilientImage
                src={CREATOR_PROFILE.heroImage}
                alt={CREATOR_PROFILE.heroImageAlt}
                fallbackTitle={CREATOR_PROFILE.name}
                containerClassName="aspect-[4/3] lg:aspect-auto lg:h-full w-full rounded-2xl border border-zinc-200"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

        </section>

        {/* 2. About & Simple Info */}
        <section id="about" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-medium text-[#1E40AF]">About</p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {ABOUT_DETAILS.heading}
              </h2>
              <div className="space-y-4 text-base leading-relaxed text-zinc-600">
                {ABOUT_DETAILS.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                {ABOUT_DETAILS.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:gap-6"
                  >
                    <h3 className="text-sm font-semibold text-zinc-950 sm:col-span-4">
                      {fact.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 sm:col-span-8 sm:text-base">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Services: Asymmetric Bento Grid */}
        <section
          id="services"
          className="border-y border-zinc-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-10">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-[#1E40AF]">Services</p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Four ways we can build momentum together.
                </h2>
              </div>
              <p className="text-sm text-zinc-500 max-w-sm">
                Available as an ongoing monthly growth partner or a focused 90-day launch sprint.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.number}
                  className={`flex flex-col justify-between gap-6 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-7 ${
                    service.featured ? 'md:col-span-2' : 'md:col-span-1'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-sm font-medium text-[#1E40AF] tabular-nums">
                        {service.number}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-zinc-600 sm:text-base max-w-xl">
                      {service.summary}
                    </p>
                  </div>

                  <p className="border-t border-zinc-200 pt-4 text-xs font-medium text-zinc-500">
                    {service.deliverable}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Selected Work & Attributable Proof */}
        <section id="work" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium text-[#1E40AF]">Selected Work</p>
              <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                Recent campaigns with measurable outcomes.
              </h2>
            </div>

            {/* Functional Segmented Filter Controls */}
            <div
              role="group"
              aria-label="Filter case studies by discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 self-start sm:self-auto"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    aria-pressed={isActive}
                    className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#1E40AF] ${
                      isActive
                        ? 'bg-zinc-950 text-white'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors duration-150 hover:border-zinc-300"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E40AF]"
                  >
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      fallbackTitle={study.client}
                      containerClassName="aspect-[4/3] w-full border-b border-zinc-200"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-medium text-zinc-900">{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{study.year}</span>
                    </div>

                    <h3 className="font-display text-lg font-semibold leading-snug text-zinc-950">
                      <button
                        type="button"
                        onClick={() => setSelectedStudy(study)}
                        className="text-left hover:text-[#1E40AF] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                      >
                        {study.title}
                      </button>
                    </h3>

                    <p className="font-mono text-xs font-medium text-[#1E40AF] tabular-nums">
                      {study.headlineMetric}
                    </p>

                    <p className="text-sm leading-relaxed text-zinc-600">{study.summary}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    className="inline-flex h-10 items-center gap-1.5 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:text-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Client Testimonials Immediately Adjacent to Case Studies */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between gap-5 rounded-xl border border-zinc-200 bg-white p-6 sm:p-7"
              >
                <blockquote className="text-sm leading-relaxed text-zinc-700 sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="border-t border-zinc-200 pt-4 text-xs text-zinc-500">
                  <span className="font-semibold text-zinc-950">{item.name}</span>
                  <span aria-hidden="true"> · </span>
                  <span>
                    {item.role}, {item.organization}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 5. Contact & Simple Inquiry Form */}
        <section
          id="contact"
          className="border-t border-zinc-200 bg-white py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-5">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#1E40AF]">Contact</p>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                    Tell me what you are building.
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-600 sm:text-base">
                    Share a short note about your product, current channels, and timeline. I reply
                    personally within one business day.
                  </p>
                </div>

                <div className="divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div>
                      <p className="text-xs text-zinc-500">Direct email</p>
                      <a
                        href={`mailto:${CREATOR_PROFILE.email}`}
                        className="font-medium text-zinc-950 hover:text-[#1E40AF] transition-colors"
                      >
                        {CREATOR_PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-4">
                    <p className="text-xs text-zinc-500">Location &amp; availability</p>
                    <p className="font-medium text-zinc-950">{CREATOR_PROFILE.location}</p>
                    <p className="mt-0.5 text-xs text-zinc-600">{CREATOR_PROFILE.availability}</p>
                  </div>

                  <div className="py-4 space-y-2">
                    <p className="text-xs text-zinc-500">Social &amp; Newsletter</p>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { label: 'LinkedIn', handle: 'linkedin.com/in/elenavance' },
                        { label: 'YouTube', handle: 'youtube.com/@elenavance' },
                        { label: 'Substack', handle: 'elenavance.substack.com' },
                      ].map((channel) => (
                        <button
                          key={channel.label}
                          type="button"
                          onClick={() => handleCopyHandle(channel.label, channel.handle)}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-zinc-200 bg-[#FAFAFA] px-3 text-xs font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                        >
                          <span>
                            {copiedChannel === channel.label
                              ? `${channel.label} URL Copied`
                              : channel.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submittedData ? (
                  <div
                    role="status"
                    className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-7 sm:p-9 space-y-5"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1E40AF]/10 text-[#1E40AF]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-semibold text-zinc-950">
                        Inquiry received, {submittedData.name}.
                      </h3>
                      <p className="text-sm leading-relaxed text-zinc-600">
                        Thanks for reaching out about{' '}
                        <span className="font-medium text-zinc-900">{submittedData.focus}</span>. A
                        confirmation copy has been logged for{' '}
                        <span className="font-medium text-zinc-900">{submittedData.email}</span>,
                        and Elena will follow up within one business day.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex h-10 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition-colors duration-150 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8 space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-zinc-900"
                        >
                          Your name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Jordan Taylor"
                          className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-zinc-900"
                        >
                          Work email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="jordan@brand.com"
                          className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-focus"
                        className="block text-sm font-medium text-zinc-900"
                      >
                        Primary focus
                      </label>
                      <select
                        id="contact-focus"
                        name="focus"
                        value={focus}
                        onChange={(event) => setFocus(event.target.value)}
                        className="h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                      >
                        {FOCUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-zinc-900"
                      >
                        Project brief
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Share a bit about your product, goals for the next 90 days, and target launch window."
                        className="w-full rounded-lg border border-zinc-300 bg-white p-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-zinc-500">
                        Typical retainer engagements start at 90 days.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex h-11 items-center justify-center rounded-lg bg-[#1E40AF] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                      >
                        Send Project Inquiry
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-[#FAFAFA] py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="text-sm text-zinc-500">
            <span className="font-display font-semibold text-zinc-950">{CREATOR_PROFILE.name}</span>
            <span aria-hidden="true"> · </span>
            <span>Digital Marketing &amp; Brand Content</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-500">
            <a href="#about" className="hover:text-zinc-900 transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-zinc-900 transition-colors">
              Services
            </a>
            <a href="#work" className="hover:text-zinc-900 transition-colors">
              Work
            </a>
            <a href="#contact" className="hover:text-zinc-900 transition-colors">
              Contact
            </a>
            <span>&copy; 2026 {CREATOR_PROFILE.name}</span>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onInquire={handleInquireFromModal}
      />
    </div>
  );
}
