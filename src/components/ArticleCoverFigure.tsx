import React from 'react';

interface ArticleCoverFigureProps {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
  license?: string;
  isEn: boolean;
  className?: string;
  imgClassName?: string;
}

export const ArticleCoverFigure: React.FC<ArticleCoverFigureProps> = ({
  src,
  alt,
  caption,
  credit,
  license,
  isEn,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}) => {
  const hasMeta = Boolean(caption || credit || license);

  return (
    <figure className={className}>
      <img
        src={src}
        alt={alt}
        className={imgClassName}
        loading="eager"
      />
      {hasMeta && (
        <figcaption className="px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/80 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
          {caption ? <span className="italic">{caption}</span> : <span />}
          {(credit || license) && (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {credit ? `${isEn ? 'Photo' : 'Nguồn ảnh'}: ${credit}` : ''}
              {credit && license ? ' · ' : ''}
              {license ? `${isEn ? 'License' : 'Bản quyền'}: ${license}` : ''}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
