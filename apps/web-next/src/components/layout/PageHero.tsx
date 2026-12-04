import Image from 'next/image';

interface PageHeroProps {
  title: string;
  subtitle: string;
  badge?: string;
  eyebrow?: string;
  bgImage?: string;
  bgImageAlt?: string;
}

export function PageHero({
  title,
  subtitle,
  badge,
  eyebrow = 'Santi Living / Yogyakarta',
  bgImage,
  bgImageAlt,
}: PageHeroProps) {
  return (
    <section
      className="relative overflow-hidden bg-[#261a14] py-16 text-white md:py-24"
      aria-labelledby="page-hero-title"
    >
      {bgImage ? (
        <>
          <div className="absolute inset-0 z-0">
            <Image
              src={bgImage}
              alt={bgImageAlt || `${title} — Santi Living Yogyakarta`}
              fill
              priority
              sizes="100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'linear-gradient(96deg, rgb(23 16 12 / 92%) 0%, rgb(38 26 20 / 78%) 55%, rgb(58 41 31 / 52%) 100%), linear-gradient(to top, rgb(23 16 12 / 48%), transparent 60%)',
            }}
          />
        </>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 82% 18%, rgb(49 90 73 / 35%), transparent 28rem), linear-gradient(125deg, #261a14 0%, #34241c 100%)',
          }}
        />
      )}

      <div className="container relative z-10 text-center">
        <p className="lp-eyebrow justify-center" data-reveal="up">
          {badge || eyebrow}
        </p>
        <h1
          id="page-hero-title"
          className="lp-serif mx-auto mb-4 max-w-3xl text-3xl font-bold tracking-[-0.045em] text-[#fff9f0] md:text-5xl"
          style={{ lineHeight: 1.04 }}
          data-reveal="up"
          data-reveal-delay="45"
        >
          {title}
        </h1>
        <p
          className="mx-auto m-0 max-w-2xl text-base leading-relaxed text-[#fff9f0]/80 md:text-lg"
          data-reveal="up"
          data-reveal-delay="90"
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
}
