/**
 * Nội dung ba ngôn ngữ của trang Giới thiệu và danh mục công cụ dùng chung với trang chủ.
 * Thêm trang hoặc công cụ mới thì thêm vào SITE_GROUPS, cả hai trang và bản cho bot sẽ có theo.
 */
import type { L10n } from './cropCalendar.ts';
import { MARKET_PATHS, MARKET_TABS } from './marketMenu.ts';
import { SIM_PATHS, SIM_TABS } from './simulationMenu.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export interface SiteLink {
  to: string;
  name: L10n;
  desc: L10n;
}
export type SiteGroupId = 'care' | 'market' | 'simulate' | 'business';
export interface SiteGroup {
  id: SiteGroupId;
  title: L10n;
  intro: L10n;
  links: SiteLink[];
}

export const SITE_GROUPS: SiteGroup[] = [
  {
    id: 'care',
    title: t('Chăm vườn mỗi ngày', 'Care for your garden', '日常打理花园'),
    intro: t('Biết hôm nay gieo gì, tưới chậu nào và xử lý lá bệnh ra sao.', 'Know what to sow, which pot to water and what to do about a sick leaf.', '知道今天种什么、给哪盆浇水、病叶怎么处理。'),
    links: [
      { to: '/lich-nong-vu', name: t('Lịch Nông Vụ', 'Seasonal Calendar', '农事历'), desc: t('Tháng này gieo cây gì ở miền Bắc, Trung, Nam', 'What to sow this month in the North, Centre and South', '北部、中部、南部本月适合种什么') },
      { to: '/vuon-cua-toi', name: t('Vườn Của Tôi', 'My Garden', '我的花园'), desc: t('Việc hôm nay, thời tiết theo tỉnh, sổ thu hoạch và chi phí', 'Tasks for today, local weather, harvest and cost log', '今日任务、当地天气、收获与支出记录') },
      { to: '/bac-si-cay-trong', name: t('Bác Sĩ Cây', 'Plant Doctor', '植物医生'), desc: t('Tra bệnh thường gặp và hỏi về ảnh lá bị bệnh', 'Look up common diseases and check a photo of a sick leaf', '查询常见病害，上传病叶照片诊断') },
      { to: '/trao-doi-cay', name: t('Trạm Đổi Cây', 'Plant Swap', '植物交换站'), desc: t('Tặng hạt giống, đổi cành giâm với người gần bạn', 'Give away seeds and swap cuttings with people nearby', '与附近的人赠送种子、交换插条') },
    ],
  },
  {
    id: 'market',
    title: t('Theo dõi thị trường', 'Follow the market', '关注市场行情'),
    intro: t('Xem giá có ghi ngày và nguồn trước khi bán hoặc mua phân bón.', 'See dated, sourced prices before you sell a crop or buy fertilizer.', '出售农产品或购买化肥前，先看注明日期和来源的价格。'),
    links: [
      { to: MARKET_PATHS.prices, name: MARKET_TABS.prices, desc: t('Cà phê, hồ tiêu, sầu riêng theo từng vùng', 'Coffee, black pepper and durian by region', '咖啡、胡椒、榴莲，按产区') },
      { to: MARKET_PATHS.world, name: MARKET_TABS.world, desc: t('Cà phê, gạo, cao su, ca cao theo tháng', 'Coffee, rice, rubber and cocoa by month', '咖啡、大米、橡胶、可可月度价格') },
      { to: MARKET_PATHS.fertilizer, name: MARKET_TABS.fertilizer, desc: t('So giá đại lý báo với mức tham khảo', 'Check a dealer quote against reference prices', '将经销商报价与参考价对比') },
      { to: MARKET_PATHS.oversupply, name: MARKET_TABS.oversupply, desc: t('Tự kiểm tra rủi ro trước khi xuống giống', 'Check your risk before you plant', '种植前自查风险') },
    ],
  },
  {
    id: 'simulate',
    title: t('Tính trước khi xuống giống', 'Run the numbers before planting', '种植前先算一算'),
    intro: t('Nhập số của vườn mình để thấy lãi lỗ khi giá, thời tiết hoặc sản lượng thay đổi.', 'Enter your own figures and see profit or loss as prices, weather and yields change.', '输入自己的数据，查看价格、天气或产量变化时的盈亏。'),
    links: [
      { to: SIM_PATHS.breakeven, name: SIM_TABS.breakeven, desc: t('Bán giá bao nhiêu thì không lỗ', 'The price you need to avoid a loss', '卖多少钱才不亏') },
      { to: SIM_PATHS.supply, name: SIM_TABS.supply, desc: t('Nhiều người cùng trồng thì giá còn bao nhiêu', 'What happens to price when everyone plants', '大家都种时价格还剩多少') },
      { to: SIM_PATHS.weather, name: SIM_TABS.weather, desc: t('Hạn, mặn, nắng nóng làm mất bao nhiêu sản lượng', 'Harvest lost to drought, salinity and heat', '干旱、咸潮、高温会减产多少') },
      { to: SIM_PATHS.insurance, name: SIM_TABS.insurance, desc: t('Năm mất mùa nhận lại được bao nhiêu', 'What you get back in a bad year', '歉收年能拿回多少') },
      { to: SIM_PATHS.diversify, name: SIM_TABS.diversify, desc: t('Trồng xen hoặc để trái vụ có lợi hơn không', 'Whether mixing crops or going off-season pays', '混种或反季节是否更划算') },
    ],
  },
  {
    id: 'business',
    title: t('Làm kinh tế từ vườn', 'Earn from the land', '靠园地增收'),
    intro: t('Hướng dẫn thực hành và tin ngành cho người muốn sống được bằng nghề vườn.', 'Practical guides and industry news for people who want to make a living from growing.', '面向希望以种植为生者的实操指南与行业资讯。'),
    links: [
      { to: '/kiem-tien-tu-vuon', name: t('Kinh Tế Xanh', 'Green Economy', '绿色经济'), desc: t('Vườn ươm, dược liệu, ban công, rau mầm, tự động hóa', 'Nurseries, herbs, balconies, microgreens, automation', '苗圃、草药、阳台、芽苗菜与自动化') },
      { to: '/duoc-lieu-trong-diem-2026-2030', name: t('Dược Liệu Trọng Điểm 2026–2030', 'Priority Medicinal Plants 2026–2030', '2026–2030年重点药用植物'), desc: t('100 cây dược liệu giá trị y tế và kinh tế cao theo QĐ 4009/QĐ-BYT', '100 high-value medicinal & economic plants under Decision 4009/QD-BYT', '越南卫生部第4009/QD-BYT号决定100种高价值药材') },
      { to: '/bds-da-dung', name: t('BĐS Đa Dụng', 'Multi-use Estates', '多用途生态地产'), desc: t('Pháp lý đất vườn, mô hình khai thác, chi phí', 'Garden land law, operating models and costs', '农地法规、运营模式与成本') },
      { to: '/san-agritech', name: t('Sàn Agritech', 'Agritech Directory', '农业科技名录'), desc: t('Danh bạ công ty công nghệ nông nghiệp', 'A directory of farm technology companies', '农业科技企业名录') },
      { to: '/tin-nong-nghiep-cnc', name: t('Tin Agritech', 'Agritech News', '农业科技资讯'), desc: t('Bản tin theo ngày, tuần, tháng, có dẫn nguồn', 'Daily, weekly and monthly briefings with sources', '每日、每周、每月资讯，附来源') },
    ],
  },
];

