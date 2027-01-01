'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { Bot, Check, ChevronRight, ExternalLink, MessageCircle, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import { official, translations, type Locale } from '../lib/content';

type Intent = {
  id: string;
  keywords: string[];
  answer: Record<Locale, string>;
};

const intents: Intent[] = [
  {
    id: 'biometric-documents',
    keywords: ['passport', 'passports', 'paspport', 'pasport', 'passeport', 'passeports', 'renew', 'renewal', 'biometric', 'biometrics', 'جواز', 'جواز السفر', 'تجديد', 'بيومتري'],
    answer: {
      en: 'For an Algerian passport renewal, check the Embassy’s current biometric document checklist. Requirements can depend on your situation, so confirm the required documents and fees on the official page before applying.',
      fr: 'Pour renouveler un passeport algérien, consultez la liste actuelle des documents biométriques de l’ambassade. Les pièces peuvent varier selon votre situation : vérifiez la liste et les frais sur la page officielle avant de déposer votre demande.',
      ar: 'لتجديد جواز السفر الجزائري، راجع قائمة الوثائق البيومترية الحالية لدى السفارة. قد تختلف الوثائق حسب الحالة، لذا تحقق من القائمة والرسوم في الصفحة الرسمية قبل تقديم الطلب.',
    },
  },
  {
    id: 'visa',
    keywords: ['visa', 'visas', 'viza', 'visas', 'entry visa', 'visum', 'visa algeria', 'تأشيرة', 'التأشيرة', 'فيزا'],
    answer: {
      en: 'Visa requirements depend on your nationality and reason for travel. Use the Embassy’s official visa page to check eligibility, documents and application instructions.',
      fr: 'Les conditions de visa dépendent de votre nationalité et du motif du voyage. Consultez la page officielle des visas de l’ambassade pour vérifier les conditions, les pièces et les démarches.',
      ar: 'تختلف شروط التأشيرة حسب الجنسية وسبب السفر. راجع صفحة التأشيرات الرسمية للسفارة للتحقق من الشروط والوثائق وطريقة التقديم.',
    },
  },
  {
    id: 'birth-certificate-12s',
    keywords: ['12s', '12س', 'birth', 'birth certificate', 'birthcertificate', 'naissance', 'acte de naissance', 'ميلاد', 'شهادة الميلاد'],
    answer: {
      en: 'The 12S birth certificate has its own consular information page. Follow the current official instructions there; if you meant another birth certificate service, tell me which one.',
      fr: 'L’acte de naissance 12S dispose d’une page consulaire dédiée. Suivez les instructions officielles à jour ; si vous parlez d’un autre acte, précisez lequel.',
      ar: 'لشهادة الميلاد 12S صفحة قنصلية مخصصة. اتبع التعليمات الرسمية الحالية؛ وإذا كنت تقصد وثيقة ميلاد أخرى، اذكرها من فضلك.',
    },
  },
  {
    id: 'consular-registration',
    keywords: ['registration', 'register', 'registered', 'consular registration', 'immatriculation', 'inscription', 'enregistrer', 'تسجيل', 'القيد', 'قنصلي'],
    answer: {
      en: 'Consular registration is handled by the Embassy. Check the official registration page for the current process and required documents.',
      fr: 'L’immatriculation consulaire est traitée par l’ambassade. Consultez la page officielle pour connaître les démarches et les pièces requises.',
      ar: 'تتولى السفارة إجراءات التسجيل القنصلي. راجع صفحة التسجيل الرسمية لمعرفة الخطوات والوثائق المطلوبة.',
    },
  },
  {
    id: 'civil-status',
    keywords: ['civil status', 'civil registration', 'marriage', 'married', 'birth record', 'death', 'death certificate', 'marriage certificate', 'décès', 'acte de décès', 'acte de mariage', 'وفاة', 'acte etat civil', 'etat civil', 'état civil', 'mariage', 'زواج', 'حالة مدنية', 'الحالة المدنية'],
    answer: {
      en: 'Civil status requests can involve different documents and procedures. Check the Embassy’s official civil status page for the service you need and its current instructions.',
      fr: 'Les démarches d’état civil peuvent nécessiter des pièces et procédures différentes. Consultez la page officielle de l’ambassade correspondant à votre demande et ses instructions à jour.',
      ar: 'تختلف وثائق وإجراءات الحالة المدنية حسب الخدمة. راجع صفحة الحالة المدنية الرسمية لدى السفارة لمعرفة التعليمات الحالية الخاصة بطلبك.',
    },
  },
  {
    id: 'drivers-license',
    keywords: ['driver license', 'drivers license', 'driving licence', 'driving license', 'permis', 'conduire', 'licence', 'رخصة', 'سياقة', 'قيادة'],
    answer: {
      en: 'For a driver’s licence certificate, check the Embassy’s official instructions for the required documents and process.',
      fr: 'Pour une attestation relative au permis de conduire, consultez les instructions officielles de l’ambassade concernant les pièces et la procédure.',
      ar: 'للحصول على شهادة تتعلق برخصة السياقة، راجع تعليمات السفارة الرسمية لمعرفة الوثائق والإجراءات المطلوبة.',
    },
  },
  {
    id: 'other-services',
    keywords: ['fee', 'fees', 'price', 'cost', 'charge', 'tariff', 'frais', 'tarif', 'cout', 'coût', 'appointment', 'booking', 'rendezvous', 'rendez vous', 'legalization', 'legalisation', 'power of attorney', 'procuration', 'service national', 'military service', 'how much', 'combien', 'كم', 'رسوم', 'تكلفة', 'موعد', 'تصديق', 'وكالة', 'خدمة وطنية'],
    answer: {
      en: 'Fees and consular procedures can change, and I can’t confirm a current amount or appointment availability. Please check the Embassy’s official instructions or contact the Embassy directly before making plans.',
      fr: 'Les frais et démarches consulaires peuvent changer. Je ne peux pas confirmer un montant actuel ni la disponibilité d’un rendez-vous. Vérifiez les instructions officielles ou contactez directement l’ambassade avant toute démarche.',
      ar: 'قد تتغير الرسوم والإجراءات القنصلية، ولا أستطيع تأكيد مبلغ حالي أو توفر موعد. يرجى مراجعة التعليمات الرسمية أو الاتصال بالسفارة مباشرة قبل اتخاذ أي إجراء.',
    },
  },
  {
    id: 'forms',
    keywords: ['form', 'forms', 'formulaire', 'formulaires', 'download', 'downloads', 'paperwork', 'استمارة', 'استمارات', 'نماذج'],
    answer: {
      en: 'Official forms for consular requests are available from the Embassy. Open the forms page and choose the form for your service.',
      fr: 'Les formulaires officiels pour les démarches consulaires sont disponibles auprès de l’ambassade. Ouvrez la page des formulaires et choisissez celui qui correspond à votre demande.',
      ar: 'تتوفر الاستمارات الرسمية للمعاملات القنصلية لدى السفارة. افتح صفحة الاستمارات واختر النموذج الخاص بخدمتك.',
    },
  },
  {
    id: 'passport-tracking',
    keywords: ['tracking', 'track', 'status', 'follow', 'following', 'suivi', 'suivre', 'statut', 'passport ready', 'passeport prêt', 'جواز جاهز', 'متابعة', 'تتبع', 'حالة'],
    answer: {
      en: 'You can check the status of a biometric passport through the official passport tracking service. Use the details requested on that official service only.',
      fr: 'Vous pouvez vérifier l’état d’un passeport biométrique avec le service officiel de suivi. Saisissez les informations demandées uniquement sur ce service officiel.',
      ar: 'يمكنك متابعة حالة جواز السفر البيومتري عبر خدمة المتابعة الرسمية. أدخل المعلومات المطلوبة في الخدمة الرسمية فقط.',
    },
  },
  {
    id: 'contact',
    keywords: ['contact', 'address', 'adress', 'adresse', 'phone', 'telephone', 'email', 'mail', 'location', 'where', 'hours', 'opening', 'opening hours', 'horaires', 'adresse', 'عنوان', 'هاتف', 'بريد', 'موقع', 'دوام', 'ساعات'],
    answer: {
      en: 'The Embassy is at Ignacego Krasickiego 10, 02-628 Warszawa. Phone: +48 22 617 58 55 or +48 22 617 59 31. Check the contact page for current opening information.',
      fr: 'L’ambassade se trouve au 10, rue Ignacego Krasickiego, 02-628 Varsovie. Tél. : +48 22 617 58 55 ou +48 22 617 59 31. Consultez la page de contact pour les horaires à jour.',
      ar: 'عنوان السفارة: Ignacego Krasickiego 10, 02-628 Warszawa. الهاتف: ‎+48 22 617 58 55 أو ‎+48 22 617 59 31. راجع صفحة الاتصال لمعرفة أوقات العمل الحالية.',
    },
  },
];

