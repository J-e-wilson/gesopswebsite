import { Link } from 'react-router-dom';
import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';
import { Skeleton } from '../ui/Skeleton';
import { Container } from '../ui/Container';
import { useApiTable } from '../../hooks/useApiTable';
import type { NewsArticleRow } from '../../lib/cmsTypes';

const TINTS = ['text-brand-700', 'text-torch-600', 'text-navy-700'];

export function News() {
  const state = useApiTable<NewsArticleRow>('news');
  const latest = state.status === 'ready' ? state.data.slice(0, 3) : [];

  return (
    <section id="news" className="relative overflow-hidden py-28 lg:py-36">
      <div
        className="pointer-events-none absolute left-0 top-1/4 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-torch-50 blur-[130px]"
        aria-hidden="true"
      />
      <Container size="wide">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">Latest news &amp; reports</h2>
          </div>
          <Link to="/news" className="group flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:text-brand-700">
            View all news
            <svg className="h-4 w-4 transition-transform duration-150 ease-emil-out group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </Reveal>

        {state.status === 'loading' ? (
          <div className="space-y-8 border-t-2 border-ink pt-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between gap-8">
                <div className="w-full space-y-2">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-5 w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
            {latest.map((article, i) => {
              const rowClasses = 'group flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8';
              const cta = (
                <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
                  Read more
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              );
              const heading = (
                <div>
                  <span className={`font-mono text-xs uppercase tracking-[0.1em] ${TINTS[i % TINTS.length]}`}>{article.tag}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
                    {article.title}
                  </h3>
                </div>
              );
              return (
                <StaggerItem key={article.id}>
                  {article.external_url ? (
                    <a href={article.external_url} target="_blank" rel="noopener noreferrer" className={rowClasses}>
                      {heading}
                      {cta}
                    </a>
                  ) : (
                    <Link to={`/news/${article.slug}`} className={rowClasses}>
                      {heading}
                      {cta}
                    </Link>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        )}
      </Container>
    </section>
  );
}
