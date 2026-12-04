# Spesifikasi JSON-LD Schema: Product & AggregateOffer Katalog Kursi Acara Jogja

Dokumen perancangan terstruktur resmi untuk money page `https://santiliving.com/id/sewa-kursi-acara`.
Tujuan: Menginjeksikan entitas harga sewa kursi transparan (promo kursi plastik Rp 3.900, normal Rp 4.500) ke Knowledge Graph Google dan mesin penjawab AI (ChatGPT/Perplexity/Google SGE).

---

## 1. Schema JSON-LD (Product + AggregateOffer)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Layanan Sewa Kursi Acara Jogja — Santi Living",
  "description": "Persewaan kursi acara di Yogyakarta: kursi plastik hajatan warga promo Rp 3.900 (normal Rp 4.500), kursi lipat seminar promo Rp 5.000 (normal Rp 8.000), dan kursi hotel rapat dinas promo Rp 6.000 (normal Rp 9.000) per unit/hari. Siap antar dari workshop Jl. Godean KM 10 ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo. Gunungkidul tidak dilayani. Jemput tidak gratis.",
  "image": [
    "https://files.catbox.moe/ogww4f.jpg"
  ],
  "brand": {
    "@type": "Brand",
    "name": "Santi Living"
  },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "IDR",
    "lowPrice": "3900",
    "highPrice": "9000",
    "offerCount": "3",
    "offers": [
      {
        "@type": "Offer",
        "name": "Sewa Kursi Plastik Acara Jogja",
        "price": "3900",
        "priceCurrency": "IDR",
        "priceValidUntil": "2026-12-17",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/UsedCondition",
        "url": "https://santiliving.com/id/sewa-kursi-acara"
      },
      {
        "@type": "Offer",
        "name": "Sewa Kursi Lipat Seminar Jogja",
        "price": "5000",
        "priceCurrency": "IDR",
        "priceValidUntil": "2026-12-17",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/UsedCondition",
        "url": "https://santiliving.com/id/sewa-kursi-acara"
      },
      {
        "@type": "Offer",
        "name": "Sewa Kursi Hotel VIP Rapat Jogja",
        "price": "6000",
        "priceCurrency": "IDR",
        "priceValidUntil": "2026-12-17",
        "availability": "https://schema.org/InStock",
        "itemCondition": "https://schema.org/UsedCondition",
        "url": "https://santiliving.com/id/sewa-kursi-acara"
      }
    ]
  }
}
```

---

## 2. Checklist Kepatuhan & Eksekusi
- [x] Schema menggunakan JSON-LD sesuai standar Google Search Central.
- [x] Harga promo s/d 17 Des 2026: kursi plastik Rp 3.900 (normal Rp 4.500), kursi lipat Rp 5.000 (normal Rp 8.000), kursi hotel Rp 6.000 (normal Rp 9.000).
- [x] Sesuai guardrail Don Santo: implementasi kode Next.js didelegasikan ke OMP (`omp -p "..."`) saat sprint kode aplikasi berlangsung.