const stopWords = new Set(['i', 'me', 'my', 'the', 'a', 'an', 'is', 'are', 'do', 'does', 'can', 'how', 'what', 'where', 'please', 'need', 'want', 'for', 'to', 'of', 'and', 'le', 'la', 'les', 'un', 'une', 'des', 'de', 'du', 'je', 'mon', 'ma', 'mes', 'comment', 'quel', 'quelle', 'est', 'ou', 'où', 'pour', 'et', 'اريد', 'أريد', 'من', 'فضلك', 'كيف', 'ما', 'هل', 'عن', 'في', 'و'].map(normalize));

function normalize(value: string) {
  return value.toLocaleLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ').trim()
    .replace(/\b12 (s|س)(?=\s|$)/g, '12$1');
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length];
}

// Remove the Arabic article so that "الجواز" and "جواز" match.
function stripArticle(word: string) {
  return word.replace(/^(?:وال|بال|كال|فال|لل|ال)(?=[\u0621-\u064A]{3,})/, '');
}

function words(value: string) {
  return normalize(value).split(' ').filter((word) => word && !stopWords.has(word)).map(stripArticle);
}

function matchesWord(queryWord: string, knownWord: string) {
  if (queryWord === knownWord) return true;
  if (queryWord.length < 4 || knownWord.length < 4) return false;
  if (knownWord.startsWith(queryWord) && queryWord.length >= 5) return true;
  const allowedMistakes = Math.min(2, Math.floor(Math.min(queryWord.length, knownWord.length) / 4));
  return editDistance(queryWord, knownWord) <= allowedMistakes;
}