export interface DataSource {
  what: L10n;
  source: L10n;
  url?: string;
  freshness: L10n;
}

export const DATA_SOURCES: DataSource[] = [
  {
    what: t('Giá cà phê, hồ tiêu, sầu riêng', 'Coffee, black pepper and durian prices', '咖啡、胡椒、榴莲价格'),
    source: t('Sở Công Thương tỉnh Đắk Lắk', 'Dak Lak Department of Industry and Trade', '多乐省工贸厅'),
    url: 'https://socongthuong.daklak.gov.vn/vi/news/thong-tin-gia-ca-thi-truong/',
    freshness: t('Theo từng bản tin, nguồn thường nghỉ cuối tuần và ngày lễ', 'With each bulletin; the source usually pauses on weekends and holidays', '随每期公告更新，来源通常在周末和节假日停发'),
  },
  {
    what: t('Giá nông sản và phân bón thế giới', 'World crop and fertilizer prices', '国际农产品与化肥价格'),
    source: t('Ngân hàng Thế giới (CC BY 4.0)', 'World Bank (CC BY 4.0)', '世界银行（CC BY 4.0）'),
    url: 'https://www.worldbank.org/en/research/commodity-markets',
    freshness: t('Hàng tháng', 'Monthly', '每月'),
  },
  {
    what: t('Giá phân bón trong nước', 'Fertilizer prices in Vietnam', '越南国内化肥价格'),
    source: t('Khảo sát cửa hàng đăng trên báo, ghi ngày ngay cạnh giá', 'Shop surveys published in the press, dated next to each price', '媒体刊登的门店调查，价格旁注明日期'),
    freshness: t('Cập nhật thủ công khi có khảo sát mới', 'Updated by hand when a new survey is published', '有新调查时人工更新'),
  },
  {
    what: t('Dự báo thời tiết trong Vườn Của Tôi', 'Weather forecast in My Garden', '“我的花园”天气预报'),
    source: t('Viện Khí tượng Na Uy (CC BY 4.0)', 'Norwegian Meteorological Institute (CC BY 4.0)', '挪威气象研究所（CC BY 4.0）'),
    url: 'https://api.met.no/',
    freshness: t('Nhiều lần mỗi ngày', 'Several times a day', '每日多次'),
  },
  {
    what: t('Thời điểm gieo trồng', 'Sowing times', '播种时间'),
    source: t(
      'Viện Khoa học Nông nghiệp Việt Nam, Trung tâm Khuyến nông Quốc gia và các nguồn ghi trong trang. Vùng chưa có nguồn là ước lượng của ban biên tập',
      'Vietnam Academy of Agricultural Sciences, the National Agricultural Extension Center and others listed on the page. Regions without a source are editorial estimates',
      '越南农业科学院、国家农业推广中心及页面所列其他来源。无来源的地区为编辑部估算',
    ),
    freshness: t('Khi có tài liệu mới', 'When new material is published', '有新资料时'),
  },
  {
    what: t('Danh mục 100 cây dược liệu trọng điểm 2026–2030', '100 priority medicinal plants 2026–2030', '2026–2030年100种重点药用植物名录'),
    source: t('Bộ Y tế (Quyết định số 4009/QĐ-BYT ngày 23/12/2026)', 'Ministry of Health of Vietnam (Decision 4009/QD-BYT, Dec 23, 2026)', '越南卫生部（2026年12月23日第4009/QD-BYT号决定）'),
    url: 'https://xaydungchinhsach.chinhphu.vn/danh-muc-cay-duoc-lieu-co-gia-tri-y-te-va-kinh-te-caode-tap-trung-phat-trien-giai-doan-2026-2030-119261228170732198.htm',
    freshness: t('Theo văn bản hiện hành giai đoạn 2026–2030', 'Current official policy list for 2026–2030', '2026–2030年现行官方名录'),
  },
  {
    what: t('Hồ sơ cây trồng và bài viết', 'Plant profiles and articles', '植物档案与文章'),
    source: t('Tài liệu tham khảo ghi trong từng hồ sơ cây và phần lớn bài viết', 'References listed in every plant profile and most articles', '每份植物档案及大多数文章中列出的参考资料'),
    freshness: t('Bổ sung thường xuyên', 'Added to regularly', '定期补充'),
  },
];

