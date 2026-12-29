import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { MarketingLayout } from '../../components/marketing/MarketingLayout';
import {
  ArticleCard,
  CategoryFilter,
  PageHero,
  SearchInput,
} from '../../components/marketing/MarketingUI';
import { BLOG_ARTICLES } from '../../data/resourcesData';

const CATEGORIES = ['All', 'Engineering', 'Design System', 'Security'];

export const BlogPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [copiedUrl, setCopiedUrl] = useState(false);

  const activeArticle = slug ? BLOG_ARTICLES.find((a) => a.slug === slug) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((a) => {
      const catOk = category === 'All' || a.category === category;
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  if (slug && activeArticle) {
    const related = BLOG_ARTICLES.filter((a) => a.slug !== activeArticle.slug).slice(0, 2);
    const handleShareCopy = async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedUrl(true);
        window.setTimeout(() => setCopiedUrl(false), 1600);
      } catch {
        setCopiedUrl(false);
      }
    };

    return (
      <MarketingLayout
        title={activeArticle.title}
        description={activeArticle.excerpt}
        path={`/blog/${activeArticle.slug}`}
      >
        <PageHero
          eyebrow={`${activeArticle.category} · Editorial Draft`}
          title={activeArticle.title}
          description={`${activeArticle.author} · ${activeArticle.date} · ${activeArticle.readTime}`}
          breadcrumbs={[
            { label: 'Resources' },
            { label: 'Blog', to: '/blog' },
            { label: activeArticle.category },
          ]}
          actions={
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-porcelain border border-ink/12 text-[13.5px] font-medium text-ink hover:border-ink/25 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Articles</span>
              </Link>
              <button
                type="button"
                onClick={handleShareCopy}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-alabaster border border-ink/12 text-[13.5px] font-medium text-ink hover:border-ink/25 transition-colors"
              >
                {copiedUrl ? <Check className="w-4 h-4 text-jade" /> : <Copy className="w-4 h-4" />}
                <span>{copiedUrl ? 'Link Copied' : 'Copy Link'}</span>
              </button>
            </div>
          }
        />

        <section className="py-16 sm:py-24 px-4 sm:px-8 bg-alabaster">
          <div className="mx-auto max-w-[780px] space-y-6">
            <div className="rounded-[28px] bg-porcelain border border-ink/[0.09] p-6 sm:p-10 shadow-paper space-y-5 text-[16px] leading-[1.75] text-ink/90">
              {activeArticle.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {related.length > 0 && (
              <div className="pt-8">
                <h2 className="font-display font-semibold text-[22px] text-ink mb-4">
                  Related drafts
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {related.map((r) => (
                    <ArticleCard
                      key={r.slug}
                      category={r.category}
                      title={r.title}
                      excerpt={r.excerpt}
                      meta={`${r.date} · ${r.readTime}`}
                      to={`/blog/${r.slug}`}
                      badge="Draft"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </MarketingLayout>
    );
  }

  const featured = BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0];

  return (
    <MarketingLayout
      title="Blog"
      description="ElvorynAi engineering, design system, and security notes. Initial articles are clearly marked as editorial drafts pending review."
      path="/blog"
    >
      <PageHero
        eyebrow="Resources · Blog"
        title="Engineering notes &"
        accent="product drafts."
        description="Articles below are initial editorial drafts prepared for review, grounded directly in ElvorynAi's actual architecture, design tokens, and security headers."
        breadcrumbs={[{ label: 'Resources' }, { label: 'Blog' }]}
      />

      <section className="py-14 sm:py-20 px-4 sm:px-8 bg-alabaster">
        <div className="mx-auto max-w-[1260px] space-y-10">
          {featured && !query && category === 'All' && (
            <Link
              to={`/blog/${featured.slug}`}
              className="group block rounded-[28px] bg-porcelain border border-ink/[0.09] p-7 sm:p-10 shadow-paper hover:border-cobalt/35 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt-deep text-[11px] font-semibold">
                  Featured
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-vermilion-soft text-vermilion-text text-[11px] font-semibold">
                  Editorial Draft
                </span>
                <span className="text-[12px] text-graphite ml-1">
                  {featured.date} · {featured.readTime}
                </span>
              </div>
              <h2 className="font-display font-semibold text-[26px] sm:text-[34px] text-ink leading-tight group-hover:text-cobalt-deep transition-colors max-w-[26ch]">
                {featured.title}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-graphite max-w-[65ch]">
                {featured.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink group-hover:text-cobalt-deep">
                Read draft
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          )}

          <div className="flex flex-col gap-5">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search articles..."
              label="Search blog articles"
            />
            <CategoryFilter
              options={CATEGORIES}
              active={category}
              onSelect={setCategory}
              label="Blog categories"
            />
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[24px] bg-porcelain border border-ink/[0.09] p-12 text-center shadow-paper">
              <h2 className="font-display font-semibold text-[20px] text-ink">No matching articles</h2>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
                className="mt-4 h-10 px-5 rounded-full bg-ink text-porcelain text-[13.5px] font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {filtered.map((a) => (
                <ArticleCard
                  key={a.slug}
                  category={a.category}
                  title={a.title}
                  excerpt={a.excerpt}
                  meta={`${a.date} · ${a.readTime}`}
                  to={`/blog/${a.slug}`}
                  badge="Draft"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </MarketingLayout>
  );
};