// Prepared once, not on every question.
const index = intents.map((intent) => ({
  intent,
  phrases: intent.keywords.map(words).filter((phrase) => phrase.length > 0),
}));

// A matched word scores 1. A complete phrase ("birth certificate") scores extra,
// so specific requests win over loosely related ones.
function findIntents(query: string) {
  const queryWords = words(query);
  const scored = index.map(({ intent, phrases }) => {
    const matched = new Set<string>();
    let bonus = 0;
    for (const phrase of phrases) {
      const found = phrase.map((known) => queryWords.find((word) => matchesWord(word, known)));
      if (found.some((word) => word === undefined)) continue;
      found.forEach((word) => matched.add(word as string));
      if (phrase.length > 1) bonus = Math.max(bonus, phrase.length);
    }
    return { intent, score: matched.size + bonus };
  }).filter((result) => result.score > 0).sort((a, b) => b.score - a.score);
  if (!scored.length) {
    // "Where is the embassy?" names no service, so offer the contact details.
    const asksForEmbassy = ['embassy', 'ambassade', 'سفارة'].some((name) => queryWords.includes(stripArticle(normalize(name))));
    return asksForEmbassy ? intents.filter((intent) => intent.id === 'contact') : [];
  }
  return scored.filter((result) => result.score === scored[0].score).slice(0, 2).map((result) => result.intent);
}

const smallTalk: { words: string[]; reply: Record<Locale, string> }[] = [
  {
    words: ['hello', 'hi', 'hey', 'bonjour', 'salut', 'bonsoir', 'salam', 'مرحبا', 'سلام', 'السلام عليكم'],
    reply: { en: 'Hello! Which consular service do you need?', fr: 'Bonjour ! De quel service consulaire avez-vous besoin ?', ar: 'مرحباً! ما الخدمة القنصلية التي تحتاجها؟' },
  },
  {
    words: ['thanks', 'thank you', 'merci', 'شكرا', 'شكرا لك'],
    reply: { en: 'You’re welcome. Ask me if you need anything else.', fr: 'Avec plaisir. N’hésitez pas si vous avez une autre question.', ar: 'على الرحب والسعة. اسألني إن احتجت إلى شيء آخر.' },
  },
];

// Only a message that is nothing but a greeting or thanks counts as small talk.
function findSmallTalk(query: string) {
  const text = normalize(query);
  return smallTalk.find((item) => item.words.some((word) => normalize(word) === text));
}

type ChatMessage = { from: 'user' | 'bot'; text: string; links?: string[] };

