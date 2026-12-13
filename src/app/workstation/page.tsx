import type { Metadata } from "next";
import Link from "next/link";
import {
  ABOUT_CONTENT,
  AUDIENCE_CONTENT,
  FACILITIES,
  FACILITIES_HEADER,
  FINAL_CTA_CONTENT,
  HERO_CONTENT,
  LOCATION_CONTACT_CONTENT,
  MEMBERSHIP_CONTENT,
  MISSION_CONTENT,
  PARENT_ORG_CONTENT,
  SHIFTS_CONTENT,
  VISION_CONTENT,
  WHY_CHOOSE_CONTENT,
  WORKSTATION_BRAND,
  WORKSTATION_FOOTER_LINKS,
} from "@/data/workstation";
import {
  WorkstationFaqAccordion,
  WorkstationPolicyLinks,
} from "@/components/WorkstationClient";

export const metadata: Metadata = {
  title: "ASP Workstation — Professional Workspace in Aliganj, Lucknow",
  description:
    "ASP Workstation offers affordable dedicated workstations, Day & Night 10-hour shifts, high-speed Wi-Fi, AC workspace, and flexible memberships in Aliganj, Sitapur Road, Lucknow. An initiative of Ajeevan Samarpan Parivaar.",
  openGraph: {
    title: "ASP Workstation — Your Space. Your Ambition. Your Growth.",
    description:
      "Modern, comfortable, and affordable dedicated workstations in Aliganj, Lucknow. Monthly plans starting at ₹2,499 + GST.",
    url: "/workstation",
  },
};

