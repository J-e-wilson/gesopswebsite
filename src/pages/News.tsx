import { Link } from 'react-router-dom';
import { CaretRight } from '@phosphor-icons/react';
import { PageHeader } from '../components/layout/PageHeader';
import { StaggerGroup, StaggerItem } from '../components/ui/StaggerGrid';
import { DataBoundary } from '../components/ui/DataBoundary';
import { DocumentListSkeleton } from '../components/ui/Skeleton';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { NewsArticleRow } from '../lib/cmsTypes';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function News() {
  const state = useApiTable<NewsArticleRow>('news');

  return (
    <>
      <PageHeader title="News" description="Announcements, scheme updates, and regulatory news from GESOPS." />
      <section className="bg-white py-20 lg:py-28">
        <Container size="list">
          <DataBoundary state={state} loading={<DocumentListSkeleton />}>
            {(articles) => (
              <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
                {articles.map((article) => {
                  const rowClasses =
                    'group flex flex-col gap-1 py-6 transition-transform duration-150 ease-emil-out active:scale-[0.99] sm:flex-row sm:items-baseline sm:justify-between sm:gap-8';
                  const inner = (
                    <>
                      <h2 className="font-display text-lg font-semibold text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">{article.title}</h2>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-gray-500">
                        {formatDate(article.published_date)}
                        <CaretRight
                          size={12}
                          weight="bold"
                          aria-hidden="true"
                          className="text-gray-300 transition-[color,transform] duration-150 ease-emil-out group-hover:translate-x-0.5 group-hover:text-brand-700"
                        />
                      </span>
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
    </>
  );
}
