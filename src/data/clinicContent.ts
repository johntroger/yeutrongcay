import type { L10n } from './cropCalendar.ts';

export type ClinicTabId = 'studio' | 'encyclopedia' | 'history' | 'community';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

/** Giữ khớp với $clinicSeo trong api/og_render.php và số bệnh trong PLANT_DISEASES (có test) */
export const CLINIC_SEO: Record<ClinicTabId, { path: string; crumb: L10n; title: L10n; description: L10n }> = {
  studio: {
    path: '/bac-si-cay-trong',
    crumb: t('Khám cây', 'Check a plant', '植物检查'),
    title: t('Bác Sĩ Cây Trồng: Chọn Dấu Hiệu, Biết Bệnh và Cách Xử Lý | Yêu Trồng Cây', 'Plant Doctor: Pick the Signs, Find the Problem and the Fix | Yeu Trong Cay', '植物医生：选择症状，找出病因与处理方法 | YeuTrongCay'),
    description: t(
      'Chọn dấu hiệu bằng hình trên lá, thân, rễ, quả để tìm ra 1 trong 100 bệnh và lỗi chăm sóc hay gặp ở cây chậu. Miễn phí, có lịch xử lý từng ngày và nguồn đối chiếu.',
      'Pick picture signs on leaves, stems, roots and fruit to narrow down 100 common diseases and care problems of potted plants. Free, with a day-by-day plan and sources.',
      '通过叶、茎、根、果的图示症状，从 100 种盆栽常见病害和养护问题中找出原因。免费，附逐日处理计划与参考来源。'
    ),
  },
  encyclopedia: {
    path: '/bac-si-cay-trong/kho-benh-pha-che',
    crumb: t('Kho bệnh và cách pha', 'Problem library and mixes', '病害库与配制'),
    title: t('100 Bệnh Cây Thường Gặp và Máy Tính Pha Thuốc Sinh Học | Yêu Trồng Cây', '100 Common Plant Problems and a Spray Mix Calculator | Yeu Trong Cay', '100 种常见植物问题与喷剂配比计算 | YeuTrongCay'),
    description: t(
      'Tra 100 bệnh, sâu hại, thiếu chất và lỗi chăm sóc theo tên hoặc dấu hiệu. Tính lượng dầu neem, xà phòng kali, baking soda, Trichoderma theo dung tích bình, ghi rõ loại nào có bằng chứng.',
      'Look up 100 diseases, pests, deficiencies and care problems by name or sign. Work out neem, potassium soap, baking soda and Trichoderma amounts for your sprayer, with the evidence for each.',
      '按名称或症状查询 100 种病害、虫害、缺素与养护问题。按喷壶容量计算印楝油、钾皂、小苏打和木霉菌用量，并注明证据强弱。'
    ),
  },
  history: {
    path: '/bac-si-cay-trong/so-kham-benh',
    crumb: t('Sổ khám', 'Health log', '病历'),
    title: t('Sổ Khám Bệnh Cây: Theo Dõi Từng Ngày Xử Lý | Yêu Trồng Cây', 'Plant Health Log: Follow the Treatment Day by Day | Yeu Trong Cay', '植物病历：逐日跟进处理进度 | YeuTrongCay'),
    description: t(
      'Lưu kết quả khám trên máy của bạn, đánh dấu việc đã làm theo ngày, ghi chú và thêm nhắc việc vào lịch điện thoại.',
      'Keep results on your own device, tick off each day’s task, add notes and send reminders to your phone calendar.',
      '结果保存在您的设备上，按日勾选已完成事项，添加备注，并将提醒加入手机日历。'
    ),
  },
  community: {
    path: '/bac-si-cay-trong/hoi-quan-nha-vuon',
    crumb: t('Hỏi cộng đồng', 'Ask the community', '社区问答'),
    title: t('Hỏi Đáp Bệnh Cây Cùng Người Trồng Cây | Yêu Trồng Cây', 'Ask Other Growers About a Sick Plant | Yeu Trong Cay', '向其他种植者请教植物病害 | YeuTrongCay'),
    description: t(
      'Gửi ảnh và mô tả cây đang bệnh để người trồng cây khác góp ý, hoặc giúp trả lời câu hỏi của người khác.',
      'Post photos and a description of a sick plant for other growers to advise on, or help answer someone else’s question.',
      '发布病株照片和描述，听取其他种植者的建议，或帮助回答他人的问题。'
    ),
  },
};

