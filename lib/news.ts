import type { Locale } from './content';

type Text = Record<Locale, string>;

export type NewsItem = {
  id: string;
  date: string;
  title: Text;
  body: Text;
  source?: string;
  image?: string;
  youtubeId?: string;
  video?: string;
};

// Keep newest first. Summaries are short; the source link opens the full official item.
export const news: NewsItem[] = [
  {
    id: 'sdg-review',
    date: '2026-07-16',
    title: {
      en: 'Algeria and the Sustainable Development Goals',
      fr: 'L’Algérie et les objectifs de développement durable',
      ar: 'الجزائر وأهداف التنمية المستدامة',
    },
    body: {
      en: 'Algeria presented its second Voluntary National Review at the 2026 High-Level Political Forum on Sustainable Development.',
      fr: 'L’Algérie a présenté son deuxième examen national volontaire au Forum politique de haut niveau sur le développement durable de 2026.',
      ar: 'قدمت الجزائر استعراضها الوطني الطوعي الثاني في المنتدى السياسي رفيع المستوى للتنمية المستدامة لسنة 2026.',
    },
    source: 'https://embwarsaw.mfa.gov.dz/news-and-press-releases/algerias-achievements-in-implementing-the-sustainable-development-goals',
  },
  {
    id: 'driving-certificate',
    date: '2026-06-28',
    title: {
      en: 'Driver’s licence certificate of competence',
      fr: 'Certificat de capacité du permis de conduire',
      ar: 'شهادة الكفاءة لرخصة السياقة',
    },
    body: {
      en: 'The certificate is requested online by the applicant at capacitepc.interieur.gov.dz.',
      fr: 'Le certificat est demandé en ligne par l’intéressé sur capacitepc.interieur.gov.dz.',
      ar: 'يطلب المعني الشهادة عبر الإنترنت على الموقع capacitepc.interieur.gov.dz.',
    },
    source: 'https://embwarsaw.mfa.gov.dz/consular-services/certificate-of-competence-drivers-license',
  },
];
