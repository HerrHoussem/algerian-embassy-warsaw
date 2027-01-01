
'use client';

import Link from 'next/link';
import { useState } from 'react';

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Download,
  FileText,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';

import {
  nav,
  translations,
  locales,
  official,
  type Locale,
} from '../lib/content';

import EmbassyHeader from './EmbassyHeader';
import EmbassyFooter from './EmbassyFooter';
import NewsSection from './NewsSection';

import {
  AnnouncementTicker,
  MainSearch,
  ContactMap,
  SocialLinks,
  ConsularHelp,
} from './EmbassyExtras';

const quick = [
  ['biometric-documents', 'passport', FileText],
  ['consular-registration', 'registration', ShieldCheck],
  ['visa', 'visa', Download],
  ['forms', 'forms', Download],
  ['passport-tracking', 'tracking', Search],
  ['contact', 'contact', Phone],
] as const;

export default function Site({
  locale: raw,
  page,
}: {
  locale: string;
  page?: string;
}) {
  const locale: Locale = locales.includes(raw as Locale)
    ? (raw as Locale)
    : 'en';

  const t = translations[locale];
  const rtl = locale === 'ar';

  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState('');

  const selected = page || '';

  const all = nav.flatMap((group) =>
    group.items.map(([id, label]) => ({
      id,
      label,
      group: group.id,
    }))
  );

  const current = all.find((x) => x.id === selected);

  const href = (id: string) => `/${locale}/${id}`;

  const filtered = all.filter(
    (x) =>
      x.label.toLowerCase().includes(query.toLowerCase()) ||
      t[x.group as keyof typeof t]
        ?.toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <div
      dir={rtl ? 'rtl' : 'ltr'}
      className="min-h-screen"
    >
      {/* UNOFFICIAL WEBSITE NOTICE */}
      <div className="bg-[#103b30] text-white text-center text-xs font-semibold px-4 py-2 tracking-wide">
        {t.notice}
      </div>

      {/* EMBASSY HEADER */}
      <EmbassyHeader
        locale={locale}
        page={page}
      />

      {/* MOVING ANNOUNCEMENTS */}
      <AnnouncementTicker locale={locale} />

      {!page ? (
        <>
          {/* HERO SECTION */}
          <section className="hero text-white">
            <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 md:py-24 grid lg:grid-cols-[1.08fr_.92fr] gap-12 items-center">

              <div>
                <div className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-4 py-2 text-xs font-semibold mb-8">
                  🇩🇿 Algeria · Poland · Baltic States
                </div>

                <h1 className="text-4xl md:text-6xl font-bold leading-[1.08] tracking-[-.035em] max-w-2xl">
                  {t.heroTitle}
                </h1>

                <p className="text-lg text-white/80 mt-7 max-w-xl leading-relaxed">
                  {t.heroDesc}
                </p>

                <div className="flex flex-wrap gap-3 mt-9">
                  <Link
                    href={href('biometric-documents')}
                    className="bg-[#f4d99e] text-[#173c2f] rounded-xl px-6 py-4 font-bold flex items-center gap-2 shadow-lg shadow-black/10 transition hover:bg-white"
                  >
                    {t.passport}
                    <ArrowRight size={18} />
                  </Link>

                  <Link
                    href={href('contact')}
                    className="border border-white/35 bg-white/5 rounded-xl px-6 py-4 font-bold transition hover:bg-white/10"
                  >
                    {t.contact}
                  </Link>
                </div>
              </div>

              {/* CONSULAR SERVICES CARD */}
              <div className="rounded-[1.75rem] border border-white/20 bg-white/[.09] backdrop-blur-md p-7 md:p-10 shadow-[0_24px_70px_rgba(0,0,0,.2)]">

                <div className="text-gold tag mb-5">
                  CONSULAR SERVICES
                </div>

                <div className="text-6xl mb-6">
                  🇩🇿
                </div>

                <h2 className="text-3xl font-bold">
                  {t.services}
                </h2>

                <p className="text-white/70 mt-4">
                  {t.servicesDesc}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  {quick.slice(0, 4).map(([id, key, Icon]) => (
                    <Link
                      key={id}
                      href={href(id)}
                      className="bg-white/15 hover:bg-white/25 p-4 rounded-xl text-sm flex gap-2 items-center"
                    >
                      <Icon size={18} />
                      {t[key]}
                    </Link>
                  ))}
                </div>

              </div>
            </div>
          </section>

          {/* MAIN SEARCH */}
          <MainSearch locale={locale} />

          <main className="max-w-7xl mx-auto px-5 lg:px-8">

            {/* ESSENTIAL SERVICES */}
            <section className="py-20">

              <div className="tag text-forest mb-3">
                ESSENTIAL SERVICES
              </div>

              <h2 className="text-3xl md:text-4xl font-bold">
                {t.services}
              </h2>

              <p className="text-gray-500 mt-3 mb-9">
                {t.servicesDesc}
              </p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {quick.map(([id, key, Icon]) => (
                  <Link
                    href={href(id)}
                    key={id}
                    className="card p-7 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-mint text-forest grid place-items-center mb-6">
                      <Icon size={24} />
                    </div>

                    <h3 className="font-bold text-xl mb-4">
                      {t[key]}
                    </h3>

                    <span className="text-forest text-sm font-semibold flex gap-2 items-center">
                      {t.learn}
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>

            </section>

            {/* ALL WEBSITE SECTIONS */}
            <section className="py-12 border-t border-gray-200">

              <div className="flex items-center justify-between gap-4 mb-8">
                <h2 className="text-3xl font-bold">
                  {t.browse}
                </h2>

                <BookOpen className="text-forest" />
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {nav.map((g) => (
                  <div
                    key={g.id}
                    className="card p-6"
                  >
                    <h3 className="font-bold text-forest text-lg mb-4">
                      {t[g.id as keyof typeof t]}
                    </h3>

                    <ul className="space-y-3">
                      {g.items.slice(0, 5).map(([id, label]) => (
                        <li key={id}>
                          <Link
                            className="text-sm hover:underline flex justify-between"
                            href={href(id)}
                          >
                            {label}
                            <ArrowUpRight size={15} />
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={g.id === 'discover' ? `/${locale}/discover` : href(g.items[0][0])}
                      className="text-sm font-bold text-forest inline-block mt-5"
                    >
                      {t.learn} →
                    </Link>
                  </div>
                ))}
              </div>

            </section>

          </main>

          {/* NEWS AND PRESS RELEASES */}
          <NewsSection locale={locale} />

          {/* CONTACT MAP */}
          <ContactMap locale={locale} />

          {/* SOCIAL MEDIA */}
          <SocialLinks locale={locale} />
        </>
      ) : (
        /* SECONDARY PAGES */
        <main className="max-w-7xl mx-auto px-5 lg:px-8 py-14">

          <Link
            href={`/${locale}`}
            className="text-sm text-forest font-semibold"
          >
            ← {t.home}
          </Link>

          <div className="mt-8 grid lg:grid-cols-[260px_1fr] gap-10">

            {/* SIDEBAR */}
            <aside className="card p-5 self-start">

              <label
                className="text-sm font-semibold"
                htmlFor="site-search"
              >
                {t.search}
              </label>

              <div className="relative mt-3">
                <Search
                  size={17}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  id="site-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="border rounded-lg p-2 pl-10 w-full text-sm"
                  placeholder={t.search}
                />
              </div>

              <div className="mt-5 max-h-[520px] overflow-auto">
                {query ? (
                  filtered.length ? (
                    filtered.map((x) => (
                      <Link
                        className="block p-2 text-sm hover:bg-mint rounded"
                        key={x.id}
                        href={href(x.id)}
                      >
                        {x.label}
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">
                      {t.noResults}
                    </p>
                  )
                ) : (
                  nav.map((g) => (
                    <div key={g.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded(
                            expanded === g.id ? '' : g.id
                          )
                        }
                        className="w-full flex justify-between text-left p-2 font-bold text-sm text-forest"
                      >
                        {t[g.id as keyof typeof t]}

                        <span>
                          {expanded === g.id ? '−' : '+'}
                        </span>
                      </button>

                      {(expanded === g.id ||
                        g.items.some(([id]) => id === selected)) &&
                        g.items.map(([id, label]) => (
                          <Link
                            key={id}
                            className={`block rounded p-2 text-sm ${
                              id === selected
                                ? 'bg-mint font-bold'
                                : 'hover:bg-gray-50'
                            }`}
                            href={href(id)}
                          >
                            {label}
                          </Link>
                        ))}
                    </div>
                  ))
                )}
              </div>

            </aside>

            {/* PAGE CONTENT */}
            <article className="min-w-0">

              <div className="tag text-forest mb-4">
                {current
                  ? t[current.group as keyof typeof t]
                  : t.all}
              </div>

              <h1 className="text-4xl md:text-5xl font-bold">
                {selected === 'biometric-documents'
                  ? t.passport
                  : selected === 'passport-tracking'
                  ? t.tracking
                  : selected === 'contact'
                  ? t.contact
                  : current?.label || t.all}
              </h1>

              <p className="text-gray-600 text-lg mt-5 max-w-3xl">
                {t.source}
              </p>

              {/* PASSPORT INFORMATION */}
              {selected === 'biometric-documents' && (
                <div className="card p-7 mt-8">

                  <h2 className="text-xl font-bold mb-4">
                    Biometric passport: key requirements
                  </h2>

                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Consular registration card</li>
                    <li>12S birth certificate</li>
                    <li>Valid residence permit and proof of address</li>
                    <li>Employment certificate, if applicable</li>
                    <li>Two ICAO-compliant photographs</li>
                    <li>Existing passport and completed application</li>
                  </ul>

                  <p className="text-sm text-gray-500 mt-5">
                    Requirements and fees may change.
                    Confirm with the embassy.
                  </p>

                </div>
              )}

              {/* FORMS */}
              {selected === 'forms' && (
                <div className="card p-7 mt-8">

                  <h2 className="text-xl font-bold mb-4">
                    Official downloadable forms
                  </h2>

                  <p>
                    Registration, biometric passport,
                    parental authorization, power of attorney,
                    national service, and visa forms are available
                    on the embassy's official forms page.
                  </p>

                </div>
              )}

              {/* CONTACT PAGE */}
              {selected === 'contact' && (
                <ContactMap locale={locale} />
              )}

              {/* OFFICIAL SOURCE LINK */}
              <div className="card p-7 mt-8 flex items-start gap-3">

                <ShieldCheck className="text-forest shrink-0" />

                <div>
                  <h2 className="font-bold">
                    Official information
                  </h2>

                  <p className="text-gray-600 text-sm mt-2">
                    This prototype links to the official source
                    instead of duplicating unverified
                    administrative instructions.
                  </p>

                  <a
                    className="inline-flex items-center gap-2 bg-forest text-white font-semibold px-5 py-3 rounded-xl mt-5"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={official(selected)}
                  >
                    {t.visit}
                    <ArrowUpRight size={18} />
                  </a>
                </div>

              </div>

            </article>

          </div>

        </main>
      )}

      {/* NEW MODERN EMBASSY FOOTER */}
      <EmbassyFooter locale={locale} />

      {/* CONSULAR HELP ASSISTANT */}
      <ConsularHelp locale={locale} />

    </div>
  );
}
