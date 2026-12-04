import { z } from 'zod';

// ─── Landing Page Types ──────────────────────────────────────────────────────

const ThemeColorSchema = z.enum(["blue", "purple", "green", "cyan", "emerald", "indigo"]);
export type ThemeColor = z.infer<typeof ThemeColorSchema>;

const FAQItemSchema = z.object({
  question: z.string(),
  answer: z.string(),
});

const PriceCardSchema = z.object({
  name: z.string(),
  size: z.string(),
  price: z.string(),
  compareAt: z.string().optional(),
  /** Kunci katalog (`single-std-pkg`, `air-cooler`, `fan-standing`, …) agar harga ikut jadwal. */
  priceKey: z.string().optional(),
  daily: z.string(),
  note: z.string(),
  popular: z.boolean().optional(),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
  specs: z.array(z.string()).optional(),
  waText: z.string().optional(),
  badge: z.string().optional(),
});
export type PriceCardItem = z.infer<typeof PriceCardSchema>;

const BenefitSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});
export type BenefitItem = z.infer<typeof BenefitSchema>;

const AudienceItemSchema = z.object({
  icon: z.string(),
  title: z.string(),
  description: z.string(),
});
export type AudienceItem = z.infer<typeof AudienceItemSchema>;

const TestimonialItemSchema = z.object({
  name: z.string(),
  role: z.string(),
  quote: z.string(),
});
export type TestimonialItem = z.infer<typeof TestimonialItemSchema>;

const HeroActionSchema = z.object({
  type: z.enum(['link', 'wa']),
  label: z.string(),
  href: z.string().optional(),
  waText: z.string().optional(),
  waSource: z.string().optional(),
  variant: z.enum(['primary', 'ghost']).optional(),
});
export type HeroActionItem = z.infer<typeof HeroActionSchema>;

export const LandingPageConfigSchema = z.object({
  meta: z.object({
    title: z.string(),
    description: z.string(),
  }),
  hero: z.object({
    eyebrow: z.string().optional(),
    title: z.string(),
    subtitle: z.string(),
    badge: z.string().optional(),
    priceFrom: z.string().optional(),
    priceKey: z.string().optional(),
    priceUnit: z.string().optional(),
    highlightNote: z.string().optional(),
    features: z.array(z.object({ icon: z.string().optional(), text: z.string() })).optional(),
    actions: z.array(HeroActionSchema).optional(),
    badges: z.array(z.string()).optional(),
    phone: z.string().optional(),
    bgImage: z.string().optional(),
    bgImageAlt: z.string().optional(),
    bgImageMobile: z.string().optional(),
  }),
  color: ThemeColorSchema,
  tracking: z.object({
    productCategory: z.string().optional(),
    pageType: z.string().optional(),
    intent: z.string().optional(),
  }).optional(),
  benefits: z.array(BenefitSchema).optional(),
  priceSection: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    linkLabel: z.string().optional(),
    linkHref: z.string().optional(),
  }).optional(),
  priceCards: z.array(PriceCardSchema).optional(),
  audience: z.array(AudienceItemSchema).optional(),
  testimonials: z.array(TestimonialItemSchema).optional(),
  faqs: z.array(FAQItemSchema),
  cta: z.object({
    title: z.string(),
    description: z.string(),
    waText: z.string(),
    waSource: z.string(),
    secondaryLabel: z.string().optional(),
    secondaryHref: z.string().optional(),
  }),
  /** Extra content sections rendered between benefits and FAQ */
  sections: z.array(z.object({
    title: z.string(),
    content: z.string(), // HTML string
  })).optional(),
});

export type LandingPageConfig = z.infer<typeof LandingPageConfigSchema> & {
  /** English overrides for all text fields */
  en?: {
    meta?: { title?: string; description?: string };
    hero?: {
      eyebrow?: string;
      title?: string;
      subtitle?: string;
      badge?: string;
      priceFrom?: string;
      priceKey?: string;
      priceUnit?: string;
      highlightNote?: string;
      bgImage?: string;
      bgImageAlt?: string;
      bgImageMobile?: string;
      features?: { icon?: string; text?: string }[];
      actions?: {
        type?: 'link' | 'wa';
        label?: string;
        href?: string;
        waText?: string;
        waSource?: string;
        variant?: 'primary' | 'ghost';
      }[];
      badges?: string[];
      phone?: string;
    };
    benefits?: { icon?: string; title?: string; description?: string }[];
    priceCards?: {
      name?: string;
      size?: string;
      price?: string;
      compareAt?: string;
      priceKey?: string;
      daily?: string;
      note?: string;
      popular?: boolean;
      image?: string;
      imageAlt?: string;
      specs?: string[];
      waText?: string;
      badge?: string;
    }[];
    priceSection?: { title?: string; subtitle?: string; linkLabel?: string };
    audience?: { icon?: string; title?: string; description?: string }[];
    testimonials?: { name?: string; role?: string; quote?: string }[];
    faqs?: { question?: string; answer?: string }[];
    cta?: { title?: string; description?: string; secondaryLabel?: string; waText?: string; waSource?: string };
    sections?: { title?: string; content?: string }[];
  };
};