export const PRINCIPLES: { title: L10n; body: L10n }[] = [
  {
    title: t('Cây thuốc không thay bác sĩ', 'Herbs do not replace a doctor', '草药不能代替医生'),
    body: t(
      'Bài thuốc dân gian ở đây để tham khảo. Phụ nữ mang thai, trẻ nhỏ và người có bệnh nền cần hỏi thầy thuốc trước khi dùng.',
      'Folk remedies here are for reference. Pregnant women, young children and people with existing conditions should ask a doctor first.',
      '本站民间偏方仅供参考。孕妇、幼儿及有基础疾病者使用前请先咨询医生。',
    ),
  },
  {
    title: t('Không tiếp tay khai thác cây rừng', 'No trade in wild-dug plants', '不助长盗采野生植物'),
    body: t(
      'Không đăng mua bán loài nguy cấp thuộc Sách Đỏ Việt Nam, CITES và Nghị định 84/2021/NĐ-CP. Hồ sơ cây đặc hữu là để nhận biết và bảo vệ.',
      'We do not allow listings of endangered species covered by the Vietnam Red Data Book, CITES or Decree 84/2021/ND-CP. Endemic plant profiles exist to help people recognise and protect them.',
      '不允许发布《越南红皮书》、CITES 及第 84/2021/ND-CP 号法令所列濒危物种的交易信息。特有植物档案旨在帮助识别与保护。',
    ),
  },
  {
    title: t('Nói rõ đâu là giả định', 'Assumptions are labelled', '明确标注假设'),
    body: t(
      'Kết quả mô phỏng là phép tính trên số bạn nhập, không phải dự báo giá hay lời khuyên đầu tư. AI có thể sai, nên hãy đối chiếu trước khi làm theo.',
      'Simulator results are calculations on the figures you enter. They are not price forecasts or investment advice. AI can be wrong, so check before you act.',
      '模拟结果是基于您输入数据的计算，并非价格预测或投资建议。AI 可能出错，请核对后再采取行动。',
    ),
  },
  {
    title: t('Ảnh minh họa được ghi rõ', 'Illustrations are credited', '注明插图来源'),
    body: t(
      'Hồ sơ cây ưu tiên ảnh chụp thật có giấy phép. Một số bài dùng ảnh do AI vẽ để minh họa, không phải ảnh chụp thực địa.',
      'Plant profiles use real, licensed photos where we can find them. Some articles use AI-drawn illustrations, which are not field photographs.',
      '植物档案优先使用有授权的真实照片。部分文章使用 AI 绘制的插图，并非实地拍摄。',
    ),
  },
];