const copy = {
  en: { title: 'Consular assistant', online: 'Embassy information guide', intro: 'Hello! I can help you find official information about passports, visas, registration, forms, 12S certificates, tracking and contact details.', placeholder: 'Type your question…', send: 'Send question', introTitle: 'What do you need help with?', prompts: ['Passport renewal', 'Visa to Algeria', 'Consular registration', '12S certificate'], unknown: 'I’m not sure which service you mean. Try a short phrase such as “passport renewal”, “visa”, “12S”, “forms” or “contact”. You can also use the official pages below.', source: 'Official page', privacy: 'General guidance only. Confirm requirements with the Embassy. Please don’t enter personal document numbers.', close: 'Close consular assistant' },
  fr: { title: 'Assistant consulaire', online: 'Guide d’information de l’ambassade', intro: 'Bonjour ! Je peux vous aider à trouver les informations officielles sur les passeports, visas, immatriculation, formulaires, acte 12S, suivi et coordonnées.', placeholder: 'Écrivez votre question…', send: 'Envoyer la question', introTitle: 'Quel service recherchez-vous ?', prompts: ['Renouveler un passeport', 'Visa pour l’Algérie', 'Immatriculation', 'Acte 12S'], unknown: 'Je ne suis pas sûr du service recherché. Essayez une courte expression comme « passeport », « visa », « 12S », « formulaires » ou « contact ». Vous pouvez aussi consulter les pages officielles ci-dessous.', source: 'Page officielle', privacy: 'Informations générales uniquement. Confirmez les conditions auprès de l’ambassade. Ne saisissez pas de numéro de document personnel.', close: 'Fermer l’assistant consulaire' },
  ar: { title: 'المساعد القنصلي', online: 'دليل معلومات السفارة', intro: 'مرحباً! أساعدك في العثور على المعلومات الرسمية حول جوازات السفر والتأشيرات والتسجيل والاستمارات وشهادة 12S والمتابعة والاتصال.', placeholder: 'اكتب سؤالك…', send: 'إرسال السؤال', introTitle: 'ما الخدمة التي تحتاجها؟', prompts: ['تجديد جواز السفر', 'تأشيرة الجزائر', 'التسجيل القنصلي', 'شهادة 12S'], unknown: 'لم أتمكن من تحديد الخدمة المقصودة. جرّب عبارة قصيرة مثل «جواز السفر» أو «تأشيرة» أو «12S» أو «استمارات» أو «اتصال». يمكنك أيضاً استخدام الصفحات الرسمية أدناه.', source: 'الصفحة الرسمية', privacy: 'هذه معلومات إرشادية عامة. تحقق من الشروط لدى السفارة. يرجى عدم إدخال أرقام وثائقك الشخصية.', close: 'إغلاق المساعد القنصلي' },
};

