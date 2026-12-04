import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { type BlogPost as MarkdownPost } from '@/types/blog';
import { getNotionPost, getNotionPosts, type NotionPost } from '@/lib/notion';
import { remark } from 'remark';
import html from 'remark-html';
import { getTranslatedAuthor } from '@/utils/author';
import { cache } from 'react';
import { localizedSiteUrl } from '@/lib/site-url';
import { config } from '@/data/config';
import { rewriteSeasonalCopy } from '@/lib/seasonal-copy';

export const dynamicParams = true;
export const revalidate = 3600;
const BUILD_PRERENDERED_LOCAL_POSTS_PER_LOCALE = 40;
const BUILD_PRERENDERED_NOTION_POSTS_PER_LOCALE = 40;

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

interface ArticlePost {
  slug: string;
  title: string;
  description: string;
  date?: Date;
  author: string;
  image: string;
  tags: string[];
  content: string;
}

function normalizePost(post: NotionPost | MarkdownPost | null | undefined): ArticlePost | null {
  if (!post) return null;
  if ('frontmatter' in post) {
    return {
      slug: post.slug,
      title: rewriteSeasonalCopy(post.frontmatter.title),
      description: rewriteSeasonalCopy(post.frontmatter.description),
      date: post.frontmatter.pubDate,
      author: post.frontmatter.author || 'Santi Living',
      image: post.frontmatter.image || 'https://santiliving.com/logo.png',
      tags: post.frontmatter.tags || [],
      content: rewriteSeasonalCopy(post.content || ''),
    };
  }
  return {
    slug: post.slug,
    title: rewriteSeasonalCopy(post.title),
    description: rewriteSeasonalCopy(post.description),
    date: post.date ? new Date(post.date) : undefined,
    author: 'Santi Living',
    image: post.image || post.featuredImage || 'https://santiliving.com/logo.png',
    tags: post.category ? [post.category] : [],
    content: rewriteSeasonalCopy(post.content || ''),
  };
}

const getRawArticlePost = cache(async (slug: string, locale: string) => {
  // Notion CMS is the source of truth for managed articles.
  // Fall back to local repository markdown when not in Notion.
  return (await getNotionPost(slug)) || getPostBySlug(slug, locale);
});

function rewriteWhatsappLinks(htmlContent: string, slug: string, locale: string): string {
  return htmlContent.replace(/href="https:\/\/wa\.me\/(\d+)(\?[^"]*)?"/g, (match, phone: string, query = '') => {
    try {
      const sourceUrl = new URL(`https://wa.me/${phone}${query}`);
      const params = new URLSearchParams({
        to: phone,
        cta_source: 'blog_cta',
        landing_page: `${locale === 'en' ? '/en' : ''}/artikel/${slug}`,
        source: 'blog',
        medium: 'organic',
        campaign: slug,
      });
      const text = sourceUrl.searchParams.get('text');
      if (text) {
        params.set('text', text);
      }

      return `href="/api/wa?${params.toString()}"`;
    } catch {
      return match;
    }
  });
}

