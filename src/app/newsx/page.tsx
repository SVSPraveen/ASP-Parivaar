import type { Metadata } from "next";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/config";
import {
  NEWSX_ABOUT,
  NEWSX_APPROACH,
  NEWSX_ASSOCIATION,
  NEWSX_CONTACT,
  NEWSX_COVERAGE,
  NEWSX_FOOTER,
  NEWSX_HEADER,
  NEWSX_MISSION,
  NEWSX_NETWORK,
  NEWSX_PLATFORMS,
  NEWSX_VISION,
} from "@/data/newsx";

export const metadata: Metadata = {
  title: "ASP NewsX — सत्य • तथ्य • समाज के लिए",
  description:
    "ASP NewsX is a Digital Media Initiative of Ajeevan Samarpan Parivaar dedicated to truth, facts, social awareness, ground reports, and constructive public engagement.",
  openGraph: {
    title: "ASP NewsX — A Digital Media Initiative of Ajeevan Samarpan Parivaar",
    description:
      "सत्य • तथ्य • समाज के लिए — Responsible digital media creating awareness and bringing important social issues into public discussion.",
    url: "/newsx",
    images: [
      {
        url: "/images/asp-newsx.jpeg",
        alt: "ASP NewsX Logo",
      },
    ],
  },
};

