import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "Are my seeds still good? Testing seed germination",
    "url": "https://extension.illinois.edu/blogs/good-growing/2023-01-20-are-my-seeds-still-good-testing-seed-germination",
    "source": "University of Illinois Extension",
    "publishedDate": "2023-01-20"
  },
  {
    "title": "Starting seeds indoors",
    "url": "https://extension.umn.edu/planting-and-growing-guides/starting-seeds-indoors",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Growing peppers",
    "url": "https://extension.umn.edu/vegetables/growing-peppers",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Growing tomatoes in home gardens",
    "url": "https://extension.umn.edu/vegetables/growing-tomatoes",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Enterprise Budgeting",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting",
    "source": "University of Maryland Extension"
  },
  {
    "title": "Starting Vegetable Seeds Indoors",
    "url": "https://extension.umd.edu/resource/starting-vegetable-seeds-indoors",
    "source": "University of Maryland Extension"
  },
  {
    "title": "Planting Vegetable Transplants",
    "url": "https://extension.umd.edu/resource/planting-vegetable-transplants",
    "source": "University of Maryland Extension"
  },
  {
    "title": "How to prevent seedling damping off",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/how-to-prevent-seedling-damping-off",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Should I soak my peas to help germination?",
    "url": "https://extension.umaine.edu/gardening/2020/02/06/soak-peas-to-help-germination/",
    "source": "University of Maine Cooperative Extension",
    "publishedDate": "2020-02-06"
  }
];

interface GuideDraft {
  slug: string;
  group: Group;
  title: Pair;
  subtitle: Pair;
  summary: Pair;
  answer: Pair;
  alt: Pair;
  tags: string[];
  sections: BilingualBlock[];
  steps: BilingualBlock[];
  faqs: BilingualBlock[];
  metrics: [string, string, string, string, string][];
  references: ArticleReference[];
  related: string[];
  botanicalName?: string;
  comparisonTable?: ComparisonTable;
  notice?: Pair;
}
function guide(d: GuideDraft): ArticleFullContent {
  const content = (language: 'vi' | 'en') => d.sections.map((s, i) => `### ${i + 1}. ${s[language === 'vi' ? 0 : 2]}\n\n${s[language === 'vi' ? 1 : 3]}`).join('\n\n');
  return {
    id: `art-nursery-${d.slug}`, slug: d.slug, categorySlug: 'vuon-uom-nhan-giong', subcategorySlug: d.group,
    titleVi: d.title[0], titleEn: d.title[1], subtitleVi: d.subtitle[0], subtitleEn: d.subtitle[1],
    excerptVi: d.summary[0], excerptEn: d.summary[1], directAnswerSnippetVi: d.answer[0], directAnswerSnippetEn: d.answer[1],
    authorName: 'Yeu Trong Cay Editorial Team', authorRoleVi: 'Nội dung biên tập dựa trên nguồn tham khảo', authorRoleEn: 'Source-based editorial guidance',
    lastUpdated: '2026-12-26', isPillar: false, readTimeMinutes: 3,
    coverImage: `/images/editorial/${d.slug}/cover.webp`, coverImageAltVi: d.alt[0], coverImageAltEn: d.alt[1],
    coverImageCaptionVi: 'Minh họa AI cho hướng dẫn; không phải ảnh thí nghiệm, khảo sát hoặc bằng chứng về kết quả.',
    coverImageCaptionEn: 'AI illustration for this guide; not an experimental or field photograph or evidence of results.',
    coverImageCredit: 'Yeu Trong Cay · OpenAI ImageGen', coverImageLicense: 'AI-generated editorial illustration',
    tags: d.tags,
    scientificData: {
      ...(d.botanicalName ? { botanicalName: d.botanicalName } : {}),
      keyMetrics: d.metrics.map(([labelVi, labelEn, value, noteVi, noteEn]) => ({ labelVi, labelEn, value, noteVi, noteEn })),
      ...(d.comparisonTable ? { comparisonTable: d.comparisonTable } : {}),
    },
    sopStepsVi: d.steps.map(([title, description], i) => ({ step: i + 1, title, description })),
    sopStepsEn: d.steps.map(([, , title, description], i) => ({ step: i + 1, title, description })),
    deepContentVi: content('vi'), deepContentEn: content('en'),
    faqsVi: d.faqs.map(([question, answer]) => ({ question, answer })),
    faqsEn: d.faqs.map(([, , question, answer]) => ({ question, answer })),
    references: d.references, relatedArticleSlugs: d.related,
    ...(d.notice ? { urbanSafetyNoticeVi: d.notice[0], urbanSafetyNoticeEn: d.notice[1] } : {}),
  };
}

