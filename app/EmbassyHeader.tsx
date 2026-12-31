'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, Globe2, ChevronDown } from 'lucide-react';
import { nav, translations, type Locale } from '../lib/content';

const names = {
  en: ["People's Democratic Republic of Algeria", 'Embassy of Algeria in Warsaw'],
  fr: ['République Algérienne Démocratique et Populaire', "Ambassade d’Algérie à Varsovie"],
  ar: ['الجمهورية الجزائرية الديمقراطية الشعبية', 'سفارة الجزائر بوارسو'],
};

export default function EmbassyHeader({ locale, page }: { locale: string; page?: string }) {
  const lang: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  const [open, setOpen] = useState(false);
  const t = translations[lang];
  const groups = nav.map((group) => ({ ...group, label: t[group.id as keyof typeof t] }));

  return (
    <header className="sticky top-0 z-30 border-b border-[#e7e9e4] bg-white/95 shadow-[0_3px_15px_rgba(20,40,30,.04)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 lg:px-8">
        <Link href={`/${lang}`} className="flex min-w-0 items-center gap-3" aria-label={names[lang][1]}>
          <span className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full bg-[#f7f8f5] ring-1 ring-[#e8ebe5] sm:h-[62px] sm:w-[62px]">
            <Image src="/embassy-emblem.png" alt="Algerian emblem" width={58} height={58} priority className="h-[50px] w-[50px] object-contain sm:h-[58px] sm:w-[58px]" />
          </span>
          <span className="min-w-0 leading-snug">
            <span className="block text-[10px] font-medium text-gray-500 sm:text-xs">{names[lang][0]}</span>
            <strong className="mt-0.5 block text-sm font-bold tracking-[-.02em] text-forest sm:text-lg">{names[lang][1]}</strong>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-sm text-forest shadow-sm">
            <Globe2 size={16} aria-hidden="true" />
            <select aria-label={t.language} value={lang} onChange={(e) => { window.location.href = `/${e.target.value}${page ? `/${page}` : ''}`; }} className="max-w-[100px] cursor-pointer bg-transparent text-xs font-semibold outline-none sm:text-sm">
              <option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option>
            </select>
            <ChevronDown size={13} className="hidden text-gray-400 sm:block" aria-hidden="true" />
          </label>
          <button type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-xl border border-gray-200 p-2.5 text-forest transition hover:bg-[#f4f7f3] lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <nav aria-label="Main navigation" className={`${open ? 'block' : 'hidden'} border-t border-gray-100 lg:block`}>
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-2 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          {groups.map((group) => <Link key={group.id} onClick={() => setOpen(false)} href={`/${lang}/${group.items[0][0]}`} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#29443a] transition hover:bg-[#f1f5f0] hover:text-[#17664a]">{group.label}</Link>)}
        </div>
      </nav>
    </header>
  );
}