export default function NewsxPage() {
  return (
    <div className="bg-stone-50 text-stone-900 overflow-x-hidden">
      {/* Editorial Masthead / Hero */}
      <header className="bg-stone-950 text-white border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-10">
            <div className="flex-shrink-0">
              <div className="bg-white p-2.5 rounded-2xl shadow-2xl border-2 border-red-600/80 w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center overflow-hidden">
                <img
                  src={NEWSX_HEADER.logoSrc}
                  alt={NEWSX_HEADER.logoAlt}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>

            <div className="text-center md:text-left space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-600/20 border border-red-500/40 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-red-300">
                <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden="true" />
                <span>Digital Newsroom &amp; Social Media Initiative</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                {NEWSX_HEADER.brand}
              </h1>

              <p
                className="text-2xl sm:text-3xl font-bold text-amber-400 tracking-wide"
                style={{
                  fontFamily: "var(--font-devanagari), var(--font-sans)",
                }}
              >
                {NEWSX_HEADER.tagline}
              </p>

              <p className="text-base sm:text-lg text-stone-300 font-medium">
                {NEWSX_HEADER.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-3 text-xs sm:text-sm">
                <a
                  href="#about-newsx"
                  className="rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 transition-colors"
                >
                  Read Editorial Charter
                </a>
                <a
                  href="#join-network"
                  className="rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-100 font-semibold px-4 py-2 transition-colors"
                >
                  Join Our Network
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 1. About ASP NewsX & 2. Our Vision */}
      <section id="about-newsx" className="py-14 sm:py-18 bg-white border-b border-stone-200 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 1. About ASP NewsX */}
          <article className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
              <span className="text-red-700 tabular-nums mr-1.5">
                {NEWSX_ABOUT.sectionNumber}.
              </span>
              {NEWSX_ABOUT.title}
            </h2>

            <div className="space-y-4 text-stone-700 text-base leading-relaxed">
              {NEWSX_ABOUT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-2xl bg-stone-950 text-white p-6 border-l-4 border-red-600 shadow-md">
              <p className="text-sm uppercase tracking-wider text-stone-400 font-semibold mb-1">
                {NEWSX_ABOUT.principleLabel}
              </p>
              <p
                className="text-2xl sm:text-3xl font-bold text-amber-400"
                style={{
                  fontFamily: "var(--font-devanagari), var(--font-sans)",
                }}
              >
                {NEWSX_ABOUT.principleText}
              </p>
            </div>
          </article>

          {/* 2. Our Vision */}
          <aside className="lg:col-span-5 rounded-2xl bg-stone-100 border border-stone-200 p-7 sm:p-8 space-y-5">
            <h2 className="text-2xl font-bold text-stone-900">
              <span className="text-red-700 tabular-nums mr-1.5">
                {NEWSX_VISION.sectionNumber}.
              </span>
              {NEWSX_VISION.title}
            </h2>

            <div className="space-y-4 text-stone-700 text-base leading-relaxed">
              {NEWSX_VISION.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-stone-300/80 flex items-center gap-3 text-sm font-semibold text-red-700">
              <i className="fas fa-eye" aria-hidden="true" />
              <span>Informed Discussions &amp; Positive Social Participation</span>
            </div>
          </aside>
        </div>
      </section>

      {/* 3. Our Mission */}
      <section className="py-14 sm:py-18 bg-stone-100 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-8">
            <span className="text-red-700 tabular-nums mr-1.5">
              {NEWSX_MISSION.sectionNumber}.
            </span>
            {NEWSX_MISSION.title}
          </h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {NEWSX_MISSION.bullets.map((bullet, idx) => (
              <li
                key={bullet}
                className="rounded-2xl bg-white border border-stone-200 p-6 shadow-sm flex items-start gap-4"
              >
                <span className="w-8 h-8 rounded-full bg-red-50 text-red-700 border border-red-200 font-extrabold text-sm flex items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <p className="text-stone-700 text-sm sm:text-base font-medium leading-relaxed">
                  {bullet}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. What We Cover */}
      <section className="py-14 sm:py-18 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 mb-8">
            <span className="text-red-700 tabular-nums mr-1.5">
              {NEWSX_COVERAGE.sectionNumber}.
            </span>
            {NEWSX_COVERAGE.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {NEWSX_COVERAGE.categories.map((category) => (
              <div
                key={category.title}
                className="rounded-2xl bg-stone-50 border border-stone-200 p-6 hover:border-red-300 hover:bg-white hover:shadow-md transition"
              >
                <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center mb-4">
                  <i className={`fas ${category.icon} text-lg`} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2">
                  {category.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {category.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Digital Platforms */}
      <section className="py-14 sm:py-18 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <span className="text-red-400 tabular-nums mr-1.5">
                {NEWSX_PLATFORMS.sectionNumber}.
              </span>
              {NEWSX_PLATFORMS.title}
            </h2>
            <p className="text-stone-300 text-base sm:text-lg">
              {NEWSX_PLATFORMS.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWSX_PLATFORMS.platforms.map((platform) => (
              <div
                key={platform.name}
                className="rounded-2xl bg-stone-950 border border-stone-800 p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center ${platform.accentClass}`}
                  >
                    <i
                      className={`fab ${platform.icon} text-2xl`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    {platform.name}
                  </h3>
                  <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
                    {platform.description}
                  </p>
                </div>

                {platform.parentChannelUrl && platform.parentChannelLabel ? (
                  <a
                    href={platform.parentChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400 hover:text-amber-300 transition"
                  >
                    <span>{platform.parentChannelLabel}</span>
                    <i className="fas fa-external-link-alt text-xs" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-stone-400 font-medium">
                    Dedicated ASP NewsX handle launching soon
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-stone-800/80 border border-stone-700 p-6 space-y-3">
            <p className="text-white font-semibold">
              {NEWSX_PLATFORMS.closingLine}
            </p>
            <p className="text-sm text-amber-200 leading-relaxed">
              <i className="fas fa-info-circle mr-2" aria-hidden="true" />
              {NEWSX_PLATFORMS.launchNotice}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs sm:text-sm">
              <a
                href={NEWSX_CONTACT.emailHref}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 transition"
              >
                <i className="fas fa-envelope" aria-hidden="true" />
                <span>{NEWSX_CONTACT.email}</span>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-stone-900 hover:bg-stone-700 border border-stone-600 text-stone-100 font-medium px-4 py-2 transition"
              >
                <i className="fab fa-instagram text-pink-400" aria-hidden="true" />
                <span>ASP Parivaar Instagram</span>
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-stone-900 hover:bg-stone-700 border border-stone-600 text-stone-100 font-medium px-4 py-2 transition"
              >
                <i className="fab fa-youtube text-red-400" aria-hidden="true" />
                <span>ASP Parivaar YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Approach & 7. Our Association */}
      <section className="py-14 sm:py-18 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 6. Our Approach */}
          <div className="lg:col-span-7 rounded-2xl bg-stone-50 border border-stone-200 p-7 sm:p-8 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
              <span className="text-red-700 tabular-nums mr-1.5">
                {NEWSX_APPROACH.sectionNumber}.
              </span>
              {NEWSX_APPROACH.title}
            </h2>

            <p className="text-stone-700 text-base leading-relaxed">
              {NEWSX_APPROACH.intro}
            </p>
            <p className="text-sm font-bold uppercase tracking-wider text-stone-800">
              {NEWSX_APPROACH.principlesIntro}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {NEWSX_APPROACH.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-2.5 rounded-xl bg-white border border-stone-200 p-4 text-sm sm:text-base text-stone-700 font-medium"
                >
                  <i
                    className="fas fa-shield-halved text-emerald-600 mt-1 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>

            <p className="text-stone-900 font-bold border-l-4 border-red-600 pl-4">
              {NEWSX_APPROACH.closingLine}
            </p>
          </div>

          {/* 7. Our Association */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-emerald-950 to-stone-900 text-white p-7 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                <span className="text-emerald-400 tabular-nums mr-1.5">
                  {NEWSX_ASSOCIATION.sectionNumber}.
                </span>
                {NEWSX_ASSOCIATION.title}
              </h2>

              <div className="space-y-4 text-stone-200 text-sm sm:text-base leading-relaxed">
                {NEWSX_ASSOCIATION.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-stone-900 hover:bg-emerald-50 font-bold px-5 py-3 text-sm sm:text-base transition"
              >
                <span>{NEWSX_ASSOCIATION.linkLabel}</span>
                <i className="fas fa-arrow-right text-sm" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Join Our Network & 9. Contact Us */}
      <section
        id="join-network"
        className="py-14 sm:py-18 bg-stone-100 border-b border-stone-200 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 8. Join Our Network */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-stone-200 p-7 sm:p-9 shadow-sm space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900">
              <span className="text-red-700 tabular-nums mr-1.5">
                {NEWSX_NETWORK.sectionNumber}.
              </span>
              {NEWSX_NETWORK.title}
            </h2>

            <div className="space-y-4 text-stone-700 text-base leading-relaxed">
              {NEWSX_NETWORK.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <p className="text-xl sm:text-2xl font-extrabold text-red-700">
              {NEWSX_NETWORK.highlightLine}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 text-sm sm:text-base transition shadow"
              >
                <i className="fas fa-user-plus" aria-hidden="true" />
                <span>Join as a Contributor</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold px-6 py-3 text-sm sm:text-base transition"
              >
                <i className="fas fa-paper-plane" aria-hidden="true" />
                <span>Pitch a Story</span>
              </Link>
            </div>
          </div>

          {/* 9. Contact Us */}
          <div
            id="contact-newsx"
            className="lg:col-span-5 rounded-2xl bg-stone-950 text-white p-7 sm:p-9 shadow-lg space-y-5 scroll-mt-24"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <span className="text-red-400 tabular-nums mr-1.5">
                {NEWSX_CONTACT.sectionNumber}.
              </span>
              {NEWSX_CONTACT.title}
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {NEWSX_CONTACT.intro}
            </p>

            <div className="rounded-xl bg-stone-900 border border-stone-800 p-5 space-y-3">
              <div>
                <p className="text-lg font-extrabold text-white">
                  {NEWSX_CONTACT.name}
                </p>
                <p className="text-xs sm:text-sm text-stone-400">
                  {NEWSX_CONTACT.subtitle}
                </p>
              </div>

              <div className="space-y-2 text-sm sm:text-base pt-1">
                <p className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-stone-400 font-medium">Email:</span>
                  <a
                    href={NEWSX_CONTACT.emailHref}
                    className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4 break-all"
                  >
                    {NEWSX_CONTACT.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-stone-400 font-medium">Website:</span>
                  <a
                    href={NEWSX_CONTACT.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
                  >
                    {NEWSX_CONTACT.websiteDisplay}
                  </a>
                </p>
              </div>
            </div>

            <p className="text-sm text-stone-300 font-medium">
              {NEWSX_CONTACT.socialPrompt}
            </p>
          </div>
        </div>
      </section>

      {/* Dedicated ASP NewsX Imprint & Disclaimer Block */}
      <section
        aria-label="ASP NewsX Footer and Disclaimer"
        className="bg-stone-100 text-stone-700 py-10 border-t border-stone-200"
      >
        <div className="max-w-7xl mx-auto px-4 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-stone-900">
                {NEWSX_FOOTER.brand}
              </h2>
              <p
                className="text-base font-bold text-red-700"
                style={{
                  fontFamily: "var(--font-devanagari), var(--font-sans)",
                }}
              >
                {NEWSX_FOOTER.tagline}
              </p>
              <p className="text-xs sm:text-sm text-stone-600">
                {NEWSX_FOOTER.subtitle}
              </p>
            </div>
            <p className="text-xs sm:text-sm font-medium text-stone-600">
              {NEWSX_FOOTER.copyright}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-5xl">
            {NEWSX_FOOTER.disclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
