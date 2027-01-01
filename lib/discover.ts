import type { Locale } from './content';

export type DiscoverItem = { title: string; description: string; href: string };
export type DiscoverSection = { id: string; title: string; description: string; items: DiscoverItem[] };
export type DiscoverPageCopy = { eyebrow: string; title: string; intro: string; sourceNote: string; sections: DiscoverSection[] };

const official = 'https://embwarsaw.mfa.gov.dz';

export const discoverContent: Record<Locale, DiscoverPageCopy> = {
  en: {
    eyebrow: 'Explore Algeria',
    title: 'Discover, invest and connect',
    intro: 'Explore Algeria’s history, culture and tourism, learn about investment resources, and find official diplomatic directories and publications.',
    sourceNote: 'These cards link to the Embassy’s official pages. Requirements, announcements and directory information may change; check the official source for the latest details.',
    sections: [
      {
        id: 'discover-algeria', title: 'Discover Algeria', description: 'Learn about the country, its heritage and places to visit.', items: [
          { title: 'About Algeria', description: 'An overview of Algeria and its regions.', href: `${official}/discover-algeria/about-algeria` },
          { title: 'State symbols', description: 'Learn about Algeria’s national symbols.', href: `${official}/discover-algeria-1/state-symbols-1` },
          { title: 'History of Algeria', description: 'Explore major periods in Algerian history.', href: `${official}/discover-algeria-1/history-of-algeria-1` },
          { title: 'Tourism', description: 'Find information for discovering Algeria.', href: `${official}/discover-algeria-1/tourism-1` },
          { title: 'Arts and culture', description: 'Explore Algeria’s cultural heritage and arts.', href: `${official}/discover-algeria-1/arts-and-culture-1` },
        ],
      },
      {
        id: 'invest-in-algeria', title: 'Invest in Algeria', description: 'Start with official investment frameworks, support and digital services.', items: [
          { title: 'Investment legal framework', description: 'Read the official information about Algeria’s investment framework.', href: `${official}/invest-in-algeria/legal-framework-1` },
          { title: 'Investment support', description: 'Find official information and support resources for investors.', href: `${official}/invest-in-algeria/investment-support-1` },
          { title: 'Investor digital platform', description: 'Visit the official online platform for investors.', href: `${official}/invest-in-algeria/the-investors-digital-platform-1` },
        ],
      },
      {
        id: 'announcements', title: 'Announcements and publications', description: 'Browse official notices and publications from the Embassy.', items: [
          { title: 'Announcements and publications', description: 'Open the Embassy’s official announcements and publications page.', href: `${official}/announcements` },
          { title: 'News and press releases', description: 'Read official news and press releases.', href: `${official}/news-and-press-releases` },
        ],
      },
      {
        id: 'diplomatic-directories', title: 'Diplomacy and international directories', description: 'Find official directories related to Algeria and its international relations.', items: [
          { title: 'Algerian diplomatic and consular representations abroad', description: 'Find Algeria’s diplomatic and consular posts around the world.', href: `${official}/en/embassys-locations-list` },
          { title: 'Foreign diplomatic and consular representations in Algeria', description: 'Browse foreign diplomatic and consular representations based in Algeria.', href: `${official}/en/foreign-diplomatic-and-consular-representations-in-algeria` },
          { title: 'International and regional organizations in Algeria', description: 'View international and regional organizations represented in Algeria.', href: `${official}/en/international-and-regional-organizations-in-algeria` },
          { title: 'Algeria–Poland relations', description: 'Read about bilateral relations between Algeria and Poland.', href: `${official}/en/bilateral-relations/algeria-poland-relations` },
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'Explorer l’Algérie',
    title: 'Découvrir, investir et se connecter',
    intro: 'Explorez l’histoire, la culture et le tourisme en Algérie, découvrez les ressources pour les investisseurs et consultez les annuaires et publications officiels.',
    sourceNote: 'Ces cartes renvoient aux pages officielles de l’ambassade. Les annonces et informations des annuaires peuvent changer ; consultez la source officielle pour les dernières informations.',
    sections: [
      {
        id: 'discover-algeria', title: 'Découvrir l’Algérie', description: 'Découvrez le pays, son patrimoine et ses destinations.', items: [
          { title: 'À propos de l’Algérie', description: 'Présentation de l’Algérie et de ses régions.', href: `${official}/discover-algeria/about-algeria` },
          { title: 'Symboles de l’État', description: 'Découvrez les symboles nationaux algériens.', href: `${official}/discover-algeria-1/state-symbols-1` },
          { title: 'Histoire de l’Algérie', description: 'Explorez les grandes périodes de l’histoire algérienne.', href: `${official}/discover-algeria-1/history-of-algeria-1` },
          { title: 'Tourisme', description: 'Consultez les informations pour découvrir l’Algérie.', href: `${official}/discover-algeria-1/tourism-1` },
          { title: 'Arts et culture', description: 'Explorez le patrimoine culturel et artistique algérien.', href: `${official}/discover-algeria-1/arts-and-culture-1` },
        ],
      },
      {
        id: 'invest-in-algeria', title: 'Investir en Algérie', description: 'Retrouvez le cadre officiel, l’accompagnement et les services numériques pour les investisseurs.', items: [
          { title: 'Cadre juridique de l’investissement', description: 'Consultez les informations officielles sur le cadre de l’investissement.', href: `${official}/invest-in-algeria/legal-framework-1` },
          { title: 'Accompagnement à l’investissement', description: 'Retrouvez les ressources officielles destinées aux investisseurs.', href: `${official}/invest-in-algeria/investment-support-1` },
          { title: 'Plateforme numérique de l’investisseur', description: 'Accédez à la plateforme officielle en ligne.', href: `${official}/invest-in-algeria/the-investors-digital-platform-1` },
        ],
      },
      {
        id: 'announcements', title: 'Annonces et publications', description: 'Consultez les avis et publications officiels de l’ambassade.', items: [
          { title: 'Annonces et publications', description: 'Ouvrez la page officielle des annonces et publications.', href: `${official}/announcements` },
          { title: 'Actualités et communiqués', description: 'Consultez les actualités et communiqués officiels.', href: `${official}/news-and-press-releases` },
        ],
      },
      {
        id: 'diplomatic-directories', title: 'Diplomatie et annuaires internationaux', description: 'Consultez les annuaires officiels liés à l’Algérie et à ses relations internationales.', items: [
          { title: 'Représentations diplomatiques et consulaires algériennes à l’étranger', description: 'Retrouvez les postes diplomatiques et consulaires algériens dans le monde.', href: `${official}/en/embassys-locations-list` },
          { title: 'Représentations diplomatiques et consulaires étrangères en Algérie', description: 'Consultez l’annuaire des représentations étrangères en Algérie.', href: `${official}/en/foreign-diplomatic-and-consular-representations-in-algeria` },
          { title: 'Organisations internationales et régionales en Algérie', description: 'Consultez les organisations représentées en Algérie.', href: `${official}/en/international-and-regional-organizations-in-algeria` },
          { title: 'Relations entre l’Algérie et la Pologne', description: 'Découvrez les relations bilatérales entre l’Algérie et la Pologne.', href: `${official}/en/bilateral-relations/algeria-poland-relations` },
        ],
      },
    ],
  },
  ar: {
    eyebrow: 'اكتشف الجزائر',
    title: 'اكتشف واستثمر وتواصل',
    intro: 'اكتشف تاريخ الجزائر وثقافتها وسياحتها، وتعرّف على موارد الاستثمار، واطّلع على الأدلة والمنشورات الرسمية.',
    sourceNote: 'توجّه هذه البطاقات إلى الصفحات الرسمية للسفارة. قد تتغير الإعلانات ومعلومات الأدلة، لذا راجع المصدر الرسمي للحصول على آخر التفاصيل.',
    sections: [
      {
        id: 'discover-algeria', title: 'اكتشف الجزائر', description: 'تعرّف على البلاد وتراثها وأماكن زيارتها.', items: [
          { title: 'نبذة عن الجزائر', description: 'تعريف بالجزائر ومناطقها.', href: `${official}/discover-algeria/about-algeria` },
          { title: 'رموز الدولة', description: 'تعرّف على الرموز الوطنية الجزائرية.', href: `${official}/discover-algeria-1/state-symbols-1` },
          { title: 'تاريخ الجزائر', description: 'استكشف المحطات الرئيسية في تاريخ الجزائر.', href: `${official}/discover-algeria-1/history-of-algeria-1` },
          { title: 'السياحة', description: 'اطّلع على معلومات اكتشاف الجزائر وزيارتها.', href: `${official}/discover-algeria-1/tourism-1` },
          { title: 'الفنون والثقافة', description: 'اكتشف التراث الثقافي والفني الجزائري.', href: `${official}/discover-algeria-1/arts-and-culture-1` },
        ],
      },
      {
        id: 'invest-in-algeria', title: 'استثمر في الجزائر', description: 'ابدأ بالاطلاع على الأطر الرسمية والدعم والخدمات الرقمية للمستثمرين.', items: [
          { title: 'الإطار القانوني للاستثمار', description: 'اطّلع على المعلومات الرسمية حول إطار الاستثمار في الجزائر.', href: `${official}/invest-in-algeria/legal-framework-1` },
          { title: 'دعم الاستثمار', description: 'تعرّف على الموارد الرسمية المخصصة للمستثمرين.', href: `${official}/invest-in-algeria/investment-support-1` },
          { title: 'المنصة الرقمية للمستثمر', description: 'انتقل إلى المنصة الرسمية للمستثمرين.', href: `${official}/invest-in-algeria/the-investors-digital-platform-1` },
        ],
      },
      {
        id: 'announcements', title: 'الإعلانات والمنشورات', description: 'تصفح الإشعارات والمنشورات الرسمية للسفارة.', items: [
          { title: 'الإعلانات والمنشورات', description: 'افتح صفحة الإعلانات والمنشورات الرسمية للسفارة.', href: `${official}/announcements` },
          { title: 'الأخبار والبيانات الصحفية', description: 'اطّلع على الأخبار والبيانات الصحفية الرسمية.', href: `${official}/news-and-press-releases` },
        ],
      },
      {
        id: 'diplomatic-directories', title: 'الدبلوماسية والأدلة الدولية', description: 'اطّلع على الأدلة الرسمية المرتبطة بالجزائر وعلاقاتها الدولية.', items: [
          { title: 'الممثليات الدبلوماسية والقنصلية الجزائرية بالخارج', description: 'تعرّف على الممثليات الجزائرية حول العالم.', href: `${official}/en/embassys-locations-list` },
          { title: 'الممثليات الدبلوماسية والقنصلية الأجنبية في الجزائر', description: 'تصفح دليل الممثليات الأجنبية في الجزائر.', href: `${official}/en/foreign-diplomatic-and-consular-representations-in-algeria` },
          { title: 'المنظمات الدولية والإقليمية في الجزائر', description: 'اطّلع على المنظمات الدولية والإقليمية الموجودة في الجزائر.', href: `${official}/en/international-and-regional-organizations-in-algeria` },
          { title: 'العلاقات الجزائرية البولندية', description: 'اقرأ عن العلاقات الثنائية بين الجزائر وبولندا.', href: `${official}/en/bilateral-relations/algeria-poland-relations` },
        ],
      },
    ],
  },
};
