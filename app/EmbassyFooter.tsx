import Link from 'next/link';
import { MapPin, Phone, Mail, Printer, ExternalLink } from 'lucide-react';

type Locale = 'en' | 'fr' | 'ar';
const labels = {
  en: { contact: 'Contact us', links: 'Quick links', directions: 'Get directions', copyright: 'Independent website redesign concept' },
  fr: { contact: 'Contactez-nous', links: 'Liens rapides', directions: 'Itinéraire', copyright: 'Projet indépendant de refonte du site' },
  ar: { contact: 'اتصل بنا', links: 'روابط سريعة', directions: 'الاتجاهات', copyright: 'تصميم تجريبي مستقل وغير رسمي' },
};

export default function EmbassyFooter({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const address = 'Ignacego Krasickiego 10, 02-628 Warszawa';
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <footer className="mt-8 bg-[#10382e] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div>
          <p className="tag mb-3 text-[#e2c47f]">{t.contact}</p>
          <h2 className="mb-7 text-2xl font-bold tracking-tight">Embassy of Algeria in Warsaw</h2>
          <div className="grid gap-x-10 gap-y-5 text-sm text-white/80 sm:grid-cols-2" dir="ltr">
            <div className="flex items-start gap-3"><MapPin className="shrink-0 text-[#e2c47f]" size={18} /><span>Ignacego Krasickiego 10<br />02-628 Warszawa, Poland</span></div>
            <div className="flex items-start gap-3"><Phone className="shrink-0 text-[#e2c47f]" size={18} /><span><a href="tel:+48226175855" className="hover:text-white">+48 22 617 58 55</a><br /><a href="tel:+48226175931" className="hover:text-white">+48 22 617 59 31</a></span></div>
            <div className="flex items-center gap-3"><Printer className="shrink-0 text-[#e2c47f]" size={18} /><span>+48 22 616 00 81</span></div>
            <div className="flex items-center gap-3"><Mail className="shrink-0 text-[#e2c47f]" size={18} /><a href="mailto:warsaw@algerianembassy.pl" className="break-all hover:text-white">warsaw@algerianembassy.pl</a></div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="text-sm font-semibold text-[#e2c47f]">{t.links}</p>
          <div className="flex flex-wrap gap-4 text-sm text-white/85">
            <Link href={`/${locale}/biometric-documents`} className="hover:text-white">Passport</Link>
            <Link href={`/${locale}/visa`} className="hover:text-white">Visa</Link>
            <Link href={`/${locale}/forms`} className="hover:text-white">Forms</Link>
          </div>
          <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 rounded-xl bg-[#e2c47f] px-5 py-3 text-sm font-bold text-[#183b2f] transition hover:bg-[#f1d99e]">
            <MapPin size={17} />{t.directions}<ExternalLink size={15} />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 bg-[#0b2b24]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>{t.copyright}. Not affiliated with or operated by the Embassy of Algeria in Warsaw.</span>
          <a href="https://embwarsaw.mfa.gov.dz/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[#e2c47f] hover:underline">Official Embassy Website <ExternalLink size={13} /></a>
        </div>
      </div>
    </footer>
  );
}
