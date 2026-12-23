import React, { useEffect, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { stripExifCleanWebp } from '../../utils/watermark.ts';
import { tx } from '../../utils/localeUtils.ts';
import { FOCUS, MUTED } from '../calendar/shared.tsx';

export const MAX_PHOTOS = 3;

/** Chọn tối đa 3 ảnh. Ảnh được xóa vị trí GPS ngay trên máy, chưa gửi đi đâu ở bước này */
export const PhotoPicker: React.FC<{ files: File[]; onChange: (files: File[]) => void; hint?: string }> = ({ files, onChange, hint }) => {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    const next = files.map((f) => URL.createObjectURL(f));
    setUrls(next);
    return () => next.forEach((u) => URL.revokeObjectURL(u));
  }, [files]);

  const add = async (picked: File[]) => {
    setError('');
    setBusy(true);
    const ready: File[] = [];
    for (const file of picked.slice(0, MAX_PHOTOS - files.length)) {
      try {
        ready.push(await stripExifCleanWebp(file, 1280, 0.86));
      } catch {
        setError(tx({ vi: `Không mở được ảnh ${file.name}. Hãy thử ảnh JPG hoặc PNG.`, en: `Could not open ${file.name}. Try a JPG or PNG photo.`, zh: `无法打开 ${file.name}，请使用 JPG 或 PNG 照片。` }));
      }
    }
    if (picked.length > MAX_PHOTOS - files.length) setError(tx({ vi: 'Tối đa 3 ảnh.', en: 'Up to 3 photos.', zh: '最多 3 张照片。' }));
    onChange([...files, ...ready]);
    setBusy(false);
  };

  return (
    <div className="space-y-2">
      <ul className="flex flex-wrap gap-3">
        {urls.map((url, i) => (
          <li key={url} className="relative">
            <img src={url} alt={tx({ vi: `Ảnh cây ${i + 1}`, en: `Plant photo ${i + 1}`, zh: `植物照片 ${i + 1}` })} className="h-24 w-24 rounded-2xl object-cover" />
            <button
              type="button"
              onClick={() => onChange(files.filter((_, n) => n !== i))}
              aria-label={tx({ vi: `Bỏ ảnh ${i + 1}`, en: `Remove photo ${i + 1}`, zh: `移除照片 ${i + 1}` })}
              className={`absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full bg-forest-900 text-white ring-2 ring-white dark:ring-charcoal-800 ${FOCUS}`}
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </li>
        ))}
        {files.length < MAX_PHOTOS && (
          <li>
            <label className="flex h-24 min-w-24 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-forest-900/25 px-3 text-sm font-bold text-forest-900 hover:bg-forest-50 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-herbal-600 dark:border-white/25 dark:text-cream-100 dark:hover:bg-white/5">
              <ImagePlus className="h-6 w-6" aria-hidden />
              {busy ? tx({ vi: 'Đang mở ảnh', en: 'Opening', zh: '正在打开' }) : tx({ vi: 'Thêm ảnh', en: 'Add photo', zh: '添加照片' })}
              <input
                type="file"
                accept="image/*"
                multiple
                className="sr-only"
                onChange={(e) => {
                  const picked = [...(e.target.files ?? [])];
                  e.target.value = '';
                  if (picked.length) void add(picked);
                }}
              />
            </label>
          </li>
        )}
      </ul>
      {hint && <p className={`text-sm leading-relaxed ${MUTED}`}>{hint}</p>}
      {error && <p role="alert" className="text-base font-semibold text-red-700 dark:text-red-300">{error}</p>}
    </div>
  );
};