export function ConsularHelp({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const t = copy[locale];

  function answer(question: string): { text: string; links?: string[] } {
    const chat = findSmallTalk(question);
    if (chat) return { text: chat.reply[locale] };

    const found = findIntents(question);
    // A bare "how much?" refers to the service discussed just before.
    if (found.length === 1 && found[0].id === 'other-services') {
      const previous = [...messages].reverse().flatMap((message) => message.links ?? []).find((id) => id !== 'other-services' && id !== 'contact');
      const topic = intents.find((intent) => intent.id === previous);
      if (topic && words(question).length <= 2) found.push(topic);
    }
    if (!found.length) return { text: t.unknown, links: ['other-services', 'contact'] };
    return {
      text: found.map((intent) => intent.answer[locale]).join('\n\n'),
      links: found.map((intent) => intent.id),
    };
  }

  function ask(question: string) {
    const result = answer(question);
    setMessages((current) => [...current, { from: 'user', text: question }, { from: 'bot', ...result }]);
    setQuery('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim()) ask(query.trim());
  }

  return (
    <div className="fixed bottom-4 end-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3 sm:bottom-6 sm:end-6">
      {open && <section role="dialog" aria-label={t.title} aria-modal="false" className="flex max-h-[min(680px,calc(100dvh-7rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-[1.5rem] border border-[#dfe8df] bg-white shadow-[0_24px_80px_rgba(11,43,36,.24)]">
        <header className="flex items-center gap-3 bg-gradient-to-br from-[#0d392d] to-[#207451] px-4 py-4 text-white">
          <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25"><Bot size={23}/><span className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full border-2 border-[#176145] bg-[#86d6a5]"/></span>
          <span className="min-w-0 flex-1"><strong className="block text-sm">{t.title}</strong><span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/75"><Sparkles size={12}/>{t.online}</span></span>
          <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="rounded-lg p-2 text-white/85 transition hover:bg-white/15 hover:text-white"><X size={18}/></button>
        </header>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#f7f9f6] p-4" aria-live="polite">
          <div className="max-w-[94%] rounded-2xl rounded-ss-sm border border-[#e7ebe4] bg-white p-3.5 text-sm leading-relaxed text-[#30433a] shadow-sm">
            {t.intro}
          </div>
          {!messages.length && <div>
            <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wide text-[#718078]">{t.introTitle}</p>
            <div className="flex flex-wrap gap-2">{t.prompts.map((prompt) => <button key={prompt} type="button" onClick={() => ask(prompt)} className="rounded-full border border-[#d7e4da] bg-white px-3 py-2 text-xs font-semibold text-[#24543e] transition hover:border-[#83ad91] hover:bg-[#eff6f0]">{prompt}</button>)}</div>
          </div>}
          {messages.map((message, index) => <div key={`${index}-${message.from}`} className={message.from === 'user' ? 'flex justify-end' : 'flex justify-start'}>
            <div className={message.from === 'user' ? 'max-w-[88%] rounded-2xl rounded-ee-sm bg-[#176647] px-3.5 py-3 text-sm leading-relaxed text-white' : 'max-w-[94%] rounded-2xl rounded-ss-sm border border-[#e7ebe4] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#30433a] shadow-sm'}>
              <p className="whitespace-pre-line">{message.text}</p>
              {message.links?.map((id) => <div key={id} className="mt-2 border-t border-gray-100 pt-2">
                <Link className="inline-flex items-center gap-1 text-xs font-bold text-[#176647] underline underline-offset-2" href={`/${locale}/${id}`} onClick={() => setOpen(false)}>{translations[locale].learn}: {id.replace(/-/g, ' ')}<ChevronRight size={13}/></Link>
                <a className="ms-2 inline-flex items-center gap-1 text-[11px] text-gray-500 underline" href={official(id)} target="_blank" rel="noopener noreferrer">{t.source}<ExternalLink size={11}/></a>
              </div>)}
            </div>
          </div>)}
        </div>

        <div className="border-t border-[#e8ece6] bg-white px-4 pb-3 pt-3">
          <p className="mb-2 flex items-start gap-1.5 text-[10px] leading-relaxed text-gray-500"><ShieldCheck size={13} className="mt-0.5 shrink-0 text-[#468060]"/>{t.privacy}</p>
          <form onSubmit={submit} className="flex items-center gap-2 rounded-2xl border border-[#dce4dc] bg-[#fafcf9] p-1.5 focus-within:border-[#78a589] focus-within:ring-2 focus-within:ring-[#dcece0]">
            <input value={query} onChange={(event) => setQuery(event.target.value)} maxLength={300} placeholder={t.placeholder} aria-label={t.placeholder} className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400"/>
            <button type="submit" disabled={!query.trim()} aria-label={t.send} className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#176647] text-white transition hover:bg-[#0f5137] disabled:cursor-not-allowed disabled:opacity-40"><Send size={16}/></button>
          </form>
        </div>
      </section>}

      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t.close : t.title} className="group flex items-center gap-2.5 rounded-full border border-white/15 bg-gradient-to-br from-[#155d40] to-[#0d392d] py-2 pe-4 ps-2 text-white shadow-[0_10px_30px_rgba(9,53,37,.3)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(9,53,37,.38)]">
        <span className="relative grid h-11 w-11 place-items-center rounded-full bg-white/15 ring-1 ring-white/20"><MessageCircle size={21}/><span className="absolute -end-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#e5c777] text-[#173c2f]"><Sparkles size={9}/></span></span>
        <span className="text-start"><strong className="block text-sm leading-tight">{open ? (locale === 'fr' ? 'Fermer' : locale === 'ar' ? 'إغلاق' : 'Close') : t.title}</strong><span className="mt-0.5 flex items-center gap-1 text-[10px] text-white/70"><Check size={10}/>{locale === 'fr' ? 'Réponse rapide' : locale === 'ar' ? 'مساعدة سريعة' : 'Quick guidance'}</span></span>
      </button>
    </div>
  );
}
