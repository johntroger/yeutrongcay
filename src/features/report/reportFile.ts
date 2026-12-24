/** Xuất báo cáo ra tệp trên máy người dùng. Tệp tạo ngay trong trình duyệt, không gửi lên máy chủ */
import type { Block, ReportDoc } from '../../engines/report/algo/kit.ts';
import { toInputDate } from '../calendar/shared.tsx';
import { chance } from '../../engines/report/algo/kit.ts';

/** Mở khung in chỉ có báo cáo. Khi in chọn "Lưu thành PDF" là có file PDF */
export function printArticle(el: HTMLElement, title: string): void {
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;width:0;height:0;border:0';
  document.body.appendChild(frame);
  const doc = frame.contentDocument!;
  doc.title = title;
  doc.documentElement.lang = document.documentElement.lang;
  const style = doc.createElement('style');
  style.textContent =
    'body{font:12pt/1.55 Georgia,"Times New Roman",serif;color:#111;margin:0}h3{font-size:20pt;line-height:1.25;margin:0 0 6pt}h4{font-size:14pt;margin:18pt 0 6pt;break-after:avoid}h5{font-size:12pt;margin:0}p{margin:4pt 0}ul,ol{margin:0;padding-left:16pt}li{margin:0 0 8pt;break-inside:avoid}dl{margin:0}dt{font-weight:bold}dd{margin:0 0 4pt}table{width:100%;border-collapse:collapse;margin:6pt 0 10pt;font-size:10.5pt}th,td{border-bottom:1px solid #bbb;padding:4pt 8pt 4pt 0;text-align:left;vertical-align:top}tbody th{font-weight:normal}tr{break-inside:avoid}[data-headline]{font-size:14pt;font-weight:bold}a{color:inherit}[data-bar]{border-top:9pt solid #3f7d4e}[data-loss]{border-top-color:#b4532a}';
  doc.head.appendChild(style);
  doc.body.appendChild(doc.importNode(el, true));
  const win = frame.contentWindow!;
  win.addEventListener('afterprint', () => setTimeout(() => frame.remove(), 0));
  win.focus();
  win.print();
}

const GREEN = '3F7D4E';
const RUST = 'B4532A';

