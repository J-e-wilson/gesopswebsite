import { Link } from 'react-router-dom';
import { CaretRight, ArrowUpRight } from '@phosphor-icons/react';
import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { DataBoundary } from '../components/ui/DataBoundary';
import { DocumentListSkeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { NewsArticleRow } from '../lib/cmsTypes';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

/**
 * The line under each title: the CMS summary when staff have written one,
 * otherwise the opening of the article's own body. Never invented copy, so an
 * article with neither simply shows its title and date.
 */
function excerptFor(article: NewsArticleRow): string | null {
  if (article.summary?.trim()) return article.summary.trim();
  const first = (article.body ?? '').split(/\n{2,}/).map((p) => p.trim()).find(Boolean);
  if (!first) return null;
  if (first.length <= 180) return first;
  return first.slice(0, 180).replace(/\s+\S*$/, '') + '…';
}

export default function News() {
  const state = useApiTable<NewsArticleRow>('news');

  return (
    <>
      <PageHeader title="News" description="Announcements, scheme updates, and regulatory news from GESOPS." />
      <section className="bg-white pb-20 pt-14 lg:pb-28 lg:pt-16">
        <Container size="list">
          <DataBoundary state={state} loading={<DocumentListSkeleton />}>
            {(articles) => (
              <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
                {articles.map((article) => {
                  const excerpt = excerptFor(article);
                  const external = Boolean(article.external_url);
                  const Arrow = external ? ArrowUpRight : CaretRight;
                  const rowClasses = 'group block py-6 transition-transform duration-150 ease-emil-out active:scale-[0.99]';
                  const inner = (
                    <>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                        <h2 className="text-pretty font-display text-lg font-semibold text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
                          {article.title}
                        </h2>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-gray-500">
                          {formatDate(article.published_date)}
                          <Arrow
                            size={12}
                            weight="bold"
                            aria-hidden="true"
                            className={`text-gray-400 transition-[color,transform] duration-150 ease-emil-out group-hover:text-brand-700 ${external ? 'group-hover:-translate-y-0.5 group-hover:translate-x-0.5' : 'group-hover:translate-x-0.5'}`}
                          />
                        </span>
                      </div>
                      {excerpt && <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-gray-700">{excerpt}</p>}
                      {external && <span className="sr-only"> (opens the full announcement on the GESOPS live site)</span>}
                    </>
                  );
                  return (
                    <StaggerItem key={article.id}>
                      {article.external_url ? (
                        <a href={article.external_url} target="_blank" rel="noopener noreferrer" className={rowClasses}>
                          {inner}
                        </a>
                      ) : (
                        <Link to={`/news/${article.slug}`} className={rowClasses}>
                          {inner}
                        </Link>
                      )}
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            )}
          </DataBoundary>
        </Container>
      </section>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
