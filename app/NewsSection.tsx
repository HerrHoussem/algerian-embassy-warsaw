'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Locale } from '../lib/content';
import { news, type NewsItem } from '../lib/news';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const copy = {
  en: { heading: 'News and releases', more: 'Read more', show: 'Show news', original: 'Open original article' },
  fr: { heading: 'Actualités et communiqués', more: 'Lire la suite', show: 'Afficher l’actualité', original: 'Lire l’article original' },
  ar: { heading: 'الأخبار والبيانات', more: 'اقرأ المزيد', show: 'عرض الخبر', original: 'فتح المقال الأصلي' },
};

function Media({ item, locale }: { item: NewsItem; locale: Locale }) {
  const frame = 'aspect-video w-full rounded-xl';
  if (item.youtubeId) {
    return <iframe className={frame} src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`} title={item.title[locale]} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  }
  if (item.video) return <video className={frame} src={item.video} poster={item.image} controls preload="metadata" />;
  if (item.image) return <Image className={`${frame} object-cover`} src={item.image} alt={item.title[locale]} width={1280} height={720} loading="lazy" />;
  return null;
}

function Article({ item, locale, large }: { item: NewsItem; locale: Locale; large?: boolean }) {
  const hasMedia = Boolean(item.youtubeId || item.video || item.image);
  return (
    <article className={`card p-5 ${large && hasMedia ? 'grid gap-6 md:grid-cols-2' : 'space-y-3'}`}>
      <Media item={item} locale={locale} />
      <div>
        <h3 className={large ? 'text-2xl font-bold' : 'text-lg font-bold'}>{item.title[locale]}</h3>
        <time dateTime={item.date} className="mt-1 block text-sm text-gray-500">{item.date}</time>
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-forest">{copy[locale].more}</summary>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-700">{item.body[locale]}</p>
        </details>
        {item.source && <a className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-forest underline underline-offset-2" href={item.source} target="_blank" rel="noopener noreferrer">
          {copy[locale].original}<ArrowUpRight size={15} />
        </a>}
      </div>
    </article>
  );
}

export default function NewsSection({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const featured = news[active];
  if (!featured) return null;

  return (
    <section dir={locale === 'ar' ? 'rtl' : 'ltr'} className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold text-forest">{copy[locale].heading}</h2>
        <a href="https://embwarsaw.mfa.gov.dz/news-and-press-releases" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-forest hover:underline">
          {locale === 'fr' ? 'Toutes les actualités' : locale === 'ar' ? 'كل الأخبار' : 'All news'}<ExternalLink size={14} />
        </a>
      </div>
      <Article key={featured.id} item={featured} locale={locale} large />
      <div className="my-4 flex justify-center gap-2">
        {news.map((item, index) => <button key={item.id} type="button" onClick={() => setActive(index)} aria-label={`${copy[locale].show}: ${item.title[locale]}`} aria-pressed={index === active} className={`h-3.5 w-3.5 rounded-full transition ${index === active ? 'bg-forest ring-4 ring-[#dfece2]' : 'bg-gray-300 hover:bg-gray-400'}`} />)}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-3">
        {news.filter((_, index) => index !== active).map((item) => <Article key={item.id} item={item} locale={locale} />)}
      </div>
    </section>
  );
}