export async function generateStaticParams() {
  const locales = ['id', 'en'];
  const notionPosts = [...(await getNotionPosts())]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, BUILD_PRERENDERED_NOTION_POSTS_PER_LOCALE);
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    const posts = [...getAllPosts(locale)]
      .sort((a, b) => b.frontmatter.pubDate.getTime() - a.frontmatter.pubDate.getTime())
      .slice(0, BUILD_PRERENDERED_LOCAL_POSTS_PER_LOCALE);
    const allSlugs = new Set<string>();
    posts.forEach(p => allSlugs.add(p.slug));
    notionPosts.forEach(p => allSlugs.add(p.slug));

    for (const slug of allSlugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const rawPost = await getRawArticlePost(slug, locale);
  const post = normalizePost(rawPost);
  if (!post) return { title: locale === 'en' ? 'Article Not Found' : 'Artikel Tidak Ditemukan' };

  const url = `https://santiliving.com/${locale}/artikel/${slug}`;
  const image = post.image;
  const title = post.title;
  const description = post.description;

  return {
    title: title,
    description: description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: title,
      description: description,
      url,
      type: 'article',
      publishedTime: post.date?.toISOString(),
      authors: [getTranslatedAuthor(post.author, locale)],
      images: [
        {
          url: image,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [image],
    },
    // ponytail: noindex english programmatic posts to protect domain from scaled content penalties.
    robots:
      locale === 'en' && Boolean(rawPost && 'frontmatter' in rawPost)
        ? {
            index: false,
            follow: true,
          }
        : {
            index: true,
            follow: true,
          },
  };
}

export default async function ArtikelSlugPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const rawPost = await getRawArticlePost(slug, locale);
  const post = normalizePost(rawPost);
  if (!post) notFound();

  const content = post.content || '';
  const processedContent = await remark().use(html).process(content);
  const htmlContent = rewriteWhatsappLinks(processedContent.toString(), slug, locale);

  const title = post.title;
  const description = post.description;
  const author = getTranslatedAuthor(post.author, locale);
  const pubDate = post.date;
  const image = post.image;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "author": {
      "@type": "Person",
      "name": author
    },
    "datePublished": pubDate?.toISOString(),
    "image": image,
    "publisher": {
      "@type": "Organization",
      "name": "Santi Living",
      "logo": {
        "@type": "ImageObject",
        "url": "https://santiliving.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://santiliving.com/${locale}/artikel/${slug}`
    }
  };

  return (
    <main style={{ paddingTop: '70px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article style={{ padding: 'var(--space-10) 0' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <header style={{ marginBottom: 'var(--space-8)' }}>
            <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-3)' }}>
              {title}
            </h1>
            <div style={{ display: 'flex', gap: 'var(--space-3)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>
              <span>
                {pubDate?.toLocaleDateString(locale === 'en' ? 'en-US' : 'id-ID', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span>• {author}</span>
            </div>
            {post.tags && post.tags.length > 0 && (
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginTop: 'var(--space-3)' }}>
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: 'var(--font-size-xs)',
                      background: 'var(--color-primary-light)',
                      padding: '2px var(--space-3)',
                      borderRadius: 'var(--radius-full)',
                      color: 'var(--color-primary)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {post.description && (
            <aside
              aria-label={locale === 'en' ? 'Quick Summary' : 'Ringkasan Cepat'}
              style={{
                marginBottom: 'var(--space-8)',
                padding: 'var(--space-5) var(--space-6)',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderLeft: '4px solid var(--color-primary)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-2)',
                  fontSize: 'var(--font-size-xs)',
                  fontWeight: 'var(--font-weight-bold)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--color-primary)',
                  marginBottom: 'var(--space-2)',
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span>{locale === 'en' ? 'Quick Answer / Summary' : 'Ringkasan Jawaban'}</span>
              </div>
              <p
                style={{
                  fontSize: 'var(--font-size-base)',
                  lineHeight: 'var(--line-height-relaxed)',
                  color: 'var(--color-text)',
                  fontWeight: 'var(--font-weight-medium)',
                  margin: 0,
                }}
              >
                {post.description}
              </p>
            </aside>
          )}

          {post.image && !post.image.includes('logo.png') && (
            <div style={{ marginBottom: 'var(--space-8)', overflow: 'hidden', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)' }}>
              <img
                src={post.image}
                alt={title}
                style={{
                  width: '100%',
                  height: 'auto',
                  maxHeight: '450px',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>
          )}

          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
            style={{
              lineHeight: 1.8,
              color: 'var(--color-text-secondary)',
            }}
          />

          <section
            aria-label={locale === 'en' ? 'Rental Consultation & Pricing' : 'Konsultasi & Harga Sewa'}
            style={{
              marginTop: 'var(--space-10)',
              padding: 'var(--space-6)',
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-sm)',
              textAlign: 'center',
            }}
          >
            <h2
              style={{
                fontSize: 'var(--font-size-xl)',
                fontWeight: 'var(--font-weight-bold)',
                marginBottom: 'var(--space-2)',
                color: 'var(--color-text)',
              }}
            >
              {locale === 'en' ? 'Need Mattress Rental in Jogja?' : 'Butuh Sewa Kasur di Jogja?'}
            </h2>
            <p
              style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-secondary)',
                marginBottom: 'var(--space-6)',
                maxWidth: '520px',
                marginLeft: 'auto',
                marginRight: 'auto',
                lineHeight: 'var(--line-height-relaxed)',
              }}
            >
              {locale === 'en'
                ? 'Get clean, comfortable mattresses delivered to your door in Yogyakarta. Calculate your cost or chat directly with our team.'
                : 'Santi Living menyediakan kasur bersih, wangi, dan steril siap antar ke Kota Yogyakarta, Sleman, Bantul, dan Kulon Progo.'}
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 'var(--space-3)',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <a
                href={localizedSiteUrl('/#calculator', locale)}
                className="btn btn-primary"
                style={{ textDecoration: 'none' }}
              >
                {locale === 'en' ? 'Mattress Rental Calculator' : 'Kalkulator Sewa Kasur'}
              </a>
              <a
                href={localizedSiteUrl('/harga-sewa-kasur', locale)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '42px',
                  padding: 'var(--space-2) var(--space-4)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-text)',
                  textDecoration: 'none',
                }}
              >
                {locale === 'en' ? 'Full Price Catalog' : 'Katalog Harga Lengkap'}
              </a>
              <a
                href={config.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ textDecoration: 'none' }}
              >
                {locale === 'en' ? 'WhatsApp Consultation' : 'Konsultasi WhatsApp'}
              </a>
            </div>
          </section>
        </div>
      </article>

      <style>{`
        .prose h2 { font-size: var(--font-size-xl); margin-top: var(--space-8); margin-bottom: var(--space-4); color: var(--color-text); }
        .prose h3 { font-size: var(--font-size-lg); margin-top: var(--space-6); margin-bottom: var(--space-3); color: var(--color-text); }
        .prose p { margin-bottom: var(--space-4); }
        .prose ul, .prose ol { padding-left: var(--space-6); margin-bottom: var(--space-4); }
        .prose li { margin-bottom: var(--space-2); }
        .prose a { color: var(--color-primary); text-decoration: underline; }
        .prose strong { color: var(--color-text); font-weight: var(--font-weight-semibold); }
        .prose blockquote { border-left: 3px solid var(--color-primary); padding-left: var(--space-4); margin: var(--space-4) 0; color: var(--color-text-muted); font-style: italic; }
      `}</style>
    </main>
  );
}
