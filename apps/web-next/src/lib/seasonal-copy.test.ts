import { describe, expect, it } from 'vitest';
import { rewriteSeasonalCopy } from './seasonal-copy';

const legacy = `
- **Kasur Single (90x200 cm)**: Rp25.000 - Rp35.000 per hari
- **Kasur Double (120x200 cm)**: Rp35.000 - Rp50.000 per hari
- **Paket Lengkap (kasur + bantal + sprei)**: Mulai Rp40.000 per hari

- **Kota Yogyakarta:** Rp15.000 - Rp25.000
- **Sleman (luar Godean):** Rp20.000 - Rp30.000
- **Bantul:** Rp25.000 - Rp35.000
- **Kulonprogo:** Rp35.000 - Rp50.000
`;

describe('rewriteSeasonalCopy', () => {
  it('replaces legacy mattress ranges and area ongkir bands during promo', () => {
    const text = rewriteSeasonalCopy(legacy, new Date('2026-12-04T12:00:00+07:00'));
    expect(text).toContain('Rp35.000/hari (normal Rp40.000)');
    expect(text).toContain('Harga promo berlaku s/d 17 Des 2026');
    expect(text).toContain('Bantal Rp7.000');
    expect(text).toContain('Air Cooler Rp45.000');
    expect(text).toContain('Kursi plastik Rp3.900/pc (normal Rp4.500)');
    expect(text).toContain('kursi hotel Rp6.000/pc (normal Rp9.000)');
    expect(text).toContain('Tidak ada tarif ongkir per wilayah');
    expect(text).toContain('Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo');
    expect(text).toContain('Jemput tidak gratis');
    expect(text).not.toContain('Rp15.000 - Rp25.000');
    expect(text).not.toContain('Rp25.000 - Rp35.000 per hari');
  });

  it('uses high season package prices after 17 Dec 2026', () => {
    const text = rewriteSeasonalCopy('{{santi-price-list}}', new Date('2026-12-18T00:00:00+07:00'));
    expect(text).toContain('Rp40.000/hari');
    expect(text).toContain('Harga High Season Nataru 18 Des – 5 Jan');
    expect(text).not.toContain('normal Rp40.000');
    expect(text).toContain('Kursi plastik Rp4.500/pc');
    expect(text).not.toContain('normal Rp4.500');
    expect(text).toContain('kursi hotel Rp9.000/pc');
  });

  it('rewrites leftover service-area lists and free-delivery claims', () => {
    const text = rewriteSeasonalCopy(
      'Layanan antar jemput area Sleman, Bantul, Kota Jogja, dan Kulonprogo. ✅ Sleman | ✅ Bantul | ✅ Kota Yogya | ✅ Kulonprogo. Bukan seluruh DIY. Antar gratis. Tidak ada radius gratis ongkir.',
      new Date('2026-12-04T12:00:00+07:00'),
    );
    expect(text).toContain('area Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo');
    expect(text).toContain('✅ Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Gunungkidul tidak dilayani');
    expect(text).not.toContain('seluruh DIY');
    expect(text).not.toContain('antar gratis');
    expect(text).not.toContain('radius gratis');
    expect(text).toContain('Jemput tidak gratis');
  });
});
