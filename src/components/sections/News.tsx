import { Reveal } from '../ui/Reveal';
import { StaggerGroup, StaggerItem } from '../ui/StaggerGrid';

const articles = [
  { title: 'GESOPS Commences Payment of Beneficiaries', tag: 'Announcement', cta: 'Read more', tint: 'text-brand-700' },
  { title: 'What Are Interim TPFA Benefits?', tag: 'Member Education', cta: 'Read more', tint: 'text-torch-600' },
  { title: '2021–2022 Regional Member Engagement Reports', tag: 'Report', cta: 'Download PDF', tint: 'text-navy-700' },
];

export function News() {
  return (
    <section id="news" className="bg-white py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-brand-700">[ Stay Informed ]</span>
            <h2 className="mt-4 font-display text-5xl font-bold tracking-tighter text-ink sm:text-6xl">Latest news &amp; reports</h2>
          </div>
          <a href="#" className="group flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:text-brand-700">
            View all news
            <svg className="h-4 w-4 transition-transform duration-150 ease-emil-out group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </Reveal>

        <StaggerGroup className="divide-y divide-gray-200 border-t-2 border-ink">
          {articles.map((article) => (
            <StaggerItem key={article.title} className="group flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div>
                <span className={`font-mono text-xs uppercase tracking-[0.1em] ${article.tint}`}>{article.tag}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink transition-colors duration-150 ease-emil-out group-hover:text-brand-700">
                  {article.title}
                </h3>
              </div>
              <a
                href="#"
                className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors duration-150 ease-emil-out hover:text-brand-700"
              >
                {article.cta}
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
