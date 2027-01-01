import type { Locale } from './content';

type Text = Record<Locale, string>;
export type Item = { title: Text; url: string; date?: string };
export type Section = { id: string; title: Text; intro: Text; items: Item[] };

const base = 'https://embwarsaw.mfa.gov.dz';
const item = (en: string, fr: string, ar: string, path: string, date?: string): Item => ({
  title: { en, fr, ar }, url: `${base}/${path}`, date,
});

export const sections: Section[] = [
  {
    id: 'discover',
    title: { en: 'Discover Algeria', fr: 'Découvrir l’Algérie', ar: 'اكتشف الجزائر' },
    intro: { en: 'The country, its history, culture and places to visit.', fr: 'Le pays, son histoire, sa culture et ses destinations.', ar: 'البلد وتاريخه وثقافته ووجهاته السياحية.' },
    items: [
      item('About Algeria', 'Présentation de l’Algérie', 'نبذة عن الجزائر', 'discover-algeria/about-algeria'),
      item('State symbols', 'Symboles de l’État', 'رموز الدولة', 'discover-algeria-1/state-symbols-1'),
      item('History of Algeria', 'Histoire de l’Algérie', 'تاريخ الجزائر', 'discover-algeria-1/history-of-algeria-1'),
      item('Tourism', 'Tourisme', 'السياحة', 'discover-algeria-1/tourism-1'),
      item('Arts and culture', 'Arts et culture', 'الفنون والثقافة', 'discover-algeria-1/arts-and-culture-1'),
    ],
  },
  {
    id: 'invest',
    title: { en: 'Invest in Algeria', fr: 'Investir en Algérie', ar: 'الاستثمار في الجزائر' },
    intro: { en: 'Rules, support and the online platform for investors.', fr: 'Cadre, accompagnement et plateforme en ligne pour les investisseurs.', ar: 'الإطار القانوني والمرافقة والمنصة الرقمية للمستثمر.' },
    items: [
      item('Legal framework', 'Cadre juridique', 'الإطار القانوني', 'invest-in-algeria/legal-framework-1'),
      item('Investment support', 'Accompagnement des investisseurs', 'دعم الاستثمار', 'invest-in-algeria/investment-support-1'),
      item('Investor’s digital platform', 'Plateforme numérique de l’investisseur', 'المنصة الرقمية للمستثمر', 'invest-in-algeria/the-investors-digital-platform-1'),
    ],
  },
  {
    id: 'announcements',
    title: { en: 'Announcements and news', fr: 'Annonces et actualités', ar: 'الإعلانات والأخبار' },
    intro: { en: 'Selected items. See the official site for the latest.', fr: 'Sélection. Consultez le site officiel pour les dernières nouvelles.', ar: 'مختارات. راجع الموقع الرسمي للاطلاع على الجديد.' },
    items: [
      item('All announcements', 'Toutes les annonces', 'جميع الإعلانات', 'announcements'),
      item('All news and press releases', 'Actualités et communiqués', 'الأخبار والبيانات الصحفية', 'news-and-press-releases'),
      item('Driver’s licence certificate of competence', 'Certificat de capacité du permis de conduire', 'شهادة الكفاءة لرخصة السياقة', 'consular-services/certificate-of-competence-drivers-license', '2026-06-28'),
      item('Nationality certificate online', 'Certificat de nationalité en ligne', 'شهادة الجنسية عبر الإنترنت', 'announcements/members-of-national-community-can-obtain-their-nationality-certificate-online'),
      item('CNAS payment from abroad', 'Paiement CNAS depuis l’étranger', 'الدفع للضمان الاجتماعي من الخارج', 'announcements/social-security-from-abroad-made-easier-cnas-launches-visa-payment-service'),
    ],
  },
  {
    id: 'representations',
    title: { en: 'Missions and organizations', fr: 'Représentations et organisations', ar: 'البعثات والمنظمات' },
    intro: { en: 'Official directories.', fr: 'Annuaires officiels.', ar: 'الأدلة الرسمية.' },
    items: [
      item('Algerian missions abroad', 'Représentations algériennes à l’étranger', 'الممثليات الجزائرية في الخارج', 'en/embassys-locations-list'),
      item('Foreign missions in Algeria', 'Représentations étrangères en Algérie', 'الممثليات الأجنبية في الجزائر', 'en/foreign-diplomatic-and-consular-representations-in-algeria'),
      item('International and regional organizations in Algeria', 'Organisations internationales et régionales en Algérie', 'المنظمات الدولية والإقليمية في الجزائر', 'en/international-and-regional-organizations-in-algeria'),
    ],
  },
];
