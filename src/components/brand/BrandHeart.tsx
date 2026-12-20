import React, { useId } from 'react';

/**
 * Trái tim âm dương đỏ - xanh, biểu tượng riêng của Yêu Trồng Cây.
 * Dựng từ hình vuông xoay 45° + hai thùy bán kính 8; đường chia là hai cung bán kính 8
 * (tâm tại trung điểm hai cạnh đối nhau), nên hai nửa trùng khít khi lật ngược 180°.
 *
 * variant="muted": trái tim xám, dùng cho trạng thái chưa chọn (ví dụ ô chấm tim).
 */
export type BrandHeartProps = {
  className?: string;
  variant?: 'brand' | 'muted';
  title?: string;
};

const HEART = 'M16 26.97L4.69 15.66A8 8 0 0 1 16 4.35A8 8 0 0 1 27.31 15.66Z';
const DIVIDER = 'M16 4.35A8 8 0 0 0 16 15.66A8 8 0 0 1 16 26.97';

export const BrandHeart: React.FC<BrandHeartProps> = ({ className = 'w-4 h-4', variant = 'brand', title }) => {
  const clipId = `ytc-heart-${useId().replace(/:/g, '')}`;
  const muted = variant === 'muted';
  return (
    <svg
      viewBox="0 2 32 26"
      className={`shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <defs>
        <clipPath id={clipId}>
          <path d={HEART} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="32" height="30" className={muted ? 'fill-gray-300 dark:fill-charcoal-700' : undefined} fill={muted ? undefined : '#6cbf3f'} />
        <path d={`${DIVIDER}L0 30V0H16Z`} className={muted ? 'fill-gray-200 dark:fill-charcoal-800' : undefined} fill={muted ? undefined : '#e53935'} />
        <path d={DIVIDER} fill="none" stroke="#ffffff" strokeWidth="0.8" />
      </g>
    </svg>
  );
};

export default BrandHeart;