/** Tệp Word (.docx). Thư viện chỉ tải khi người dùng bấm nút */
export async function toDocx(report: ReportDoc): Promise<Blob> {
  const { AlignmentType, BorderStyle, Document, ExternalHyperlink, HeadingLevel, LevelFormat, Packer, Paragraph, ShadingType, Table, TableCell, TableRow, TextRun, WidthType } = await import('docx');
  type Child = InstanceType<typeof Paragraph> | InstanceType<typeof Table>;
  // Khổ A4 trừ lề, đơn vị 1/20 điểm
  const WIDTH = 9360;
  const line = { style: BorderStyle.SINGLE, size: 4, color: 'BBBBBB' };
  const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
  const p = (text: string, o: { bold?: boolean; size?: number; color?: string; after?: number } = {}) =>
    new Paragraph({ spacing: { after: o.after ?? 120 }, children: [new TextRun({ text, bold: o.bold, size: o.size, color: o.color })] });
  const cell = (text: string, width: number, bold = false) =>
    new TableCell({
      width: { size: width, type: WidthType.DXA },
      margins: { top: 60, bottom: 60, left: 80, right: 80 },
      borders: { top: none, left: none, right: none, bottom: line },
      children: [new Paragraph({ children: [new TextRun({ text, bold, size: 20 })] })],
    });
  const table = (rows: InstanceType<typeof TableRow>[], widths: number[]) => new Table({ width: { size: WIDTH, type: WidthType.DXA }, columnWidths: widths, rows });
  const gap = () => new Paragraph({ spacing: { after: 80 }, children: [] });
  let lists = 0;

  const draw = (b: Block): Child[] => {
    if (b.kind === 'text') return [p(b.text)];
    if (b.kind === 'list') {
      const instance = ++lists;
      return b.items.map((text) => new Paragraph({ spacing: { after: 80 }, numbering: { reference: b.ordered ? 'steps' : 'dots', level: 0, instance }, children: [new TextRun(text)] }));
    }
    if (b.kind === 'sources')
      return b.items.map((s) => new Paragraph({ spacing: { after: 60 }, children: [new ExternalHyperlink({ link: s.url, children: [new TextRun({ text: s.name, style: 'Hyperlink' })] })] }));
    if (b.kind === 'table') {
      const first = b.head.length > 3 ? 0.31 : 0.4;
      const widths = b.head.map((_, i) => Math.round(WIDTH * (i === 0 ? first : (1 - first) / (b.head.length - 1))));
      return [
        table([new TableRow({ tableHeader: true, children: b.head.map((h, i) => cell(h, widths[i], true)) }), ...b.rows.map((r) => new TableRow({ cantSplit: true, children: r.map((c, i) => cell(c, widths[i])) }))], widths),
        gap(),
      ];
    }
    // Biểu đồ: mỗi dòng là một ô tô màu có độ rộng theo phần trăm, mở được ở mọi phần mềm đọc Word
    const max = Math.max(...b.bars.map((x) => x.pct));
    const [LABEL, FULL] = [2900, WIDTH - 2900 - 1100];
    return [
      p(b.label, { size: 20 }),
      ...b.bars.map((x) => {
        const w = Math.max(60, Math.round((x.pct / max) * FULL));
        const plain = (text: string, width: number) => new TableCell({ width: { size: width, type: WidthType.DXA }, borders: { top: none, left: none, right: none, bottom: none }, children: [new Paragraph({ children: [new TextRun({ text, size: 20 })] })] });
        return table(
          [
            new TableRow({
              children: [
                plain(x.label, LABEL),
                new TableCell({ width: { size: w, type: WidthType.DXA }, borders: { top: none, left: none, right: none, bottom: none }, shading: { type: ShadingType.CLEAR, color: 'auto', fill: x.loss ? RUST : GREEN }, children: [new Paragraph({ children: [] })] }),
                plain(chance(x.pct), WIDTH - LABEL - w),
              ],
            }),
          ],
          [LABEL, w, WIDTH - LABEL - w],
        );
      }).flatMap((t) => [t, new Paragraph({ spacing: { after: 0, line: 60, lineRule: 'exact' }, children: [] })]),
      gap(),
    ];
  };

  const doc = new Document({
    creator: 'yeutrongcay.com',
    title: report.title,
    styles: {
      default: {
        document: { run: { font: 'Arial', size: 22 }, paragraph: { spacing: { line: 300 } } },
        heading1: { run: { font: 'Arial', size: 36, bold: true, color: '1B3A2A' }, paragraph: { spacing: { after: 80 } } },
        heading2: { run: { font: 'Arial', size: 27, bold: true, color: '1B3A2A' }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true } },
      },
    },
    numbering: {
      config: [
        { reference: 'steps', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 440 } } } }] },
        { reference: 'dots', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 280 } } } }] },
      ],
    },
    sections: [
      {
        properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1273, bottom: 1273, left: 1273, right: 1273 } } },
        children: [
          new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(report.title)] }),
          p(report.meta, { size: 19, color: '555555', after: 200 }),
          ...(report.headline ? [p(report.headline, { bold: true, size: 26, color: report.level === 'good' ? GREEN : RUST })] : []),
          p(report.summary),
          ...(report.figures.length ? [table(report.figures.map((f) => new TableRow({ children: [cell(f.label, WIDTH * 0.6), cell(f.value, WIDTH * 0.4, true)] })), [WIDTH * 0.6, WIDTH * 0.4])] : []),
          ...report.parts.flatMap((part): Child[] => [new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(part.title)] }), ...part.blocks.flatMap(draw)]),
          p(report.footer, { size: 19, color: '555555' }),
        ],
      },
    ],
  });
  return Packer.toBlob(doc);
}

export function saveBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Safari cần địa chỉ này còn sống tới khi bắt đầu tải
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export const fileName = (slug: string, at: Date): string => `bao-cao-${slug}-${toInputDate(at)}.docx`;