export const CLINIC_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Kết quả khám chính xác đến đâu?', 'How accurate is the result?', '检查结果有多准确？'),
    a: t(
      'Trang so các dấu hiệu bạn chọn với hồ sơ 100 bệnh rồi hỏi thêm để loại dần, không phải xét nghiệm. Nếu kết quả ghi "Chưa đủ dấu hiệu", đừng vội phun thuốc. Nhiều bệnh do vi khuẩn, virus và tuyến trùng chỉ chắc chắn khi có người chuyên môn xem hoặc gửi mẫu.',
      'The page compares the signs you pick with 100 problem profiles and asks questions to rule some out. It is not a lab test. If it says “Not enough signs yet”, hold off spraying. Many bacterial, viral and nematode problems can only be confirmed by an expert or a lab sample.',
      '本页将您选择的症状与 100 份病害档案比对，并通过追问逐步排除，并非实验室检测。若显示“症状信息不足”，请勿急于喷药。许多细菌、病毒和线虫问题需专业人员或送样检测才能确诊。'
    ),
  },
  {
    q: t('Có cần đăng nhập hay trả tiền không?', 'Do I need to sign in or pay?', '需要登录或付费吗？'),
    a: t(
      'Khám thường bằng thuật toán, xem cách xử lý và lưu sổ khám đều miễn phí, không giới hạn và không cần tài khoản. Khám nâng cao nhờ AI đọc ảnh cần đăng nhập và có 2 đến 10 lượt miễn phí mỗi ngày tùy điểm Trái Tim. Dùng khóa Gemini hoặc OpenAI riêng thì không tính vào lượt.',
      'The standard check by algorithm, the plan and the log are free, unlimited and need no account. The advanced check, where an AI reads your photo, needs you to sign in and gives 2 to 10 free checks a day depending on your Heart points. Checks with your own Gemini or OpenAI key do not count.',
      '算法普通诊断、处理方法和病历均免费、不限次数且无需账号。由 AI 识图的高级诊断需登录，每日 2 至 10 次免费，次数取决于爱心积分。使用自己的 Gemini 或 OpenAI 密钥不计入次数。'
    ),
  },
  {
    q: t('Ảnh của tôi được gửi đi đâu?', 'Where do my photos go?', '我的照片会发送到哪里？'),
    a: t(
      'Khi bạn thêm ảnh, vị trí GPS được xóa ngay trên máy và ảnh chưa gửi đi đâu. Ảnh chỉ rời máy khi bạn bấm nhờ AI đọc (gửi tới hãng AI), ghi vào nhật ký vườn, hoặc đăng câu hỏi (mọi người xem được).',
      'When you add a photo, its GPS location is removed on your device and nothing is sent. Photos leave your device only when you ask an AI to read them (sent to that AI provider), add them to a garden diary, or post a question (visible to everyone).',
      '添加照片时，GPS 位置会在您的设备上清除，且不会发送。只有在您请 AI 识图（发送给该 AI 服务商）、写入花园日记或发布提问（所有人可见）时，照片才会离开设备。'
    ),
  },
  {
    q: t('Vì sao không gợi ý thuốc hóa học?', 'Why are there no chemical pesticides here?', '为什么不推荐化学农药？'),
    a: t(
      'Cây ban công thường ở sát chỗ ăn ngủ, và nhiều bệnh hay gặp chữa được bằng cắt bỏ, rửa, chỉnh nước và nắng. Trang cũng nói thẳng khi một công thức dân gian ít bằng chứng. Nếu bạn dùng thuốc bảo vệ thực vật, hãy hỏi cửa hàng vật tư có phép và làm đúng nhãn.',
      'Balcony plants sit close to where people eat and sleep, and many common problems respond to pruning, washing, and fixing water or light. We also say so when a home recipe has little evidence. If you do use a pesticide, ask a licensed farm supply shop and follow the label.',
      '阳台植物离生活区很近，许多常见问题通过修剪、冲洗、调整水分和光照即可改善。民间配方证据不足时，我们也会直接说明。如需使用农药，请咨询有资质的农资店并严格按标签使用。'
    ),
  },
  {
    q: t('Cây đã phun thuốc sinh học thì khi nào ăn được?', 'When can I eat a plant I have sprayed?', '喷过生物制剂的植物何时可以食用？'),
    a: t(
      'Mỗi công thức có ghi thời gian chờ riêng ở mục An toàn khi dùng và thu hoạch. Nếu chai bạn mua ghi thời gian dài hơn thì theo nhãn. Luôn rửa sạch trước khi ăn.',
      'Each plan lists its waiting time under Safety and harvest. If the bottle you bought gives a longer time, follow the label. Always wash produce before eating.',
      '每份处理方案的“使用与采收安全”中都注明了等待时间。若所购产品标签要求更长，请以标签为准。食用前务必洗净。'
    ),
  },
];
