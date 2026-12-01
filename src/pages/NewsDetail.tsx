import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from '@phosphor-icons/react';
import { PageHeader } from '../components/layout/PageHeader';
import { HelpStrip } from '../components/sections/HelpStrip';
import { Reveal } from '../components/ui/Reveal';
import { Container } from '../components/ui/Container';
import { useApiTable } from '../hooks/useApiTable';
import type { NewsArticleRow } from '../lib/cmsTypes';

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const state = useApiTable<NewsArticleRow>('news');

  if (state.status === 'loading') {
    return <PageHeader title="News" />;
  }
  if (state.status === 'error') {
    return <PageHeader title="Couldn't load this article" description="Please refresh, or try again shortly." />;
  }

  const article = state.data.find((a) => a.slug === slug);
  if (!article) {
    return (
      <>
        <PageHeader title="Article not found" description="This news article may have been moved or removed." />
        <div className="pb-20 pt-12 text-center">
          <Link to="/news" className="text-sm font-medium text-brand-700 hover:text-brand-800">Back to News</Link>
        </div>
      </>
    );
  }

  const paragraphs = (article.body ?? '').split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <>
      <PageHeader title={article.title} description={formatDate(article.published_date)} />
      <section className="bg-white pb-20 pt-12 lg:pb-28 lg:pt-14">
        <Container size="prose">
          <Reveal>
            <Link
              to="/news"
              className="group mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-[color,transform] duration-150 ease-emil-out hover:text-brand-700 active:scale-[0.97]"
            >
              <ArrowLeft size={16} weight="bold" className="transition-transform duration-150 ease-emil-out group-hover:-translate-x-0.5" />
              Back to News
            </Link>
            {paragraphs.length > 0 ? (
              <div className="space-y-5 border-t-2 border-ink pt-6">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-lg leading-relaxed text-gray-700">{p}</p>
                ))}
              </div>
            ) : (
              <p className="border-t-2 border-ink pt-6 text-base leading-relaxed text-gray-500">
                The full text of this article hasn&rsquo;t been published yet. Check back soon, or view the announcement on our{' '}
                <a href="https://www.gespensions.com.gh/news/" target="_blank" rel="noopener noreferrer" className="font-medium text-brand-700 hover:text-brand-800">
                  live news page
                </a>
                .
              </p>
            )}
          </Reveal>
        </Container>
      </section>
      <HelpStrip title="Have a question for the Scheme?" body="Our support team can answer your question or pass it on to the right person." />
    </>
  );
}
