'use client';

import { useState } from 'react';
import type { Locale } from '../lib/content';
import { news, type NewsItem } from '../lib/news';

const copy = {
  en: { heading: 'News and releases', more: 'Read more', show: 'Show news' },
  fr: { heading: 'Actualités et communiqués', more: 'Lire la suite', show: 'Afficher l’actualité' },
  ar: { heading: 'الأخبار والبيانات', more: 'اقرأ المزيد', show: 'عرض الخبر' },
};

function Media({ item, locale }: { item: NewsItem; locale: Locale }) {
  const frame = 'aspect-video w-full rounded-xl';
  if (item.youtubeId) {
    return <iframe className={frame} src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`} title={item.title[locale]} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  }
  if (item.video) return <video className={frame} src={item.video} poster={item.image} controls preload="metadata" />;
  if (item.image) return <img className={`${frame} object-cover`} src={item.image} alt={item.title[locale]} loading="lazy" />;
  return null;
}

function Article({ item, locale, large }: { item: NewsItem; locale: Locale; large?: boolean }) {
  return (
    <article className={`card p-5 ${large ? 'grid gap-6 md:grid-cols-2' : 'space-y-3'}`}>
      <Media item={item} locale={locale} />
      <div>
        <h3 className={large ? 'text-2xl font-bold' : 'text-lg font-bold'}>{item.title[locale]}</h3>
        <time dateTime={item.date} className="mt-1 block text-sm text-gray-500">{item.date}</time>
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-forest">{copy[locale].more}</summary>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-gray-700">{item.body[locale]}</p>
        </details>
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
      <h2 className="mb-6 text-2xl font-bold text-forest">{copy[locale].heading}</h2>
      <Article key={featured.id} item={featured} locale={locale} large />
      <div className="my-4 flex justify-center gap-2">
        {news.map((item, i) => (
          <button key={item.id} type="button" onClick={() => setActive(i)} aria-label={`${copy[locale].show}: ${item.title[locale]}`} aria-current={i === active} className={`h-4 w-4 rounded ${i === active ? 'bg-forest' : 'bg-gray-300'}`} />
        ))}
      </div>
      <div className="grid items-start gap-5 md:grid-cols-3">
        {news.filter((_, i) => i !== active).map((item) => <Article key={item.id} item={item} locale={locale} />)}
      </div>
    </section>
  );
}
