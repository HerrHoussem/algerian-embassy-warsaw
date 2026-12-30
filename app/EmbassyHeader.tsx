'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useState} from 'react';
import {Menu, X, Globe2} from 'lucide-react';

type Locale = 'en' | 'fr' | 'ar';
const names = {
  en: ['People\'s Democratic Republic of Algeria', 'Embassy of Algeria in Warsaw'],
  fr: ['République Algérienne Démocratique et Populaire', 'Ambassade d’Algérie à Varsovie'],
  ar: ['الجمهورية الجزائرية الديمقراطية الشعبية', 'سفارة الجزائر بوارسو'],
};
const menuLabels = {
  en: ['Embassy', 'Bilateral relations', 'Consular services', 'For foreigners', 'Discover Algeria', 'News & updates'],
  fr: ['Ambassade', 'Relations bilatérales', 'Services consulaires', 'Pour les étrangers', 'Découvrir l’Algérie', 'Actualités'],
  ar: ['السفارة', 'العلاقات الثنائية', 'الخدمات القنصلية', 'خدمات الأجانب', 'اكتشف الجزائر', 'الأخبار والإعلانات'],
};
const sections = ['ambassador', 'algeria-poland', 'biometric-documents', 'visa', 'overview', 'news'];
export default function EmbassyHeader({locale, page}: {locale: string; page?: string}) {
  const lang: Locale = locale === 'fr' || locale === 'ar' ? locale : 'en';
  const [open, setOpen] = useState(false);
  const href = (id: string) => `/${lang}/${id}`;
  const switchTo = (l: string) => `/${l}${page ? `/${page}` : ''}`;
  return <header className="sticky top-0 z-20 border-b border-gray-200 bg-white shadow-sm">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 lg:px-8">
      <Link href={`/${lang}`} className="flex min-w-0 items-center gap-4" aria-label={names[lang][1]}>
        <Image src="/embassy-emblem.png" alt="Embassy of Algeria in Warsaw emblem" width={76} height={76} className="h-16 w-16 shrink-0 rounded-full object-contain sm:h-[76px] sm:w-[76px]" priority />
        <span className="min-w-0"><span className="block text-xs font-semibold tracking-wide text-[#64756c] sm:text-sm">{names[lang][0]}</span><span className="mt-1 block text-base font-bold leading-tight text-[#07543c] sm:text-xl">{names[lang][1]}</span></span>
      </Link>
      <div className="flex items-center gap-2"><Globe2 size={18} className="text-[#07543c]"/><label htmlFor="embassy-language" className="sr-only">Language</label><select id="embassy-language" value={lang} onChange={e => {window.location.href = switchTo(e.target.value)}} className="rounded-lg border border-gray-200 bg-white p-2 text-sm text-[#07543c]" aria-label="Select language"><option value="en">English</option><option value="fr">Français</option><option value="ar">العربية</option></select><button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg border border-gray-200 p-2 text-[#07543c] lg:hidden">{open ? <X size={22}/> : <Menu size={22}/>}</button></div>
    </div>
    <nav aria-label="Main navigation" className={`${open ? 'block' : 'hidden'} border-t border-gray-100 lg:block`}><div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-3 lg:flex-row lg:justify-center lg:gap-7 lg:px-8">{sections.map((id, i) => <Link key={id} href={href(id)} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#07543c] hover:bg-[#e8f4ed] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#07543c]">{menuLabels[lang][i]}</Link>)}</div></nav>
  </header>;
}
