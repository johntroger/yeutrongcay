import type { ClinicRegion } from './types.ts';

export interface QuestionDraft {
  plantName: string;
  region: ClinicRegion;
  symptomIds: string[];
  description: string;
  files: File[];
  /** Kết quả khám gửi kèm để người trả lời biết đã loại trừ những gì */
  diagnosis?: string;
}

let draft: QuestionDraft | null = null;

/** Chuyển nội dung từ phòng khám sang ô đặt câu hỏi. Giữ trong bộ nhớ vì có kèm tệp ảnh */
export const setQuestionDraft = (d: QuestionDraft): void => {
  draft = d;
};

export const readQuestionDraft = (): QuestionDraft | null => draft;
export const clearQuestionDraft = (): void => {
  draft = null;
};