export default function WorkstationPage() {
  return (
    <div id="top" className="bg-slate-50 text-slate-800 overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative bg-slate-900 text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="relative max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-md bg-emerald-500/15 border border-emerald-400/30 px-3 py-1.5 text-xs font-semibold text-emerald-300">
              <i className="fas fa-map-marker-alt" aria-hidden="true" />
              <span>{HERO_CONTENT.eyebrow}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {HERO_CONTENT.title}
              </h1>
              <p className="text-lg sm:text-2xl font-semibold text-amber-300">
                {HERO_CONTENT.tagline}
              </p>
            </div>

            <p className="text-lg sm:text-xl font-medium text-emerald-100 leading-snug">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              {HERO_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="text-base sm:text-lg font-bold text-white tracking-wide border-l-4 border-amber-400 pl-4">
              {HERO_CONTENT.closingLine}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 shadow-lg shadow-emerald-950/50 transition"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <i className="fas fa-arrow-right text-sm" aria-hidden="true" />
              </a>
              <a
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold px-6 py-3.5 transition"
              >
                <i className="fas fa-phone-alt text-sm" aria-hidden="true" />
                <span>{HERO_CONTENT.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900/85 border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                    Quick Overview
                  </p>
                  <h2 className="text-xl font-bold text-white mt-0.5">
                    Workspace Snapshot
                  </h2>
                </div>
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <i className="fas fa-laptop-house text-lg" aria-hidden="true" />
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4">
                  <p className="text-xs text-slate-400">Starting Plan</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    ₹2,499
                  </p>
                  <p className="text-xs text-emerald-400 font-medium">
                    + GST / Month
                  </p>
                </div>
                <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4">
                  <p className="text-xs text-slate-400">Working Shifts</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    Day &amp; Night
                  </p>
                  <p className="text-xs text-amber-300 font-medium">
                    10-Hour Facility Each
                  </p>
                </div>
                <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4">
                  <p className="text-xs text-slate-400">Security Deposit</p>
                  <p className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                    ₹1,000
                  </p>
                  <p className="text-xs text-slate-300">Refundable</p>
                </div>
                <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4">
                  <p className="text-xs text-slate-400">Refreshments</p>
                  <p className="text-base sm:text-lg font-bold text-white mt-1">
                    Tea &amp; Coffee
                  </p>
                  <p className="text-xs text-slate-300">Complimentary</p>
                </div>
              </div>

              <div className="rounded-xl bg-emerald-950/60 border border-emerald-800/60 p-4 text-sm text-emerald-100 space-y-1.5">
                <p className="font-semibold text-white flex items-center gap-2">
                  <i
                    className="fas fa-location-dot text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Aliganj, Sector-A, Lucknow</span>
                </p>
                <p className="text-xs text-emerald-200/90">
                  Near Prominent Mall, Mohibullapur Station, Sitapur Road
                </p>
                <p className="text-xs text-amber-300 pt-1">
                  Call / WhatsApp:{" "}
                  <a
                    href={WORKSTATION_BRAND.phoneHref}
                    className="font-bold underline underline-offset-2 hover:text-white"
                  >
                    {WORKSTATION_BRAND.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-navigation bar */}
      <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2 sm:gap-5 text-xs sm:text-sm font-semibold text-slate-600 whitespace-nowrap">
            {WORKSTATION_FOOTER_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-2.5 py-1 rounded-md hover:bg-emerald-50 hover:text-emerald-700 transition"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href={WORKSTATION_BRAND.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 whitespace-nowrap transition"
          >
            <i className="fab fa-whatsapp text-sm" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </div>

      {/* 2. ABOUT US */}
      <section id="about" className="py-16 sm:py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {ABOUT_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {ABOUT_CONTENT.heading}
            </h2>
            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-900 text-white p-7 sm:p-8 shadow-xl border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mb-5">
                <i className="fas fa-lightbulb text-xl" aria-hidden="true" />
              </div>
              <p className="text-sm uppercase tracking-wider text-emerald-400 font-semibold mb-2">
                {ABOUT_CONTENT.philosophyLabel}
              </p>
              <blockquote className="text-xl sm:text-2xl font-bold leading-snug text-white">
                &ldquo;{ABOUT_CONTENT.philosophyQuote}&rdquo;
              </blockquote>
              <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>An initiative of {WORKSTATION_BRAND.parentOrg}</span>
                <Link
                  href="/"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  Learn about parent org &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR VISION & 4. OUR MISSION */}
      <section className="py-16 sm:py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 3. Our Vision */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white p-7 sm:p-9 shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/15 border border-amber-400/30 px-3 py-1 rounded-full">
                {VISION_CONTENT.sectionLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {VISION_CONTENT.heading}
              </h2>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {VISION_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="mt-8 pt-5 border-t border-slate-700/80 flex items-center gap-3 text-emerald-300 text-sm font-semibold">
              <i className="fas fa-compass text-lg" aria-hidden="true" />
              <span>Empowering independence &amp; entrepreneurship</span>
            </div>
          </div>

          {/* 4. Our Mission */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-7 sm:p-9 shadow-sm border border-slate-200">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {MISSION_CONTENT.sectionLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-5">
              {MISSION_CONTENT.intro}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {MISSION_CONTENT.bullets.map((bullet, index) => (
                <li
                  key={bullet}
                  className={`flex items-start gap-3 rounded-xl bg-slate-50 border border-slate-200/80 p-4 ${
                    index === MISSION_CONTENT.bullets.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="fas fa-check" aria-hidden="true" />
                  </span>
                  <span className="text-slate-700 text-sm sm:text-base font-medium leading-snug">
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. OUR FACILITIES */}
      <section id="facilities" className="py-16 sm:py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {FACILITIES_HEADER.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {FACILITIES_HEADER.heading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {FACILITIES_HEADER.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACILITIES.map((facility) => (
              <div
                key={facility.title}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6 hover:border-emerald-300 hover:bg-white hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                  <i className={`fas ${facility.icon} text-xl`} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {facility.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORKING SHIFTS */}
      <section
        id="shifts"
        className="py-16 sm:py-20 bg-slate-900 text-white scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/15 border border-amber-400/30 px-3 py-1 rounded-full">
              {SHIFTS_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold">
              {SHIFTS_CONTENT.heading}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg">
              {SHIFTS_CONTENT.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {SHIFTS_CONTENT.shifts.map((shift) => {
              const isDay = shift.id === "day-shift";
              return (
                <div
                  key={shift.id}
                  className={`rounded-2xl p-7 sm:p-8 border ${
                    isDay
                      ? "bg-slate-800/80 border-amber-500/40"
                      : "bg-slate-950/90 border-emerald-500/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <span
                        className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 ${
                          isDay
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {shift.badge}
                      </span>
                      <h3 className="text-2xl font-extrabold text-white">
                        {shift.name}
                      </h3>
                      <p
                        className={`text-sm font-bold mt-1 ${
                          isDay ? "text-amber-400" : "text-emerald-400"
                        }`}
                      >
                        {shift.duration}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        isDay
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-emerald-500/20 text-emerald-300"
                      }`}
                    >
                      <i className={`fas ${shift.icon} text-xl`} aria-hidden="true" />
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {shift.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mt-10 text-center space-y-3">
            <p className="text-slate-300 text-sm sm:text-base">
              {SHIFTS_CONTENT.availabilityText}
            </p>
            <p className="text-xl font-bold text-emerald-400">
              {SHIFTS_CONTENT.highlightLine}
            </p>
            <p className="inline-flex items-center gap-2 rounded-lg bg-slate-800 border border-slate-700 px-4 py-2 text-xs sm:text-sm text-amber-200">
              <i className="fas fa-info-circle" aria-hidden="true" />
              <span>{SHIFTS_CONTENT.note}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 7. MEMBERSHIP PLANS & PRICING */}
      <section id="plans" className="py-16 sm:py-20 bg-slate-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {MEMBERSHIP_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {MEMBERSHIP_CONTENT.heading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {MEMBERSHIP_CONTENT.intro}
            </p>
          </div>

          {/* 5 Plans Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-10">
            {MEMBERSHIP_CONTENT.plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative rounded-2xl p-6 flex flex-col justify-between transition-colors bg-white text-slate-900 ${
                  plan.featured
                    ? "border-2 border-emerald-600 shadow-md"
                    : "border border-slate-200 shadow-sm hover:border-slate-300"
                }`}
              >
                <div>
                  {plan.badge && (
                    <span
                      className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-md mb-3 ${
                        plan.featured
                          ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                          : "bg-amber-50 text-amber-800 border border-amber-200"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  )}
                  <h3
                    className={`text-sm font-bold ${
                      plan.featured ? "text-emerald-800" : "text-slate-700"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p className="text-xs mt-1 text-slate-500">
                    {plan.periodLabel}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-3xl font-bold tracking-tight tabular-nums text-slate-900">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {plan.gstNote}
                    </span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className={`mt-6 w-full inline-flex items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    plan.featured
                      ? "bg-emerald-700 hover:bg-emerald-800 text-white"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  Enquire Plan
                </a>
              </div>
            ))}
          </div>

          {/* Deposit + Includes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 rounded-2xl bg-amber-50 border border-amber-200 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-amber-800 font-bold text-sm uppercase tracking-wider">
                  <i className="fas fa-shield-alt" aria-hidden="true" />
                  <span>Registration Deposit</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {MEMBERSHIP_CONTENT.securityDepositTitle}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {MEMBERSHIP_CONTENT.securityDepositText}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-amber-200/80 text-xs sm:text-sm text-amber-900 font-medium">
                {MEMBERSHIP_CONTENT.footerNote}
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm">
              <h3 className="text-lg font-extrabold text-slate-900 tracking-wide uppercase mb-4">
                {MEMBERSHIP_CONTENT.includesTitle}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MEMBERSHIP_CONTENT.includes.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700"
                  >
                    <i
                      className="fas fa-check-circle text-emerald-600 mt-1 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHO CAN JOIN US? */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {AUDIENCE_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {AUDIENCE_CONTENT.heading}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              {AUDIENCE_CONTENT.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AUDIENCE_CONTENT.groups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6 hover:border-emerald-300 hover:bg-white transition"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center mb-4">
                  <i className={`fas ${group.icon} text-lg`} aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                  {group.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. WHY CHOOSE ASP WORKSTATION? */}
      <section className="py-16 sm:py-20 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {WHY_CHOOSE_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {WHY_CHOOSE_CONTENT.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_CONTENT.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center mb-3.5">
                  <i className={`fas ${benefit.icon}`} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. OUR PARENT ORGANISATION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white p-8 sm:p-12 shadow-xl border border-emerald-800/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 rounded-full">
                  {PARENT_ORG_CONTENT.sectionLabel}
                </span>
                <div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold">
                    {PARENT_ORG_CONTENT.name}
                  </h2>
                  <p className="text-lg sm:text-xl font-semibold text-amber-300 mt-1">
                    {PARENT_ORG_CONTENT.motto}
                  </p>
                </div>

                <p className="text-emerald-100 font-medium">
                  {PARENT_ORG_CONTENT.intro}
                </p>

                <div className="space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {PARENT_ORG_CONTENT.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <p className="text-base sm:text-lg font-bold text-white border-l-4 border-emerald-400 pl-4">
                  {PARENT_ORG_CONTENT.closingLine}
                </p>

                <div className="pt-2">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 hover:bg-emerald-50 font-bold px-6 py-3 text-sm sm:text-base transition shadow"
                  >
                    <span>{PARENT_ORG_CONTENT.linkLabel}</span>
                    <i className="fas fa-arrow-right text-sm" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-slate-900/75 border border-slate-700/80 p-6 sm:p-7">
                <p className="text-sm text-slate-200 font-medium mb-4 leading-relaxed">
                  {PARENT_ORG_CONTENT.areasIntro}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PARENT_ORG_CONTENT.areas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-800/80 border border-slate-700 px-3.5 py-2.5 text-sm font-medium text-emerald-100"
                    >
                      <i
                        className="fas fa-seedling text-emerald-400 text-xs flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. LOCATION & CONTACT */}
      <section
        id="contact"
        className="py-16 sm:py-20 bg-slate-100 border-t border-slate-200 scroll-mt-32"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              {LOCATION_CONTACT_CONTENT.sectionLabel}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              {LOCATION_CONTACT_CONTENT.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Address Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <i className="fas fa-map-marker-alt text-xl" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {LOCATION_CONTACT_CONTENT.addressLabel}
              </h3>
              <address className="not-italic text-slate-700 text-base leading-relaxed space-y-0.5">
                {WORKSTATION_BRAND.fullAddressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>

            {/* Phone / WhatsApp & Enquiry CTA Card */}
            <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-7 sm:p-8 shadow-lg flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                  <i className="fas fa-phone-volume text-xl" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
                    Call / WhatsApp
                  </p>
                  <a
                    href={WORKSTATION_BRAND.phoneHref}
                    className="text-2xl sm:text-3xl font-extrabold text-white hover:text-emerald-400 transition inline-block mt-1"
                  >
                    {WORKSTATION_BRAND.phoneDisplay}
                  </a>
                </div>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {LOCATION_CONTACT_CONTENT.ctaPrompt}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={WORKSTATION_BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 text-sm sm:text-base tracking-wide transition"
                >
                  <i className="fab fa-whatsapp text-lg" aria-hidden="true" />
                  <span>{LOCATION_CONTACT_CONTENT.ctaLabel}</span>
                </a>
                <a
                  href={WORKSTATION_BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-3.5 text-sm sm:text-base transition"
                >
                  <i className="fas fa-phone-alt text-sm" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      <section id="faqs" className="py-16 sm:py-20 bg-white scroll-mt-32">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Everything You Need to Know
            </h2>
          </div>

          <WorkstationFaqAccordion />
        </div>
      </section>

      {/* 13. FINAL CALL TO ACTION */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-emerald-800 via-emerald-900 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {FINAL_CTA_CONTENT.heading}
          </h2>
          <div className="space-y-3 text-emerald-100 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            {FINAL_CTA_CONTENT.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2 space-y-1">
            <p className="text-lg font-semibold text-amber-300">
              {FINAL_CTA_CONTENT.line1}
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white">
              {FINAL_CTA_CONTENT.brand}
            </p>
            <p className="text-lg font-bold text-emerald-300">
              {FINAL_CTA_CONTENT.line2}
            </p>
            <p className="text-sm text-slate-300 pt-1">
              {FINAL_CTA_CONTENT.attribution}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <a
              href="#plans"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold px-6 py-3.5 transition shadow-lg"
            >
              <span>Explore Membership Plans</span>
              <i className="fas fa-arrow-up text-sm" aria-hidden="true" />
            </a>
            <a
              href={WORKSTATION_BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold px-6 py-3.5 transition"
            >
              <i className="fab fa-whatsapp text-lg" aria-hidden="true" />
              <span>ENQUIRE NOW</span>
            </a>
          </div>
        </div>
      </section>

      {/* 14. ASP WORKSTATION DEDICATED ATTRIBUTION & POLICIES SECTION */}
      <section
        aria-label="ASP Workstation Footer"
        className="bg-slate-100 text-slate-700 py-12 border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900">
                {WORKSTATION_BRAND.name}
              </h2>
              <p className="text-sm font-semibold text-emerald-700">
                {WORKSTATION_BRAND.tagline}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A Professional Workspace Initiative and Service of{" "}
                <Link
                  href="/"
                  className="text-emerald-700 hover:text-emerald-800 font-medium underline underline-offset-2"
                >
                  Ajeevan Samarpan Parivaar
                </Link>
                .
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-slate-900">
                Quick Links
              </h3>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {WORKSTATION_FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-600 hover:text-emerald-700 transition-colors underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="text-xs font-semibold text-slate-900">
                Contact
              </h3>
              <p className="text-slate-600">
                {WORKSTATION_BRAND.shortLocation}
              </p>
              <p>
                <span className="text-slate-500">Phone / WhatsApp: </span>
                <a
                  href={WORKSTATION_BRAND.phoneHref}
                  className="text-slate-900 font-semibold hover:text-emerald-700 transition-colors tabular-nums"
                >
                  {WORKSTATION_BRAND.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-600">
            <p>&copy; 2026 ASP Workstation. All Rights Reserved.</p>
            <WorkstationPolicyLinks />
          </div>
        </div>
      </section>
    </div>
  );
}
