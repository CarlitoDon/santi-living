'use client';

import Link from 'next/link';
import Image from 'next/image';
import { config } from '@/data/config';
import { useT } from '@/contexts/locale';
import { useLocale } from '@/contexts/locale';
import { WhatsAppLink } from '@/components/ui/WhatsAppLink';
import { useMainSiteHref } from '@/hooks/useMainSiteHref';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const t = useT();
  const { locale } = useLocale();
  const getMainSiteHref = useMainSiteHref(locale);

  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6" data-reveal="fade">
      <div className="container">
        <div className="grid gap-8 mb-8 md:grid-cols-[2fr_1fr_1fr]">
          {/* NAP Section for Local SEO */}
          <div>
            <Link href={getMainSiteHref('/')} className="inline-flex flex-row items-end gap-1.5 md:gap-2 group mb-6 no-underline text-inherit">
              <span className="block font-serif text-2xl font-extrabold text-white tracking-tight leading-none group-hover:text-blue-400 transition-colors">Santi Living</span>
              <span className="flex flex-row items-baseline gap-1 md:gap-1.5 pb-[1px] md:pb-[3px]">
                <span className="text-[10px] font-medium italic text-slate-400">by</span>
                <div className="relative h-[18px] w-[55px] opacity-90 group-hover:opacity-100 transition-all duration-300">
                  <Image
                    src="/images/logo-santi-mebel.webp"
                    alt="Santi Mebel Jogja"
                    className="object-contain"
                    fill
                    sizes="55px"
                  />
                </div>
              </span>
            </Link>
            <address className="not-italic text-slate-400 leading-[1.8]">
              <p className="mb-2 flex items-start gap-2">
                <svg className="shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>
                  Jl. Godean KM 10 Geneng, RT.05/RW.04,<br />
                  Sidoagung, Kec. Godean, Kabupaten Sleman,<br />
                  DI Yogyakarta 55264
                </span>
              </p>
              <p className="mb-2">
                <a 
                  href={config.storeLocation.googleMapsUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-light font-medium hover:underline text-sm"
                >
{t('footer.buka_di_google_maps')}
                </a>
              </p>
              <p className="mb-2 flex items-start gap-2">
                <span className="shrink-0">📞</span>
                <a 
                  href={`tel:+${config.whatsappNumber}`} 
                  data-phone-source="footer_phone"
                  data-phone-location="footer"
                  className="text-slate-400 no-underline hover:text-white transition-colors"
                >
                  {config.whatsappDisplay}
                </a>
              </p>
              <p className="mb-2 flex items-start gap-2">
                <span className="shrink-0">⏰</span>
                {t('footer.jam_operasional')}
              </p>
            </address>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">{t('footer.layanan_kami')}</h4>
            <ul className="list-none p-0 m-0">
              <li className="mb-2"><Link href={getMainSiteHref('/produk')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.katalog_produk')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/harga-sewa-kasur')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.harga_sewa_busa')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-kasur-terdekat')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_kasur_terdekat')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-kasur-lipat')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_kasur_lipat')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-extra-bed-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_extra_bed')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-bantal-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_bantal')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-selimut-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_selimut')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-kursi-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_kursi_acara')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-karpet-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_karpet_jogja')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-karpet-permadani-jogja')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_permadani_jogja')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-perlengkapan-event')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.perlengkapan_event')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-kipas-angin')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_kipas_angin')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-cooling')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_cooling')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/sewa-tv')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.sewa_tv')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/artikel')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.artikel_tips')}</Link></li>
              <li className="mb-2"><Link href={getMainSiteHref('/about')} className="text-slate-400 no-underline transition-colors duration-200 hover:text-white">{t('footer.tentang_kami')}</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">{t('footer.ikuti_kami')}</h4>
            <div className="flex gap-3">
              <a href={config.socialLinks[0]} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center justify-center w-10 h-10 bg-slate-800 rounded-full text-white hover:bg-emerald-600 no-underline motion-interactive motion-lift">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href={config.socialLinks[1]} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="flex items-center justify-center w-10 h-10 bg-slate-800 rounded-full text-white hover:bg-emerald-600 no-underline motion-interactive motion-lift">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
              <WhatsAppLink source="footer_social" location="footer" aria-label="WhatsApp" className="flex items-center justify-center w-10 h-10 bg-slate-800 rounded-full text-white hover:bg-green-600 no-underline motion-interactive motion-lift">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0v-1a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/></svg>
              </WhatsAppLink>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 text-center text-slate-500 text-sm">
          <p className="mb-1">&copy; {currentYear} {config.businessName}. {t('footer.copyright')}</p>
          <p className="text-xs">{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
