/** Cách ghi những gì người dùng đang xem trên một trang, để gửi cho AI viết báo cáo */
import type { ReportFacts } from '../../engines/report/deepReport.ts';
import { tx } from '../../utils/localeUtils.ts';

/** edited: true là số người dùng nhập, false là số mẫu của trang, bỏ trống khi không cần phân biệt */
export function fact(label: string, value: string, edited?: boolean): string {
  const origin =
    edited === undefined
      ? ''
      : edited
        ? tx({ vi: ' (người dùng nhập)', en: ' (entered by the user)', zh: '（用户输入）' })
        : tx({ vi: ' (số mẫu của trang)', en: ' (sample figure from the site)', zh: '（本站参考数据）' });
  return `${label}${tx({ vi: ': ', en: ': ', zh: '：' })}${value}${origin}`;
}

export const pageFacts = (lines: (string | false | null | undefined)[]): ReportFacts => ({
  title: tx({ vi: 'Bạn đang xem trên trang này', en: 'What you are looking at on this page', zh: '您在本页查看的内容' }),
  lines: lines.filter((l): l is string => !!l),
});

export const LABELS = {
  crop: () => tx({ vi: 'Cây trồng', en: 'Crop', zh: '作物' }),
  cost: () => tx({ vi: 'Tổng chi phí cả vụ (đồng)', en: 'Total cost for the season (VND)', zh: '本季总成本（越南盾）' }),
  harvest: () => tx({ vi: 'Sản lượng bán được (kg)', en: 'Harvest sold (kg)', zh: '可售产量（公斤）' }),
  price: () => tx({ vi: 'Giá bán (đồng/kg)', en: 'Selling price (VND/kg)', zh: '售价（越南盾/公斤）' }),
  breakEven: () => tx({ vi: 'Giá hòa vốn (đồng/kg)', en: 'Break-even price (VND/kg)', zh: '保本价（越南盾/公斤）' }),
  other: () => tx({ vi: 'Cây khác, người dùng tự nhập số', en: 'Another crop, figures entered by the user', zh: '其他作物，数字由用户输入' }),
  about: () => tx({ vi: 'Ghi chú về số mẫu', en: 'About the sample figures', zh: '参考数据说明' }),
  perHectare: () => tx({ vi: 'Số mẫu tính cho 1 ha', en: 'Sample figures are for 1 hectare', zh: '参考数据按1公顷计算' }),
};
