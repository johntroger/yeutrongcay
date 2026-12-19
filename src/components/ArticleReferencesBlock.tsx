import React from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { ArticleReference } from '../data/monetization/types.ts';

interface ArticleReferencesBlockProps {
  references?: ArticleReference[];
  isEn: boolean;
  className?: string;
}

export const ArticleReferencesBlock: React.FC<ArticleReferencesBlockProps> = ({
  references,
  isEn,
  className = '',
}) => {
  if (!references || references.length === 0) {
    return null;
  }

  return (
    <section
      id="references"
      className={`scroll-mt-16 lg:scroll-mt-32 rounded-2xl p-5 sm:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 ${className}`}
    >
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
        <BookOpen className="w-4 h-4" />
        <span>{isEn ? 'References & Legal / Scientific Sources' : 'Nguồn Tham Khảo & Căn Cứ Kiểm Chứng'}</span>
      </div>

      <ol className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-decimal pl-5">
        {references.map((ref, idx) => (
          <li key={idx} className="leading-relaxed">
            <span className="font-medium text-slate-900 dark:text-slate-100">{ref.title}</span>
            {ref.source && (
              <span className="text-slate-500 dark:text-slate-400"> — {ref.source}</span>
            )}
            {ref.publishedDate && (
              <span className="text-slate-400 dark:text-slate-500"> ({ref.publishedDate})</span>
            )}
            {ref.url && (
              <>
                {' '}
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 hover:underline font-medium"
                >
                  <span>{isEn ? 'Source' : 'Xem nguồn'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
};