export const NURSERY_SEED_GUIDES: ArticleFullContent[] = [
  guide({
    slug: "thu-ty-le-nay-mam-hat-cu",
    group: "bat-dau-vuon-uom",
    title: ["Thử hạt giống cũ bằng khăn giấy ẩm và tính tỷ lệ nảy mầm","Test old seeds on damp paper and calculate germination"],
    subtitle: ["Gói hạt mở dở có đáng dành cả khay để gieo?","Is an opened packet worth a whole tray?"],
    summary: ["Lấy mẫu, đếm hạt nhú rễ và đọc kết quả trước khi quyết định gieo cả lô.","Sample a packet and interpret root counts before committing a full tray."],
    answer: ["Chia số hạt nhú rễ cho tổng số hạt thử rồi nhân 100. Dùng kết quả để quyết định gieo thử trên khay. Hạt đã nảy vẫn có thể cho cây yếu.","Divide seeds showing roots by all seeds tested and multiply by 100. Use the result to plan a tray trial. Sprouted seeds may still produce weak plants."],
    alt: ["Hạt trên khăn giấy ẩm trong đĩa thủy tinh","Seeds on damp paper in a glass dish"],
    tags: ["seedlings","seed germination"],
    sections: [
      ["Lấy mẫu từ cả gói","Chỉ nhặt hạt căng nhất sẽ làm mẫu thiên về phần đẹp của gói. Trộn nhẹ rồi lấy rải rác, giữ riêng từng giống và năm mua. Nếu chỉ còn vài hạt quý, gieo thẳng vào từng ô đánh dấu có thể tiết kiệm hơn thử trên giấy rồi bỏ.","Sample across the packet","Picking plump seeds favors the best fraction. Mix gently and sample throughout, keeping varieties and purchase years separate. For a few prized seeds, sowing in marked cells may waste fewer seeds than a disposable paper test."],
      ["Đếm cùng một dấu hiệu","Gấp khăn ẩm quanh hạt và cho vào hộp giữ ẩm tránh nắng trực tiếp. Theo yêu cầu nhiệt và ánh sáng của giống. Chụp ảnh mỗi lần xem, đánh dấu rễ mới trên ảnh để tránh đếm lặp. Hạt chỉ trương nước chưa được tính.","Count the same event","Fold damp paper around seeds in a covered container away from direct sun. Follow variety requirements for warmth and light. Mark new roots on a photo at each check to avoid double counting. Swelling alone does not count."],
      ["Hiểu giới hạn của mẫu nhỏ","Ví dụ 8 trong 10 hạt nhú rễ cho kết quả 80%. Một hạt khác đi làm tỷ lệ đổi 10 điểm phần trăm. Trước khi hẹn giao cây, gieo thử trong giá thể thật và đếm riêng cây đứng khỏe. Các dòng trong bảng là ví dụ xử lý tại nhà, không phải ngưỡng chứng nhận.","Understand a small sample","For example, 8 out of 10 gives 80%. A single seed changes this by 10 percentage points. Before promising delivery, try the actual mix and count sturdy seedlings separately. The table gives home examples, not certification thresholds."],
    ],
    steps: [
      ["Ghi nhãn","Ghi giống, ngày bắt đầu và khoảng nảy mầm trên bao bì.","Label","Record variety, date and packet germination window."],
      ["Làm ẩm","Vắt bớt để nước không đọng dưới hộp.","Moisten","Squeeze out excess to prevent puddles."],
      ["Chốt sổ","Cuối khoảng theo dõi, ghi số đã nảy và số còn lại.","Close","At the end of the window record sprouted and remaining seeds."],
    ],
    faqs: [
      ["Không hạt nào nảy thì bỏ?","Xem lại yêu cầu ngủ nghỉ, ánh sáng và nhiệt trước khi thử lại.","Discard after zero germination?","Check dormancy, light and heat before repeating."],
      ["Khăn bị khô thì sao?","Đánh dấu lần thử bị gián đoạn và làm lại.","What if paper dries?","Flag the interruption and repeat."],
    ],
    metrics: [
      ["Mẫu thử","Sample","10","Hạt cùng lô","Seeds from one lot"],
      ["Độ thay đổi","Step size","10","Điểm phần trăm mỗi hạt","Percentage points per seed"],
    ],
    comparisonTable: {"headersVi":["Hạt nhú rễ/10","Tỷ lệ","Bước tiếp"],"headersEn":["Rooted seeds/10","Rate","Next step"],"rowsVi":[["9","90%","Thử trên khay"],["6","60%","Lấy thêm mẫu"],["0","0%","Rà điều kiện"]],"rowsEn":[["9","90%","Tray trial"],["6","60%","Repeat sampling"],["0","0%","Review conditions"]]},
    related: ["ngam-hat-hay-gieo-thang","gieo-hat-tren-khay-uom","lap-lich-nhan-giong-theo-nhu-cau"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "chon-khay-uom-50-72-105-128-lo",
    group: "bat-dau-vuon-uom",
    title: ["Khay ươm 50, 72, 105 hay 128 lỗ? Chọn theo bầu rễ và lịch trồng","Choosing a 50, 72, 105 or 128 cell tray by root space and planting date"],
    subtitle: ["Đo mặt kệ trước khi tính số cây.","Measure the bench before counting plants."],
    summary: ["So sánh sức chứa, dung tích ô và chỗ sang bầu khi lịch trồng lùi.","Compare capacity, cell volume and potting space if planting slips."],
    answer: ["Với cùng diện tích, nhiều ô thường để lại ít chỗ hơn cho mỗi cây. Xem cả độ sâu và thể tích ô. Ưu tiên ô rộng nếu cây phải chờ lâu.","For a given area more cells usually leave less space per plant. Check depth and volume. Favor larger cells for long holding periods."],
    alt: ["Hai khay đen có kích cỡ ô khác nhau","Black trays with different cell sizes"],
    tags: ["seedlings","plug trays"],
    sections: [
      ["Đừng suy dung tích từ số lỗ","Hai khay 72 lỗ có thể khác độ sâu và độ thuôn đáy. Xin thông số mL mỗi ô, đo cả vành rồi đặt thử cùng khay hứng. Nếu thiếu thông số, đong lượng giá thể rời lấp đầy vài ô và lấy trung bình, giữ cùng cách gạt mặt.","Count cannot tell you volume","Two 72 cell trays can differ in depth and taper. Ask for mL per cell, measure rims and fit the drainage pan. Without specifications, measure loose mix filling several cells and average it, leveling each the same way."],
      ["Tính theo đơn cụ thể","Giả sử cần 100 vị trí gieo riêng. Khay 105 lỗ dư 5 ô. Hai khay 50 lỗ vừa đủ và có thể chia đợt gieo. Bảng giả định mọi ô đều dùng được. Nếu khách cần đủ 100 cây đạt, phải dự trù hao hụt bằng số liệu của vườn.","Plan an order","For 100 positions a 105 cell tray leaves 5 spare. Two 50 cell trays fit exactly and allow staggered starts. The table assumes all cells work. For an order of 100 acceptable plants, budget for losses using nursery records."],
      ["Thử trước khi mua nhiều","Ươm cùng giống ở hai cỡ ô. Ghi khi ô mép khô, ngày lá chạm nhau và lúc rễ giữ bầu. Với ớt và cà chua phải chờ chỗ trồng, dự trù chỗ sang chậu. Khay nhỏ chỉ tiết kiệm diện tích đến lúc phải giãn cây.","Trial before buying in bulk","Try one variety in two cell sizes. Record edge drying, leaf contact and plug cohesion. Reserve pot space for peppers and tomatoes awaiting beds. Small cells save space only until plants need spacing."],
    ],
    steps: [
      ["Đo","Kiểm tra vành khay và đường thoát nước.","Measure","Check rim and drainage."],
      ["Tính","Chia số vị trí cần cho số ô dùng được, làm tròn lên.","Calculate","Divide positions by usable cells and round up."],
      ["Chừa chỗ","Xếp thử chậu ở cỡ giao.","Reserve space","Fit pots at dispatch size."],
    ],
    faqs: [
      ["Khay dày có hợp xà lách?","Thử nếu có thể chuyển trước khi lá chen và rễ đan chặt.","Dense tray for lettuce?","Trial if moving before crowding and tangling."],
      ["Bao lâu sang bầu?","Xem rễ và tán của giống thay vì đặt hạn chung.","When to pot up?","Check roots and canopy for each crop."],
    ],
    metrics: [
      ["Nhu cầu mẫu","Sample demand","100","Vị trí gieo","Sowing positions"],
      ["Mật độ dự kiến","Planned density","1","Cây mỗi ô","Plant per cell"],
    ],
    comparisonTable: {"headersVi":["Ô mỗi khay","Số khay","Ô dư"],"headersEn":["Cells per tray","Trays","Spare cells"],"rowsVi":[["50","2","0"],["72","2","44"],["105","1","5"],["128","1","28"]],"rowsEn":[["50","2","0"],["72","2","44"],["105","1","5"],["128","1","28"]]},
    related: ["gieo-hat-tren-khay-uom","vuon-uom-10m2-diem-hoa-von","bo-tri-goc-vuon-uom-tai-nha"],
    references: [sources[5], sources[1]],
  }),
  guide({
    slug: "ngam-hat-hay-gieo-thang",
    group: "ky-thuat-nhan-giong",
    title: ["Ngâm ủ hạt giống hay gieo thẳng? Chọn theo từng loại hạt","Soak, pre-sprout or sow dry? Choose by seed type"],
    subtitle: ["Đậu Hà Lan và xà lách cần chuẩn bị khác nhau.","Peas and lettuce call for different preparation."],
    summary: ["Phân biệt ngâm nước, ủ giấy và gieo vào giá thể đã làm ẩm.","Distinguish soaking, paper sprouting and sowing into moist mix."],
    answer: ["Có thể ngâm đậu Hà Lan qua đêm trong nước hơi ấm để hạt hút nước nhanh hơn. Với xà lách, ớt và cà chua có thể gieo khô theo bao bì. Kiểm tra hướng dẫn riêng cho hạt đã xử lý.","Peas can soak overnight in lukewarm water to speed hydration. Lettuce, peppers and tomatoes can be sown dry following packet directions. Check instructions for treated seeds."],
    alt: ["Bát đậu ngâm cạnh hạt nhỏ trên giấy","Peas soaking beside tiny seeds on paper"],
    tags: ["seedlings","seed soaking"],
    sections: [
      ["Ba thao tác khác nhau","Ngâm giúp hạt hút nước trước khi gieo. Ủ trên giấy cho phép thấy rễ đầu tiên nhưng thêm một lần di chuyển khi rễ rất mảnh. Gieo khô nghĩa là bỏ qua bước ngâm, giá thể vẫn cần ẩm. Hạt nhỏ khó cầm thường dễ quản lý hơn khi gieo ngay tại ô.","Three operations","Soaking starts hydration. Paper sprouting reveals the first root but adds handling when roots are delicate. Dry sowing skips soaking while still requiring moist mix. Tiny seeds are easier to handle directly in cells."],
      ["Chuẩn bị đậu cho buổi sáng","Khi đã có chỗ gieo, lấy đúng lượng cần dùng sáng hôm sau. Theo Đại học Maine có thể ngâm đậu Hà Lan qua đêm. Vớt ra gieo vào đất phù hợp và duy trì ẩm đến khi mọc. Tránh áp thời gian đó cho mọi loại hạt.","Peas for the morning","Once the bed is ready take only what you can sow next morning. University of Maine guidance allows an overnight pea soak. Drain and sow in suitable soil and maintain moisture to emergence. Avoid transferring that timing to other crops."],
      ["Ngâm có đáng công?","Chia hạt cùng lô thành hai phần bằng nhau. Ngâm một phần, giữ phần kia khô rồi gieo cùng lúc và cùng độ sâu. Ghi ngày bắt đầu mọc và số cây đứng vững cuối kỳ. Nhóm nhú sớm hơn vẫn có thể cho cùng số cây sử dụng được.","Does soaking pay off?","Split one lot equally. Soak one portion and keep the other dry. Sow together at equal depth. Record first emergence and final sturdy plants. Earlier emergence can still yield the same usable count."],
    ],
    steps: [
      ["Đọc gói","Tìm chỉ dẫn xử lý sẵn và độ sâu.","Read","Check pretreatment and depth."],
      ["Tách lô","Ghi nhãn trước khi làm ướt.","Separate","Label treatments before wetting."],
      ["Gieo","Chuẩn bị khay ẩm đã thoát nước.","Sow","Prepare moist drained trays."],
    ],
    faqs: [
      ["Hạt nổi là hỏng?","Thử nảy mầm trước khi loại.","Discard floating seeds?","Test germination first."],
      ["Phải đợi nứt nanh?","Có thể gieo đậu ngay sau ngâm.","Wait for a root?","Sow peas directly after soaking."],
    ],
    metrics: [
      ["Nhóm thử","Trial groups","2","Ngâm và khô","Soaked and dry"],
      ["Lô hạt","Seed lot","1","Cùng giống","Same variety"],
    ],
    comparisonTable: {"headersVi":["Hạt","Chuẩn bị","Lúc gieo"],"headersEn":["Seed","Preparation","Sowing"],"rowsVi":[["Đậu Hà Lan","Có thể ngâm","Để ráo"],["Xà lách","Gieo khô","Phủ rất mỏng nếu cần"],["Ớt và cà chua","Gieo khô","Theo bao bì"]],"rowsEn":[["Pea","Optional soak","Drain"],["Lettuce","Sow dry","Barely cover if needed"],["Pepper and tomato","Sow dry","Follow packet"]]},
    related: ["thu-ty-le-nay-mam-hat-cu","gieo-hat-tren-khay-uom","uom-ot-tu-hat"],
    references: [sources[8], sources[5], sources[2], sources[3]],
  }),
  guide({
    slug: "gieo-hat-tren-khay-uom",
    group: "ky-thuat-nhan-giong",
    title: ["Gieo hạt trên khay ươm sao cho đều độ sâu và không trôi hạt","Sow a plug tray evenly without washing seeds away"],
    subtitle: ["Thử một hàng trước khi gieo cả khay.","Test one row before filling the tray."],
    summary: ["Chuẩn bị mặt ô, chọn lớp phủ và kiểm tra tưới ở mép khay.","Prepare cells, choose cover and check edge watering."],
    answer: ["Làm ẩm giá thể trước, gạt phẳng rồi gieo theo độ sâu trên gói. Dùng tia mịn để giữ hạt tại chỗ. Tránh lấp kín hạt cần sáng.","Premoisten and level the mix, then follow packet depth. Mist finely to keep seeds in place. Avoid burying light-requiring seeds."],
    alt: ["Hạt trong từng hõm nhỏ trên khay ươm","Seeds in shallow depressions across a tray"],
    tags: ["seedlings","sowing depth"],
    sections: [
      ["Độ sâu tính từ đâu?","Đo từ hạt đến mặt lớp phủ sau gieo. Nếu ấn hạt xuống rồi thêm lớp phủ dày, hạt có thể nằm sâu hơn dự định. Đặt khay ngang, làm ẩm đều và gạt nhẹ. Chừa mép nhỏ để nước không cuốn hạt sang ô bên.","Where does depth start?","Measure from seed to finished surface. Pushing down and adding thick cover can bury seeds too deeply. Level the tray, moisten evenly and skim lightly. Leave a small rim to prevent water sweeping seeds into adjacent cells."],
      ["Làm mẫu theo giống","Với ớt và cà chua, Đại học Minnesota dùng khoảng 6 mm. Đánh dấu trên que để tạo các hõm giống nhau. Với xà lách, đặt trên mặt và ấn nhẹ cho tiếp xúc hoặc phủ rất mỏng. Tách khay nếu cách giữ ẩm khác nhau.","Make a depth guide","Minnesota guidance uses about 6 mm for peppers and tomatoes. Mark a stick for matching holes. Lettuce can sit on the surface with gentle pressure for contact or a very thin cover. Separate trays if moisture management differs."],
      ["Đọc các khoảng trống","Ô trống thành dải ở mép gợi ý nên kiểm tra gió và tốc độ khô. Hạt tụ về một phía sau tưới gợi ý khay nghiêng hoặc tia mạnh. Trước khi gieo bù, xem lại thời gian mọc và mở thử một ô để kiểm tra độ sâu.","Read gaps","Empty edge strips warrant wind and drying checks. Clustering after watering suggests a slope or forceful jet. Before resowing, review the emergence window and inspect depth in one empty cell."],
    ],
    steps: [
      ["Nạp khay","Dùng khay sạch thoát nước và giá thể tơi.","Fill","Use clean draining trays and airy mix."],
      ["Gieo thử","Xem lớp phủ sau lần tưới đầu.","Test","Check cover after watering."],
      ["Khi mọc","Bỏ nắp giữ ẩm và cho ánh sáng đều.","At emergence","Remove cover and provide even light."],
    ],
    faqs: [
      ["Cần nén mạnh?","Chỉ ép nhẹ để giữ khoảng khí.","Pack firmly?","Press lightly to preserve air spaces."],
      ["Tưới từ đáy được không?","Có, nhấc ra để ráo khi đủ ẩm.","Bottom water?","Yes, lift and drain once moist."],
    ],
    metrics: [
      ["Hàng thử","Test row","1","Kiểm tra tia tưới","Check spray"],
      ["Độ sâu mẫu","Example depth","≈6 mm","Ớt và cà chua","Pepper and tomato"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Kiểm tra","Điều chỉnh"],"headersEn":["Sign","Check","Adjustment"],"rowsVi":[["Hạt trôi","Tia tưới","Phun mịn"],["Mép khô","Gió","Che gió"],["Đọng nước","Lỗ thoát","Để ráo"]],"rowsEn":[["Drift","Water jet","Fine spray"],["Dry edge","Draft","Shelter"],["Puddles","Drainage","Drain"]]},
    related: ["chon-khay-uom-50-72-105-128-lo","uom-ot-tu-hat","uom-ca-chua-tu-hat"],
    references: [sources[5], sources[1], sources[2], sources[3]],
  }),
  guide({
    slug: "uom-ot-tu-hat",
    group: "nhan-giong-tung-cay",
    title: ["Ươm ớt từ hạt đến khi cây con đủ sức ra vườn","Raise chilli peppers from seed to garden-ready plants"],
    subtitle: ["Điều chỉnh nhiệt trước mọc và ánh sáng sau mọc.","Manage warmth before emergence and light afterwards."],
    summary: ["Theo dõi nhiệt trong ô ươm, nhận biết lá thật và chọn thời điểm chuyển cây.","Track mix temperature, identify true leaves and decide when to transplant."],
    answer: ["Gieo ớt sâu khoảng 6 mm trong giá thể sạch, giữ ẩm đều. Cho ánh sáng từ trên khi cây mọc và giãn cây khi có lá thật. Kiểm tra gốc, rễ và sức chịu nắng trước khi trồng.","Sow peppers about 6 mm deep in clean mix and maintain moisture. Provide overhead light at emergence and space at true leaves. Check stem bases, roots and sun tolerance before planting."],
    alt: ["Cây ớt non trong chậu cạnh quả ớt đỏ","Young pepper plants in pots beside a red chilli"],
    tags: ["seedlings","chilli peppers"],
    sections: [
      ["Đo nhiệt trong khay","Đại học Minnesota dùng khoảng 27–32 °C trong khay trước khi ớt mọc. Đây là tham khảo cho thiết bị sưởi. Ban công nóng có thể đã đủ ấm. Đo ở độ sâu gieo vào lúc nắng mạnh trước khi thêm nhiệt, nhất là với khay đen có nắp.","Measure inside the tray","Minnesota guidance uses about 27–32 °C in the flat until emergence. This describes a heated setup. A warm balcony may already supply enough heat. Measure at seed depth in peak sun before adding warmth, especially under a black tray cover."],
      ["Khi một đầu khay mọc trước","Đưa cây đã nhú ra sáng, tránh giữ kín cả khay chờ ô cuối. Nếu dùng cốc rời, chuyển riêng cốc đã mọc. Lá mầm là cặp lá đầu tiên. Khi lá thật xuất hiện ở giữa, tách cây chen trước khi rễ quấn, nâng dưới bầu thay vì kéo thân.","Uneven emergence","Give early seedlings light instead of covering the entire tray for the last cells. Move emerged cups separately. The first pair are seed leaves. When true leaves appear between them, separate crowded plants before roots tangle, supporting plugs from below."],
      ["Chọn cây trồng trước","Ưu tiên cây đứng chắc, lá mới mở bình thường và rễ tơ giữ bầu. Nếu cây ra nụ quá sớm khi vẫn phải dưỡng lâu, có thể ngắt cụm nụ đầu theo hướng dẫn cho ớt. Tập quen nắng và gió, hoãn chuyển nếu cây còn rũ lâu.","Select the first transplants","Choose sturdy plants with normal new leaves and fine roots holding the mix. If buds appear very early during an extended wait, early clusters can be pinched following pepper guidance. Acclimate to sun and wind. Delay planting for persistent wilt."],
    ],
    steps: [
      ["Gieo riêng","Ghi giống và ngày theo hàng.","Separate","Record variety and date by row."],
      ["Quan sát","Kiểm tra dưới mặt trước khi tưới.","Observe","Check below the surface before watering."],
      ["Chuyển","Chọn chiều dịu, tưới trước và sau trồng.","Move","Choose a mild afternoon, water before and after planting."],
    ],
    faqs: [
      ["Cần thảm sưởi?","Không cần thêm nhiệt khi khay đã đủ ấm.","Heat mat needed?","No extra heat if warm enough."],
      ["Cây nghiêng về cửa sổ?","Tăng sáng đều trên tán và giãn chậu.","Leaning toward a window?","Improve overhead light and space pots."],
    ],
    metrics: [
      ["Độ sâu","Depth","≈6 mm","Theo giống","Check variety"],
      ["Trước mọc","Before emergence","27–32 °C","Nhiệt tham khảo trong khay","Example tray temperature"],
    ],
    comparisonTable: {"headersVi":["Giai đoạn","Quan sát","Việc làm"],"headersEn":["Stage","Observe","Action"],"rowsVi":[["Chưa mọc","Nhiệt và ẩm","Đo trong ô"],["Lá thật","Tán giao","Giãn chậu"],["Ra vườn","Bầu chắc","Luyện nắng"]],"rowsEn":[["Before emergence","Heat and moisture","Measure in cell"],["True leaves","Overlap","Space pots"],["Planting","Stable plug","Acclimate"]]},
    related: ["cay-con-bi-vong-cao","luyen-cay-con-truoc-khi-trong","phan-loai-cay-giong-truoc-khi-ban"],
    references: [sources[2], sources[6]],
  }),
  guide({
    slug: "uom-ca-chua-tu-hat",
    group: "nhan-giong-tung-cay",
    title: ["Ươm cà chua từ hạt để cây đứng vững và rễ giữ bầu","Grow sturdy tomato seedlings with roots that hold the plug"],
    subtitle: ["Đọc lá mới và rễ để chọn lúc sang chậu.","Use new leaves and roots to time potting up."],
    summary: ["Theo dõi cà chua từ khi gieo đến lúc bầu đủ chắc để chuyển.","Follow tomatoes from sowing to a plug ready for transplanting."],
    answer: ["Gieo sâu khoảng 6 mm, cho ánh sáng đều từ khi mọc và giãn cây lúc ra lá thật. Khi rễ giữ bầu mà chưa quấn dày, xem cây cần chậu lớn hơn hay đã sẵn sàng ra vườn.","Sow about 6 mm deep, provide even light from emergence and space at true leaves. Once roots hold the plug without matting, decide between a larger pot and planting out."],
    alt: ["Cà chua non có lá xẻ thùy trong chậu đen","Young tomatoes with divided leaves in black pots"],
    tags: ["seedlings","tomatoes"],
    sections: [
      ["Tính từ chỗ trồng cuối","Nếu chậu lớn vẫn đang trồng vụ trước, tính cả thời gian chờ. Gieo quá sớm dễ khiến cây chen tán khi chỗ mới chưa sẵn. Chia đợt theo ngày dọn chậu và ghi giống trên từng hàng, nhất là khi trồng cả giống lùn lẫn giống cao.","Plan from the final pot","Allow for the previous crop occupying the final pots. Starting too early can crowd the canopy before space opens. Stagger sowing by expected availability and label each row, especially with dwarf and tall varieties together."],
      ["Khi lá mầm mở","Đại học Minnesota dùng khoảng 24–29 °C trong khay để nảy mầm. Sau mọc, ưu tiên ánh sáng phủ đều thay vì ủ nóng. So cây cùng giống ở giữa và mép khay. Nếu lá mới thưa trên đoạn thân dài, kiểm tra bóng che và giãn chậu.","At emergence","Minnesota guidance uses roughly 24–29 °C in the flat for germination. Prioritize even light after emergence over continued heating. Compare the same variety at center and edge. If new leaves grow far apart check shadows and space pots."],
      ["Thử nhấc bầu","Làm ẩm vừa rồi đẩy một bầu từ đáy. Nếu giá thể rời, dùng thìa đỡ khi cần tách sớm. Nếu rễ giữ khối và cây phải chờ, sang chậu thoát nước lớn hơn. Cà chua khỏe có thể ra rễ trên thân được vùi khi trồng. Không vùi phần gốc đang mềm bệnh.","Lift a sample","Moisten lightly and push one plug from below. If crumbly use a spoon for early separation. If roots hold and planting must wait, move to a larger draining pot. Healthy tomatoes can root along buried stems at planting. Never bury a soft diseased base."],
    ],
    steps: [
      ["Đánh dấu","Ghi ngày mọc theo hàng.","Mark","Record emergence by row."],
      ["Giãn tán","Tách cây khi ra lá thật, đỡ dưới bầu.","Space","Separate at true leaves, supporting roots."],
      ["Kiểm lại","Theo dõi lá mới và ẩm giữa bầu cũ.","Recheck","Monitor new leaves and moisture inside the old plug."],
    ],
    faqs: [
      ["Cây cao nhất tốt nhất?","So cùng giống, chọn thân chắc và lá khỏe.","Tallest best?","Compare within variety for sturdy stems and healthy leaves."],
      ["Rễ ló đáy phải sang chậu?","Xem thêm mặt bên bầu và thời gian phải chờ.","Pot up at first root?","Check plug sides and remaining wait."],
    ],
    metrics: [
      ["Độ sâu","Depth","≈6 mm","Theo bao bì","Check packet"],
      ["Trước mọc","Before emergence","24–29 °C","Khoảng tham khảo","Reference range"],
    ],
    comparisonTable: {"headersVi":["Bầu","Tán","Quyết định"],"headersEn":["Plug","Canopy","Decision"],"rowsVi":[["Rời","Thoáng","Dưỡng tiếp"],["Liền","Chen","Giãn hoặc sang chậu"],["Liền","Đã luyện","Trồng nếu phù hợp"]],"rowsEn":[["Loose","Open","Grow on"],["Cohesive","Crowded","Space or pot up"],["Cohesive","Hardened","Plant if suitable"]]},
    related: ["cay-con-bi-vong-cao","luyen-cay-con-truoc-khi-trong","sang-chau-duong-cay-sau-ra-re"],
    references: [sources[3], sources[5], sources[6]],
  }),
  guide({
    slug: "cay-con-bi-vong-cao",
    group: "cham-soc-cay-giong",
    title: ["Cây con bị vống cao, thân yếu và nghiêng ngả phải làm sao?","How to help tall weak seedlings leaning toward the light"],
    subtitle: ["Xem cổ rễ trước khi chỉnh ánh sáng.","Check the stem base before changing light."],
    summary: ["Phân biệt cây vươn dài với cây đổ vì tổn thương sát mặt giá thể.","Distinguish stretching from collapse caused by damage at the soil line."],
    answer: ["Nếu thân dài nhưng gốc chắc, kiểm tra hướng sáng và khoảng cách cây. Nếu gốc mềm, thắt như sợi chỉ và cây đổ, tách phần nghi bệnh để kiểm tra nguy cơ chết rạp.","For long stems with firm bases review light direction and spacing. Isolate plants with soft threadlike bases and collapse for a damping-off assessment."],
    alt: ["Thân cây con dài mảnh nghiêng về cửa sổ","Slender elongated seedlings leaning toward a window"],
    tags: ["seedlings","leggy seedlings"],
    sections: [
      ["Nhìn ngang mặt khay","Cúi ngang mép để thấy đoạn thân ngay trên giá thể. Cây nghiêng đồng loạt về cửa sổ nhưng gốc chắc gợi ý ánh sáng lệch. Cây rạp thành mảng, gốc sũng và teo lại cần xử lý riêng. Một bức ảnh chưa đủ xác định tác nhân gây bệnh.","Look across the surface","Lower your view to tray level to see stems above the mix. Uniform leaning with firm bases suggests directional light. Patches of collapse with wet constricted stems need separate attention. A photo alone cannot identify a pathogen."],
      ["So giữa khay với mép","Chọn cây cùng giống và ngày mọc. Nếu cây ở giữa dài hơn, xem lá có che nhau hoặc kệ trên chắn sáng không. Giãn bầu và bố trí ánh sáng phủ cả mép. Xoay khay chỉ đổi hướng cây vươn nếu tổng ánh sáng vẫn thiếu.","Compare center and edge","Match variety and emergence date. If middle plants are longer check overlapping leaves and shadows from shelves. Increase spacing and spread light to edges. Turning a tray only redirects growth if overall light remains low."],
      ["Đánh giá phần mọc sau","Chụp ngang vị trí lá trên cùng. So đoạn thân mới và khả năng tự đứng lần sau. Thân cũ không ngắn lại. Đừng ép cây héo để kìm cao. Khi gốc đã nhũn và đổ, loại cây bị hại, tách khay và tránh dùng chung nước hứng.","Assess later growth","Photograph upper leaves from the side. Compare new stem length and self-support next time. Old stems will not shorten. Avoid forcing wilt to control height. Remove collapsed plants with mushy bases, separate trays and prevent shared drainage."],
    ],
    steps: [
      ["Sàng lọc","Tách ô có thân thắt hoặc nhũn.","Screen","Separate cells with pinched or mushy stems."],
      ["Chỉnh vị trí","Tăng sáng từ từ để tránh cháy lá.","Adjust position","Increase light gradually to avoid scorch."],
      ["Ghi ảnh","Chụp cùng góc và mốc chiều cao.","Photograph","Use a consistent angle and height reference."],
    ],
    faqs: [
      ["Có chống que được không?","Que chỉ đỡ tạm, vẫn cần chỉnh sáng.","Can a stake help?","Temporary support still leaves light to fix."],
      ["Vùi thân mọi cây?","Không áp dụng cách trồng sâu của cà chua cho mọi loài.","Bury all stems?","Deep planting for tomatoes does not apply to every species."],
    ],
    metrics: [
      ["Vị trí so sánh","Comparison zones","2","Giữa và mép","Center and edge"],
      ["Góc ảnh","Photo angle","1","Giữ cố định","Keep constant"],
    ],
    comparisonTable: {"headersVi":["Biểu hiện","Kiểm tra","Ưu tiên"],"headersEn":["Sign","Check","Priority"],"rowsVi":[["Nghiêng một hướng","Cửa sổ","Sáng đều"],["Giữa khay vống","Chồng lá","Giãn cây"],["Gốc mềm","Thắt thân","Cách ly"]],"rowsEn":[["One-sided lean","Window","Even light"],["Tall center","Leaf overlap","Spacing"],["Soft base","Constriction","Isolate"]]},
    related: ["gieo-hat-tren-khay-uom","luyen-cay-con-truoc-khi-trong","phong-benh-chet-rap-cay-con"],
    references: [sources[5], sources[7]],
  }),
  guide({
    slug: "luyen-cay-con-truoc-khi-trong",
    group: "cham-soc-cay-giong",
    title: ["Luyện cây con trước khi trồng ngoài trời với lịch mẫu 14 ngày","A flexible 14-day plan for hardening off seedlings"],
    subtitle: ["Từ góc có mái che đến vị trí trồng thật.","From a sheltered corner to the final growing site."],
    summary: ["Tăng dần thời gian ngoài trời, đọc phản ứng của lá và biết khi nào cần lùi lịch.","Extend outdoor exposure, read leaf responses and decide when to slow down."],
    answer: ["Bắt đầu ở nơi sáng có bóng che và khuất gió. Tăng dần thời gian ngoài trời rồi thêm nắng nhẹ khi cây vẫn đứng khỏe. Giữ bầu đủ ẩm và lùi một bước nếu lá rũ kéo dài hay xuất hiện vết cháy.","Start in bright shade sheltered from wind. Extend outdoor time and add mild sun while plants remain sturdy. Keep plugs moist and step back for persistent wilt or scorch."],
    alt: ["Khay rau non dưới lưới che cạnh khoảng sân có nắng","Vegetable starts under shade netting beside a sunny courtyard"],
    tags: ["seedlings","hardening off"],
    sections: [
      ["Cây đang quen điều gì?","Cây sau cửa kính có thể đã nhận nhiều sáng nhưng ít gió. Cây dưới lưới ngoài sân có thể quen gió mà chưa chịu được nắng trực tiếp. Ghi lại nơi cũ và chỗ trồng mới vào cùng giờ để chọn yếu tố cần tăng trước. Cây đã quen vị trí cuối có thể cần ít thời gian hơn.","What has the plant experienced?","A bright window can offer little wind. A netted yard can expose seedlings to breezes but little direct sun. Compare old and new sites at the same hour to choose what to introduce first. Plants already used to the final site may need less time."],
      ["Dùng lịch như một phép thử","Lịch dưới đây là ví dụ biên tập dựa trên nguyên tắc tăng dần trong khoảng hai tuần của Đại học Minnesota. Ở sân nóng, chọn sáng sớm và tránh nền hấp nhiệt. Ngày âm u dài không cho biết cây sẽ chịu được nắng trưa. Sau đợt mưa, thử lại một buổi nắng nhẹ.","Treat the schedule as a trial","The table is an editorial example based on Minnesota’s gradual two-week approach. In hot yards choose early mornings and avoid heated paving. A long cloudy day says little about midday sun tolerance. Reintroduce gentle sun after rainy weather."],
      ["Khi nào nên dừng?","Kiểm tra độ ẩm bên trong bầu lúc mang ra và lúc thu về. Nếu lá rũ dù bầu ẩm, đưa cây về bóng che, xem lại gió và nhiệt trước khi tưới thêm. Nếu gốc mềm hoặc cây không hồi, tách ra kiểm tra. Chọn buổi dịu, ít gió để trồng và theo dõi đến sáng hôm sau.","When to pause","Check inside the plug on the way out and on return. If leaves droop in moist mix, move to shade and review heat and wind before adding water. Isolate plants with soft bases or poor recovery. Plant in mild calm conditions and check again next morning."],
    ],
    steps: [
      ["Chọn nhóm thử","Giữ một nhóm cùng giống ở chỗ cũ để so sánh.","Trial a group","Keep a comparable group in the old spot."],
      ["Tăng dần","Tăng thời gian trước, sau đó tăng nắng nhẹ.","Increase gradually","Extend time first and then add gentle sun."],
      ["Chốt ngày","Chỉ trồng khi cây ổn định và dự báo thuận lợi.","Choose the day","Plant only when stable and weather permits."],
    ],
    faqs: [
      ["Phải để cây héo mới cứng?","Không. Tránh để bầu khô kiệt.","Is wilting required?","No. Avoid drying plugs out."],
      ["Có để qua đêm ngay?","Chờ thời tiết đêm phù hợp với giống và cây đã thích nghi.","Leave out overnight immediately?","Wait for suitable night conditions and acclimation."],
    ],
    metrics: [
      ["Lịch mẫu","Sample plan","14","Ngày, điều chỉnh theo cây","Days, adapt to plants"],
      ["Mốc xem bầu","Plug checks","2","Lúc ra và về, thêm khi nóng","Out and back, more in heat"],
    ],
    comparisonTable: {"headersVi":["Ngày mẫu","Mức tiếp xúc","Điều kiện tiến tiếp"],"headersEn":["Example days","Exposure","Advance when"],"rowsVi":[["1–3","Vài giờ râm","Lá đứng"],["4–7","Thêm nắng sớm","Không cháy"],["8–11","Ở ngoài lâu hơn","Bầu giữ ẩm"],["12–14","Gần điều kiện thật","Cây ổn định"]],"rowsEn":[["1–3","A few shaded hours","Leaves upright"],["4–7","Add early sun","No scorch"],["8–11","Longer outdoors","Plugs retain moisture"],["12–14","Near final site conditions","Stable plants"]]},
    related: ["uom-ca-chua-tu-hat","phan-loai-cay-giong-truoc-khi-ban","sang-chau-duong-cay-sau-ra-re"],
    references: [sources[1], sources[6]],
  }),
  guide({
    slug: "phan-loai-cay-giong-truoc-khi-ban",
    group: "kinh-doanh-cay-giong",
    title: ["Phân loại cây giống trước khi bán bằng phiếu kiểm tra từng lô","Grade vegetable seedlings before sale with a batch checklist"],
    subtitle: ["Tách cây giao ngay, cây dưỡng tiếp và cây loại khỏi đơn.","Separate dispatch, holding and rejection decisions."],
    summary: ["Kiểm tra từ nhãn giống đến bầu rễ để chốt số lượng có thể giao trong ngày.","Check labels through root plugs to confirm the quantity available today."],
    answer: ["Đối chiếu giống, kiểm tra gốc và lá rồi xem bầu có chịu được vận chuyển. Cây còn nhỏ nhưng khỏe có thể dưỡng tiếp. Cây nghi bệnh cần cách ly khỏi lô giao. Ghi từng cây vào đúng một nhóm ở mỗi lần kiểm.","Check identity, stems, leaves and plug stability for transport. Small healthy plants can grow on. Isolate suspected disease from dispatch stock. Count each plant in exactly one group per inspection."],
    alt: ["Ba cây rau non với bầu đất và rễ tơ lộ rõ","Three vegetable seedlings with visible plugs and fine roots"],
    tags: ["seedlings","transplant quality"],
    sections: [
      ["Thống nhất tiêu chí với người nhận","Trước khi nhổ bầu mẫu, đối chiếu tên giống, cỡ ô, số cây và nơi khách sẽ trồng. Một cây khỏe trong nhà lưới vẫn cần luyện nếu khách định đem ra ruộng ngay. Phiếu này phục vụ kiểm tra nội bộ cây rau, không xác nhận phẩm cấp pháp lý hay tình trạng sạch bệnh.","Agree on buyer expectations","Before removing a sample, verify variety, cell size, quantity and planting site. A healthy sheltered plant may need hardening before immediate field use. This vegetable checklist is an internal tool and cannot certify regulatory grade or freedom from disease."],
      ["Xem cả mặt dưới và bầu rễ","Quan sát từng cây, lật mặt dưới lá và nhìn sát cổ rễ. Lấy mẫu bầu từ mép, giữa và vùng sinh trưởng khác thường. Rễ tơ sáng màu giữ vừa khối là dấu hiệu thuận lợi. Một vài rễ chạy quanh đáy khác với lớp rễ quấn dày cứng. Mở rộng kiểm tra nếu mẫu không đồng đều.","Check undersides and roots","Inspect each plant, looking under leaves and at the stem base. Sample plugs from edges, center and uneven patches. Light fibrous roots holding the mix are favorable. A few circling roots differ from a dense rigid mat. Expand checks if samples vary."],
      ["Khóa số trước khi đóng gói","Ví dụ giả định, 60 cây gồm 46 cây đạt, 10 cây dưỡng và 4 cây loại khỏi đơn. Khách đặt 50 thì thiếu 4 cây. Báo số thực giao và đề nghị giao bổ sung sau khi kiểm lại. Với cây nghi bệnh, ghi rõ vị trí cách ly và kiểm tra các ô lân cận.","Reconcile before packing","In a hypothetical lot of 60, there are 46 ready, 10 held and 4 rejected for this order. An order for 50 is short by 4. Report actual availability and offer a later balance after inspection. Record isolation locations for suspect plants and check adjacent cells."],
    ],
    steps: [
      ["Lập phiếu","Ghi mã lô, giống, ngày kiểm, người kiểm và đơn hàng.","Open the sheet","Enter batch, variety, date, inspector and order."],
      ["Phân luồng","Đặt từng nhóm lên khay có nhãn riêng và ghi lý do.","Sort","Use labeled trays and record reasons."],
      ["Đối soát","Cộng các nhóm, ghi ngày xem lại và ký xác nhận số giao.","Reconcile","Sum groups, set review dates and sign off dispatch quantity."],
    ],
    faqs: [
      ["Cây mất nhãn xử lý sao?","Giữ riêng đến khi xác minh được giống từ hồ sơ.","Lost label?","Hold separately until records confirm identity."],
      ["Cây dưỡng có tính vào tồn bán ngay?","Chỉ chuyển sang nhóm đạt sau lần kiểm mới.","Count held plants as available?","Move to ready stock only after reinspection."],
    ],
    metrics: [
      ["Lô ví dụ","Example lot","60","Cây được kiểm","Plants inspected"],
      ["Có thể giao","Ready to dispatch","46","Cây đạt trong ví dụ","Plants passing in example"],
    ],
    comparisonTable: {"headersVi":["Nhóm","Dấu hiệu","Ghi trên phiếu"],"headersEn":["Group","Sign","Record"],"rowsVi":[["Đạt","Thân chắc, bầu liền","Số giao"],["Dưỡng","Khỏe nhưng bầu rời","Ngày kiểm lại"],["Loại khỏi đơn","Gốc nhũn hoặc gãy","Lý do và xử lý"]],"rowsEn":[["Ready","Firm stem, stable plug","Dispatch count"],["Hold","Healthy but loose plug","Recheck date"],["Reject for order","Soft or broken base","Reason and action"]]},
    related: ["luyen-cay-con-truoc-khi-trong","vuon-uom-10m2-diem-hoa-von","so-theo-doi-lo-cay-giong"],
    references: [sources[6], sources[7]],
  }),
  guide({
    slug: "vuon-uom-10m2-diem-hoa-von",
    group: "kinh-doanh-cay-giong",
    title: ["Vườn ươm 10 m² cần bán bao nhiêu cây để hòa vốn?","How many plants must a 10 m² nursery sell to break even?"],
    subtitle: ["Tính từ chỗ đặt khay đến số cây khách thực nhận.","Work from usable tray space to plants customers actually take."],
    summary: ["Mô hình một lứa rau giống với ba kịch bản tiêu thụ, tính cả công nhà và cây tồn.","Model one vegetable seedling batch under three sales scenarios including owner labor and unsold plants."],
    answer: ["Trong ví dụ giả định, chi phí cả lứa trước giao là 1 200 000 VND. Mỗi cây bán thu 3 500 VND và tốn thêm 500 VND. Cần bán 400 cây để hòa vốn. Thay các giả định bằng sổ chi và đơn hàng của vườn.","In this hypothetical batch, costs before dispatch total 1 200 000 VND. Each plant sells for 3 500 VND with 500 VND extra per sale. Break-even requires 400 sales. Replace the assumptions with your records and orders."],
    alt: ["Lối đi giữa hai dãy khay cây giống dưới lưới che","A walkway between two rows of seedling trays under shade netting"],
    tags: ["seedlings","nursery budgeting"],
    sections: [
      ["Từ diện tích đến số cây bán được","Giả sử một lứa kéo dài 6 tuần trên 10 m², dành 4 m² cho lối đi và thao tác. Trên 6 m² còn lại, đặt 10 khay, mỗi khay chiếm 0,15 m² và có 72 ô. Mặt khay chiếm 1,5 m², còn 4,5 m² để giãn cây và luyện cây. Thử xếp chậu thật trước khi gieo. Nếu phải sang chậu lớn cho cả lứa, khu dưỡng có thể thiếu chỗ.","From floor area to saleable plants","Assume a 6-week batch on 10 m² with 4 m² for access and work. On the remaining 6 m² place 10 trays of 0.15 m² and 72 cells each. Trays occupy 1.5 m², leaving 4.5 m² for spacing and hardening. Test the actual pot layout before sowing. Potting up the full batch can exceed the holding area."],
      ["Lập dự toán bằng VND cho một lứa","Toàn bộ số tiền là giả định để học tính, không phải báo giá. Giống 240 000, giá thể 180 000, điện nước 60 000, công nhà 12 giờ × 40 000 = 480 000, mặt bằng phân bổ 150 000 và hao mòn thiết bị 90 000. Tổng 1 200 000 đã tính cho cả 720 ô, kể cả ô hỏng. Thêm 500 mỗi cây bán cho bao gói. Khách tự lấy, chưa tính thuế, lãi vay hoặc chi phí dưỡng qua lứa sau.","Build a one-batch budget in VND","All amounts are teaching assumptions, not quotes. Seed 240 000, mix 180 000, utilities 60 000, owner labor 12 hours × 40 000 = 480 000, allocated space 150 000 and equipment depreciation 90 000. The total of 1 200 000 covers all 720 cells including failures. Add 500 per sold plant for packaging. Assume pickup and exclude taxes, loan interest and holding costs beyond the batch."],
      ["Điểm hòa vốn thay đổi khi giảm giá","Giả sử 540 cây đạt, cây tồn cuối kỳ chưa ghi doanh thu. Lấy số bán nhân với phần còn lại sau bao gói rồi trừ chi phí cả lứa. Ở giá 3 500 VND, mỗi cây góp 3 000 VND. Nếu giảm giá xuống 3 000 VND, phải bán 480 cây mới đủ bù chi phí. Khi đơn chắc chắn chỉ có 420 cây, cần tính lại trước khi nhận giá thấp.","How a discount moves break-even","Assume 540 saleable plants and no revenue booked on unsold stock. Multiply sales volume by price less packaging and subtract batch costs. At 3 500 VND each sale contributes 3 000 VND. At a reduced price of 3 000 VND it takes 480 sales to break even. With only 420 confirmed orders, recalculate before accepting the discount."],
    ],
    steps: [
      ["Đo sức chứa","Xếp thử cả khay và cây ở cỡ giao, trừ lối đi.","Measure capacity","Fit trays and dispatch-size plants allowing access."],
      ["Tách chi phí","Ghi riêng khoản cho cả lứa và khoản phát sinh khi bán.","Separate costs","Split batch costs from costs triggered by sales."],
      ["Tính ngưỡng","Chia chi phí lứa cho phần đóng góp dương mỗi cây rồi làm tròn lên.","Find the threshold","Divide batch costs by positive contribution per plant and round up."],
    ],
    faqs: [
      ["Bảng dùng giá nào?","Mọi dòng dùng 3 500 VND mỗi cây. Số cuối là chênh lệch sau các chi phí đã liệt kê.","Which price does the table use?","All rows use 3 500 VND per plant. The final figure is the balance after listed costs."],
      ["Nếu giá không đủ tiền đóng gói?","Không có sản lượng hòa vốn khi phần đóng góp bằng hoặc dưới 0 và chi phí lứa vẫn dương.","What if price barely covers packaging?","No volume breaks even with contribution at or below 0 and positive batch costs."],
    ],
    metrics: [
      ["Sức chứa gieo","Sowing capacity","720","Ô giả định mỗi lứa","Assumed cells per batch"],
      ["Hòa vốn","Break-even","400","Cây bán theo giá mẫu","Sales at example price"],
    ],
    comparisonTable: {"headersVi":["Kịch bản","Bán / tồn đạt","Doanh thu VND","Chênh lệch VND"],"headersEn":["Scenario","Sold / ready stock left","Revenue VND","Balance VND"],"rowsVi":[["Thận trọng","300 / 240","1 050 000","−300 000"],["Cơ sở","420 / 120","1 470 000","+60 000"],["Thuận lợi","510 / 30","1 785 000","+330 000"]],"rowsEn":[["Cautious","300 / 240","1 050 000","−300 000"],["Base","420 / 120","1 470 000","+60 000"],["Favorable","510 / 30","1 785 000","+330 000"]]},
    related: ["phan-loai-cay-giong-truoc-khi-ban","tinh-gia-thanh-cay-giong","ban-lo-cay-giong-dau-tien"],
    references: [sources[4], sources[5]],
  }),
];