export const ABOUT_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Dùng Yêu Trồng Cây có mất phí hay phải đăng ký không?', 'Is Yeu Trong Cay free, and do I need an account?', 'YeuTrongCay 收费吗？需要注册吗？'),
    a: t(
      'Tra cứu cây, đọc bài, xem giá và dùng các trang mô phỏng đều miễn phí, không cần tài khoản. Vườn Của Tôi cũng dùng được khi chưa đăng nhập, dữ liệu nằm trong trình duyệt trên máy bạn. Đăng nhập để xem lại vườn trên máy khác.',
      'Plant profiles, articles, prices and the simulator pages are free and need no account. My Garden also works without signing in and keeps its data in your browser. Sign in if you want to see your garden on another device.',
      '植物档案、文章、价格和模拟页面均免费，无需账号。“我的花园”未登录也可使用，数据保存在您的浏览器中。如需在其他设备查看，请登录。',
    ),
  },
  {
    q: t('Giá nông sản trên trang có phải giá tôi sẽ bán được không?', 'Are the farm prices here what I will be paid?', '网站上的农产品价格就是我能卖到的价格吗？'),
    a: t(
      'Không hẳn. Đây là giá tham khảo từ bản tin của Sở Công Thương Đắk Lắk. Giá bạn nhận được còn tùy chất lượng, khối lượng, quãng đường và người mua. Hãy hỏi ít nhất hai nơi thu mua trước khi bán.',
      'Not necessarily. They are reference prices from the Dak Lak Department of Industry and Trade. What you are paid depends on quality, volume, distance and the buyer. Ask at least two buyers before you sell.',
      '不一定。这些是多乐省工贸厅公告的参考价。实际成交价取决于质量、数量、距离和买家。出售前请至少询问两家收购商。',
    ),
  },
  {
    q: t('Tính năng AI cần gì và API Key của tôi được giữ ở đâu?', 'What do the AI features need, and where is my API key kept?', 'AI 功能需要什么？我的 API Key 保存在哪里？'),
    a: t(
      'Báo cáo bằng AI ở trang Thị Trường, Mô Phỏng và chế độ phân tích ảnh chuyên sâu của Bác Sĩ Cây dùng API Key Gemini hoặc OpenAI của chính bạn. Key được lưu trong trình duyệt trên máy bạn. Hai mục Thị Trường và Mô Phỏng còn có báo cáo bằng thuật toán, miễn phí và không cần Key. Phần còn lại của trang dùng bình thường khi không có Key.',
      'AI reports on the Market and Simulator pages, and the advanced photo analysis in Plant Doctor, use your own Gemini or OpenAI API key. The key is stored in your browser. The Market and Simulator pages also offer a free report built by an algorithm, with no key. The rest of the site works without one.',
      '市场和模拟页面的 AI 报告，以及植物医生的高级图片分析，使用您自己的 Gemini 或 OpenAI API Key。密钥保存在您的浏览器中。市场和模拟页面还提供免费的算法报告，无需密钥。没有密钥也可正常使用网站其他功能。',
    ),
  },
  {
    q: t('Hộ Chiếu Cây có dùng tiền thật không?', 'Does the Plant Passport use real money?', '植物护照会用到真钱吗？'),
    a: t(
      'Không. Hộ Chiếu Cây là khu thực hành blockchain, chạy trên các mạng thử nghiệm (Testnet) để học cách ghi nguồn gốc giống cây. Đây không phải sản phẩm đầu tư.',
      'No. The Plant Passport is a place to practise blockchain on test networks (Testnets) and learn how plant origins can be recorded. It is not an investment product.',
      '不会。植物护照是区块链练习区，运行在测试网络（Testnet）上，用于学习如何记录植物来源。它不是投资产品。',
    ),
  },
  {
    q: t('Tôi thấy thông tin sai hoặc muốn đóng góp thì làm sao?', 'How do I report a mistake or contribute?', '发现错误或想投稿怎么办？'),
    a: t(
      'Gửi qua trang Liên hệ hoặc email yeutrongcay@gmail.com. Nếu báo lỗi, hãy kèm đường dẫn trang và nguồn đúng để ban biên tập đối chiếu.',
      'Use the Contact page or email yeutrongcay@gmail.com. When you report a mistake, include the page link and a correct source so we can check it.',
      '请通过联系页面或邮箱 yeutrongcay@gmail.com 告诉我们。反馈错误时，请附上页面链接和正确来源，便于核对。',
    ),
  },
];

