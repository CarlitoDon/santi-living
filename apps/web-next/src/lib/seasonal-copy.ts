import {
  formatIdrAmount,
  pricingNote,
  resolveCatalog,
  resolveChairPrice,
  resolvePricingSeason,
  type PricingSeason,
} from './pricing-schedule';

function renderPriceList(season: PricingSeason): string {
  const catalog = resolveCatalog(season);
  const note = pricingNote(season, 'id');
  const packages = catalog.mattressPackages.map((item) => {
    const normal = item.compareAtPrice ? ` (normal ${formatIdrAmount(item.compareAtPrice)})` : '';
    return `- **${item.shortName} ${item.dimensions ?? ''}** — paket kasur + sprei + bantal: ${formatIdrAmount(item.pricePerDay)}/hari${normal}`;
  });
  const satuanOrder = ['extra-pillow', 'extra-bolster', 'extra-sheet', 'bed-cover', 'extra-blanket', 'fan-standing', 'air-cooler'];
  const satuan = satuanOrder
    .map((id) => catalog.accessories.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .map((item) => `${item.shortName} ${formatIdrAmount(item.pricePerDay)}`)
    .join(', ');
  const plastik = resolveChairPrice('plastik', season);
  const lipat = resolveChairPrice('lipat', season);
  const hotel = resolveChairPrice('hotel', season);
  const chairNormal = (quote: { compareAt?: number }) =>
    quote.compareAt ? ` (normal ${formatIdrAmount(quote.compareAt)})` : '';

  return [
    ...packages,
    note ? `${note}.` : 'Harga di atas adalah tarif harian.',
    `Satuan/hari (sama di promo dan high season): ${satuan}.`,
    `Kursi plastik ${formatIdrAmount(plastik.price)}/pc${chairNormal(plastik)}, kursi lipat merah ${formatIdrAmount(lipat.price)}/pc${chairNormal(lipat)}, kursi hotel ${formatIdrAmount(hotel.price)}/pc${chairNormal(hotel)}.`,
    'Ongkir dikonfirmasi saat booking via WhatsApp. Tidak ada tarif ongkir per wilayah. Gratis ongkir hingga Rp10.000 untuk review Google Maps, dan gratis ongkir 100% untuk sewa kasur di atas 10 pcs. Jemput tidak gratis.',
  ].join('\n');
}

function mulaiLabel(season: PricingSeason): string {
  const cheapest = resolveCatalog(season).mattressPackages[0]?.pricePerDay ?? 35000;
  const note = pricingNote(season, 'id');
  return `Mulai ${formatIdrAmount(cheapest)}/hari${note ? ` (${note})` : ''}`;
}

const LEGACY_BULLETS = /- \*\*Kasur Single \(90x200 cm\)\*\*: Rp25\.000 - Rp35\.000 per hari\n(?:- \*\*Kasur (?:Double|Queen|King)[^\n]*\n)*(?:- \*\*Paket Lengkap[^\n]*\n)?(?:\*Harga dapat berubah\.[^\n]*\n)?/g;

const LEGACY_TABLE = /\|[^\n]*\| Harga per Hari \| Harga per Minggu \| Harga per Bulan \|\n\|[-| ]+\|\n(?:\| (?:Single|Double|Queen|King|Paket Lengkap) \|[^\n]+\n)+/g;

const AREA_BANDS = /- \*\*Kota Yogyakarta:\*\* Rp15\.000 - Rp25\.000\n- \*\*Sleman \(luar Godean\):\*\* Rp20\.000 - Rp30\.000\n- \*\*Bantul:\*\* Rp25\.000 - Rp35\.000\n- \*\*Kulonprogo:\*\* Rp35\.000 - Rp50\.000\n/g;

const ZONE_FLAT = /\* Untuk lokasi yang lebih jauh \(Sleman Timur, Kota Jogja, Bantul\), berlaku tarif flat per zona yang dibayar satu kali saja \(sudah \*cover\* antar DAN jemput\)\./g;

const SERVICE_AREA = 'Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo';
const ONGKIR_POLICY = 'Ongkir dikonfirmasi saat booking via WhatsApp. Gratis ongkir hingga Rp10.000 untuk review Google Maps, dan gratis ongkir 100% untuk sewa kasur di atas 10 pcs. Jemput tidak gratis.';

export function rewriteSeasonalCopy(markdown: string, now: Date = new Date()): string {
  const season = resolvePricingSeason(now);
  const list = `${renderPriceList(season)}\n`;
  const mulai = mulaiLabel(season);

  const plastik = resolveChairPrice('plastik', season);
  const plastikLabel = `kursi plastik ${formatIdrAmount(plastik.price)}${plastik.compareAt ? ` (normal ${formatIdrAmount(plastik.compareAt)})` : ''}`;

  return markdown
    .replace(/kursi plastik Rp ?3\.000/gi, plastikLabel)
    .replaceAll('{{santi-price-list}}', list.trimEnd())
    .replaceAll('{{santi-mulai}}', mulai)
    .replace(LEGACY_BULLETS, `${list}\n`)
    .replace(LEGACY_TABLE, `${list}\n`)
    .replace(AREA_BANDS, `- **Area layanan:** ${SERVICE_AREA}. Gunungkidul tidak dilayani. ${ONGKIR_POLICY}\n`)
    .replace(ZONE_FLAT, `* ${ONGKIR_POLICY}`)
    .replace(/Sleman, Bantul, Kota Jogja, dan Kulonprogo/g, SERVICE_AREA)
    .replace(/✅ Sleman \| ✅ Bantul \| ✅ Kota Yogya \| ✅ Kulonprogo/g, `✅ ${SERVICE_AREA}. Gunungkidul tidak dilayani`)
    .replace(/bukan seluruh DIY/gi, `yaitu ${SERVICE_AREA}. Gunungkidul tidak dilayani`)
    .replace(/di seluruh wilayah DIY/gi, `di ${SERVICE_AREA}`)
    .replace(/Tidak ada radius gratis ongkir\.?/g, ONGKIR_POLICY)
    .replace(/\(tidak ada radius gratis\)/g, `(${ONGKIR_POLICY})`)
    .replace(/antar gratis/gi, 'ongkir dikonfirmasi saat booking');
}
