import { PenLine } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Tag } from '@/components/ui/Tag';
import { ARTICLES, PROFILE } from '@/data/portfolio';
import type { Article } from '@/types';
import { accentText } from '@/theme/accent';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '@/utils/styles';

function ArticleCard({ article }: { article: Article }) {
  return (
    <a
      href={article.href}
      target="_blank"
      rel="noreferrer noopener"
      className={cn(
        'group block border-b border-hairline px-5 py-5 transition-colors last:border-b-0 hover:bg-[#0f1620]',
        FOCUS_RING
      )}
    >
      <div className="mb-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-text-muted">
        <Tag label={article.tag} dot={article.accent} />
        {article.date && <span>{article.date}</span>}
        <span className={cn('ml-auto', accentText[article.accent])}>read ↗</span>
      </div>
      <h3 className="mb-1.5 text-[15px] font-medium text-text-primary group-hover:text-white">
        {article.title}
      </h3>
      <p className="text-[13.5px] leading-relaxed text-text-secondary">{article.summary}</p>
    </a>
  );
}

/** Writing / published articles, rendered as a feed of log entries. */
export default function Writing() {
  const hasArticles = ARTICLES.length > 0;

  return (
    <section id="writing" aria-labelledby="writing-title" className="border-t border-hairline py-14">
      <Reveal>
        <SectionHeading icon={PenLine} title="WRITING" note="published notes & articles" />
        <p className="mb-8 max-w-xl text-sm text-text-secondary">
          Notes on backend engineering, data pipelines, and automation — published on Medium.
        </p>

        <div className="max-w-2xl overflow-hidden rounded-xl border border-panel-border">
          {hasArticles ? (
            <ul>
              {ARTICLES.map((article) => (
                <li key={article.href}>
                  <ArticleCard article={article} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-5 py-6 font-mono text-[12px] text-text-muted">
              <p>// article feed connects here</p>
              {PROFILE.mediumUrl ? (
                <a
                  href={PROFILE.mediumUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={cn(
                    'mt-2 inline-block text-python-blue hover:text-text-primary',
                    FOCUS_RING
                  )}
                >
                  view Medium profile ↗
                </a>
              ) : (
                <p className="mt-1 text-panel-border">awaiting feed configuration</p>
              )}
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