/** api/og_render.php giữ bản sao của các chuỗi này */
export const ABOUT_SEO = {
  title: t(
    'Giới Thiệu Yêu Trồng Cây: Tra Cứu Cây, Giá Nông Sản, Mô Phỏng Vụ Mùa',
    'About Yeu Trong Cay: Plant Guides, Farm Prices and Crop Simulators',
    '关于 YeuTrongCay：植物百科、农产品价格与种植模拟',
  ),
  description: t(
    'Yêu Trồng Cây giúp người Việt trồng cây có căn cứ: bách khoa cây trồng, lịch nông vụ, giá nông sản và công cụ tính lãi lỗ. Xem ai đứng sau và số liệu lấy từ đâu.',
    'Yeu Trong Cay helps people in Vietnam grow with evidence: plant profiles, a sowing calendar, farm prices and profit calculators. See who runs it and where the data comes from.',
    'YeuTrongCay 帮助越南种植者有据可依：植物百科、农事历、农产品价格与盈亏测算工具。了解网站由谁运营、数据来自哪里。',
  ),
};

export const ABOUT_HERO = {
  title: t('Trồng cây có căn cứ, từ ban công đến trang trại', 'Grow with evidence, from balcony to farm', '有据可依地种植，从阳台到农场'),
  intro: t(
    'Yêu Trồng Cây là nơi tra cứu cây, xem lịch gieo trồng, theo dõi giá nông sản và tính thử lãi lỗ trước khi xuống giống. Mọi người dùng miễn phí, bằng tiếng Việt, tiếng Anh và tiếng Trung.',
    'Yeu Trong Cay is a place to look up plants, check sowing times, follow farm prices and test the numbers before planting. It is free to use in Vietnamese, English and Chinese.',
    'YeuTrongCay 可查询植物、查看播种时间、关注农产品价格，并在种植前测算盈亏。免费使用，支持越南语、英语和中文。',
  ),
};

export const ABOUT_STORY = {
  title: t('Vì sao có trang này?', 'Why does this site exist?', '为什么创建这个网站？'),
  body: [
    t(
      'Kinh nghiệm trồng cây ở Việt Nam rất nhiều nhưng nằm rải rác. Mẹo cây thuốc trên mạng thường thiếu tên khoa học và cảnh báo an toàn. Cách trồng ngoài ruộng không áp nguyên được cho một ban công hướng Tây.',
      'Vietnam has a wealth of growing know-how, but it is scattered. Herbal tips online often leave out scientific names and safety warnings. Field methods do not transfer directly to a west-facing balcony.',
      '越南种植经验丰富，却十分零散。网上的草药偏方常缺少学名和安全提示，大田种法也不能直接照搬到朝西的阳台。',
    ),
    t(
      'Người trồng để bán còn gặp câu hỏi khó hơn: giá hôm nay bao nhiêu, nhiều người cùng trồng thì sao, mất mùa thì lỗ đến đâu. Yêu Trồng Cây gom những câu trả lời đó về một chỗ, ghi rõ nguồn và ngày để bạn tự kiểm tra.',
      'People who grow to sell face harder questions: what is the price today, what if everyone plants the same crop, how big is the loss in a bad year? Yeu Trong Cay brings those answers together, with sources and dates you can check yourself.',
      '以种植为生的人面临更难的问题：今天价格多少？大家都种同一种作物怎么办？歉收会亏多少？YeuTrongCay 把这些答案汇集在一起，并注明来源和日期，供您自行核对。',
    ),
  ],
};
