'use client';

import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  Printer,
  ExternalLink,
} from 'lucide-react';

type Locale = 'en' | 'fr' | 'ar';

const labels = {
  en: {
    contact: 'Contact us',
    links: 'Quick links',
    directions: 'Get directions',
    copyright: 'Unofficial website redesign concept',
  },
  fr: {
    contact: 'Contactez-nous',
    links: 'Liens rapides',
    directions: 'Itinéraire',
    copyright: 'Projet indépendant de refonte du site',
  },
  ar: {
    contact: 'اتصل بنا',
    links: 'روابط سريعة',
    directions: 'الاتجاهات',
    copyright: 'تصميم تجريبي مستقل وغير رسمي',
  },
};

export default function EmbassyFooter({
  locale,
}: {
  locale: Locale;
}) {
  const t = labels[locale];

  const address =
    'Ignacego Krasickiego 10, 02-628 Warszawa';

  const mapUrl =
    'https://www.google.com/maps?q=' +
    encodeURIComponent(address) +
    '&output=embed';

  const directionsUrl =
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(address);

  return (
    <footer className="bg-[#164a4b] text-white">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* CONTACT INFORMATION */}
          <div>
            <h2 className="text-2xl font-bold text-[#d8b56c] mb-3">
              {t.contact}
            </h2>

            <div className="h-1 w-16 bg-[#d8b56c] rounded-full mb-8" />

            <div
              className="space-y-6 text-white/90"
              dir="ltr"
            >

              <div className="flex items-start gap-4">
                <MapPin className="text-[#d8b56c] shrink-0" />

                <span>
                  Ignacego Krasickiego 10
                  <br />
                  02-628 Warszawa, Poland
                </span>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="text-[#d8b56c] shrink-0" />

                <div>
                  <a
                    href="tel:+48226175855"
                    className="block hover:text-[#d8b56c]"
                  >
                    +48 22 617 58 55
                  </a>

                  <a
                    href="tel:+48226175931"
                    className="block hover:text-[#d8b56c] mt-2"
                  >
                    +48 22 617 59 31
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Printer className="text-[#d8b56c] shrink-0" />
                <span>+48 22 616 00 81</span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-[#d8b56c] shrink-0" />

                <a
                  href="mailto:warsaw@algerianembassy.pl"
                  className="break-all hover:text-[#d8b56c]"
                >
                  warsaw@algerianembassy.pl
                </a>
              </div>

            </div>

            <div className="mt-10">
              <h3 className="font-semibold text-[#d8b56c] mb-4">
                {t.links}
              </h3>

              <div className="flex flex-wrap gap-5 text-sm">

                <Link href={`/${locale}/biometric-documents`}>
                  Passport
                </Link>

                <Link href={`/${locale}/visa`}>
                  Visa
                </Link>

                <Link href={`/${locale}/forms`}>
                  Forms
                </Link>

              </div>
            </div>
          </div>

          {/* GOOGLE MAP */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">

              <iframe
                title="Embassy of Algeria in Warsaw location"
                src={mapUrl}
                width="100%"
                height="300"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />

            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#d8b56c] px-6 py-3 font-bold text-[#143b34] hover:bg-[#e8c985] transition"
            >
              <MapPin size={18} />
              {t.directions}
              <ExternalLink size={16} />
            </a>
          </div>

        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div className="bg-[#102f30] border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-white/70">

          <p>
            {t.copyright}
          </p>

          <p className="mt-2">
            Not affiliated with or operated by the
            Embassy of Algeria in Warsaw.
          </p>

          <a
            href="https://embwarsaw.mfa.gov.dz/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-[#d8b56c] hover:underline"
          >
            Official Embassy Website ↗
          </a>

        </div>

      </div>

    </footer>
  );
}
