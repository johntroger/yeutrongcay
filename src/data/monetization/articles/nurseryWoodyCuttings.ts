import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "Hardwood Cuttings",
    "url": "https://www.rhs.org.uk/propagation/hardwood-cuttings",
    "source": "Royal Horticultural Society"
  },
  {
    "title": "Cuttings: softwood",
    "url": "https://www.rhs.org.uk/propagation/softwood-cuttings",
    "source": "Royal Horticultural Society"
  },
  {
    "title": "How can I propagate a grapevine?",
    "url": "https://yardandgarden.extension.iastate.edu/faq/how-can-i-propagate-grapevine",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Home Garden Figs (Circular 945, reviewed April 2023)",
    "source": "University of Georgia Cooperative Extension",
    "url": "https://site.extension.uga.edu/colquittag/files/2023/10/Figs.pdf"
  },
  {
    "title": "How to Propagate Shrubs by Layering",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-shrubs-layering",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Repotting Basics: Tips to Ensure Vitality in Woody Container Plants",
    "url": "https://fieldreport.caes.uga.edu/publications/C1240/repotting-basics/",
    "source": "University of Georgia Extension",
    "publishedDate": "2022-04-14"
  },
  {
    "title": "Growing table grapes",
    "source": "Oregon State University Extension",
    "url": "https://extension.oregonstate.edu/catalog/ec-1639-growing-table-grapes"
  },
  {
    "title": "Propagation",
    "url": "https://content.ces.ncsu.edu/extension-gardener-handbook/13-propagation",
    "source": "NC State Extension Gardener Handbook"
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
    lastUpdated: '2026-12-30', isPillar: false, readTimeMinutes: 3,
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

export const NURSERY_WOODY_CUTTINGS: ArticleFullContent[] = [
  guide({
    slug: "chon-canh-go-gia-hay-canh-mem",
    group: "bat-dau-vuon-uom",
    title: ["Giâm cành nên lấy ngọn mềm hay đoạn đã hóa gỗ?","Soft tips or hardwood for cuttings?"],
    subtitle: ["Chọn theo loài, giai đoạn sinh trưởng và chỗ ươm.","Match the species, growth stage and rooting space."],
    summary: ["So hai phần trên cùng cây trước khi cắt hom.","Compare two parts of a plant before cutting."],
    answer: ["Hom mềm lấy từ ngọn non còn dẻo, cần giữ lá khỏi héo. Hom gỗ của nhiều cây rụng lá lấy từ cành đã trưởng thành khi cây nghỉ. Tra cách nhân giống của từng loài trước.","Softwood comes from flexible young tips and needs protection from wilting. Hardwood for many deciduous plants comes from mature shoots during dormancy. Check the species first."],
    alt: ["Ngọn sung Mỹ còn lá cạnh đoạn cành gỗ có mắt","Leafy fig tip beside a woody stem with buds"],
    tags: ["woody plants","shoot maturity"],
    sections: [
      ["Đọc chiều dài cành","Lần từ ngọn về phía gốc. Lá nhỏ đang mở và thân dễ uốn thường nằm ở phần non. Đoạn phía dưới có thể đã cứng. Với cây có mùa nghỉ, đánh dấu trước phần mọc trong vụ vừa qua để dễ tìm khi lá rụng.","Read the shoot","Follow the tip toward the base. Opening leaves and pliable tissue usually mark young growth. Lower portions may have hardened. On seasonal plants mark the latest season’s growth before leaves fall."],
      ["Xem nơi đặt hom","Ngọn mang lá vẫn mất nước sau khi rời mẹ. Chuẩn bị nơi sáng tán xạ và giữ ẩm trước khi lấy. Với hom gỗ ngủ nghỉ, ưu tiên luống thoát nước, có chỗ ghi nhãn và theo dõi lâu dài.","Check the rooting site","Leafy tips keep losing water after cutting. Prepare bright indirect light and humidity beforehand. For dormant hardwood use a draining bed with room for labels and extended monitoring."],
      ["Dùng thời tiết tại vườn","Lịch mùa trong hướng dẫn ôn đới mô tả thời điểm cây đang lớn hoặc nghỉ. Ở nơi cây vẫn ra đọt, đừng lấy tháng trên lịch làm căn cứ duy nhất. Ghi lại trạng thái mắt khi thử từng nhóm.","Use local conditions","Temperate calendars describe active growth or dormancy. Where shoots are still flushing, calendar months alone can mislead. Record bud condition for each trial group."],
    ],
    steps: [
      ["Xác định","Ghi tên cây mẹ.","Identify","Record the parent plant."],
      ["Chọn","So độ mềm và mắt.","Select","Compare flexibility and buds."],
      ["Tách lô","Để riêng theo độ trưởng thành.","Separate","Group by maturity."],
    ],
    faqs: [
      ["Cành nâu là cành phù hợp?","Cần xem cả tuổi và sức cành.","Is brown wood suitable?","Check age and vigor too."],
      ["Có đoạn trung gian?","Có, một số loài dùng hom bán hóa gỗ.","Intermediate stage?","Some plants take semi-ripe cuttings."],
    ],
    metrics: [
      ["Nhóm chính","Main groups","2","Trong bài","Compared here"],
      ["Nhãn mỗi lô","Label per batch","1","Tối thiểu","Minimum"],
    ],
    comparisonTable: {"headersVi":["Vật liệu","Dấu hiệu","Ưu tiên"],"headersEn":["Material","Sign","Priority"],"rowsVi":[["Ngọn non","Dẻo","Giữ ẩm"],["Cành gỗ","Mắt nghỉ","Thoát nước"],["Chưa rõ","Lẫn tuổi","Tra loài"]],"rowsEn":[["Soft tip","Flexible","Humidity"],["Hardwood","Dormant buds","Drainage"],["Uncertain","Mixed ages","Check species"]]},
    related: ["danh-dau-dau-goc-hom-go","vit-canh-xuong-dat-cho-ra-re","giam-canh-sung-my"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "danh-dau-dau-goc-hom-go",
    group: "bat-dau-vuon-uom",
    title: ["Cách đánh dấu đầu ngọn và đầu gốc của hom gỗ","Marking the top and base of hardwood cuttings"],
    subtitle: ["Giữ đúng chiều từ lúc cắt đến khi cắm.","Preserve orientation from cutting to planting."],
    summary: ["Dùng kiểu vết cắt và vị trí dây buộc để tránh cắm ngược.","Use cut shape and tie position to avoid inverted planting."],
    answer: ["Theo quy ước của RHS, cắt ngang phía gốc dưới mắt và cắt xiên phía ngọn trên mắt. Đánh dấu khi cành còn đúng hướng vì người khác có thể dùng quy ước khác.","Under the RHS convention, cut straight below a basal bud and slope the top above a bud. Mark orientation while known because other growers may use different conventions."],
    alt: ["Hom gỗ có mắt xếp cùng chiều cạnh dây buộc","Budded hardwood cuttings aligned beside a tie"],
    tags: ["woody plants","cutting polarity"],
    sections: [
      ["Đặt cả cành trước","Chọn một phía bàn luôn là phía cây mẹ. Đặt đầu từng gắn với mẹ về phía đó. Cắt xong mỗi đoạn thì chuyển thẳng sang khay bên cạnh, tránh xoay tay khi xếp.","Orient the whole branch","Designate one side of the bench as the parent side. Point the former attachment there. Slide each finished piece directly into the adjacent tray without turning it."],
      ["Tạo dấu thứ hai","Với hom nho, giữ mắt gốc nguyên vẹn khi cắt ngang bên dưới. Buộc lỏng cả bó gần phía gốc và ghi quy ước lên nhãn. Nếu sửa lại vết cắt khi giâm, dây vẫn cho biết chiều ban đầu.","Add a second cue","On grape cuttings preserve the bottom bud when cutting below it. Tie loosely near the base and note that convention on the label. If ends are recut later the tie preserves orientation."],
      ["Kiểm tra trước khi tháo bó","Đặt bó cạnh mẫu còn nhãn, đối chiếu cả dây và vết cắt. Đoạn nào có hai dấu mâu thuẫn thì để riêng. Khi nhận hom mua ngoài, hỏi người cắt thay vì đoán qua độ xiên.","Check before untying","Compare the bundle with a labeled sample using both ties and cuts. Isolate pieces with conflicting marks. For purchased cuttings ask the supplier before relying on cut angle."],
    ],
    steps: [
      ["Xếp","Gốc cùng phía.","Align","Bases together."],
      ["Cắt","Giữ mắt nguyên.","Cut","Preserve buds."],
      ["Buộc","Ghi đầu có dây.","Tie","Note the tied end."],
    ],
    faqs: [
      ["Sao phải giữ chiều?","Hom nho cắm ngược có thể không ra rễ.","Why orientation?","Inverted grape cuttings may fail to root."],
      ["Dây màu đủ chưa?","Ghi thêm chữ để người khác đọc được.","Is color enough?","Add written instructions for others."],
    ],
    metrics: [
      ["Dấu đối chiếu","Cues","2","Dây và vết cắt","Tie and cut"],
      ["Hướng mỗi bó","Direction per bundle","1","Thống nhất","Consistent"],
    ],
    comparisonTable: {"headersVi":["Dấu","Theo quy ước này","Khi cắm"],"headersEn":["Mark","Convention here","Position"],"rowsVi":[["Ngang","Gốc","Dưới"],["Xiên","Ngọn","Trên"],["Mâu thuẫn","Chưa rõ","Để riêng"]],"rowsEn":[["Flat","Base","Down"],["Slope","Tip","Up"],["Conflict","Unknown","Separate"]]},
    related: ["bao-quan-hom-nho-chua-giam","giam-canh-nho-than-go","quan-ly-nhan-lo-hom-giam"],
    references: [sources[0], sources[6]],
  }),
  guide({
    slug: "bao-quan-hom-nho-chua-giam",
    group: "ky-thuat-nhan-giong",
    title: ["Bảo quản hom nho khi chưa kịp giâm","Storing grape cuttings before planting"],
    subtitle: ["Giữ đúng chiều, độ ẩm và tên giống trong thời gian chờ.","Preserve orientation, moisture and identity during storage."],
    summary: ["Chuẩn bị bó hom ngủ nghỉ và kiểm tra trước khi ra luống.","Prepare dormant bundles and check before planting."],
    answer: ["Với cành nho đang nghỉ, bó lỏng cùng chiều, đặt trong túi có thông khí với vật liệu hơi ẩm và giữ mát. Nếu dùng tủ lạnh, Oregon State khuyên để riêng khỏi trái cây.","Tie dormant grape cuttings loosely in one direction, place in a vented bag with slightly damp packing and keep cool. Oregon State advises refrigeration away from fruit."],
    alt: ["Bó hom nho trên giấy cạnh túi trong","Grape cuttings on paper beside a clear bag"],
    tags: ["woody plants","cane storage"],
    sections: [
      ["Chỉ cất hom phù hợp","Chọn cành đã hóa gỗ, mắt còn nghỉ và không có phần mềm hỏng. Để riêng hom đã bật lá. Ghi ngày cắt và tên giống lên từng bó ngay cả khi cả túi chỉ có một giống.","Select suitable material","Choose mature wood with resting buds and no soft damage. Separate pieces already in leaf. Put the date and cultivar on each bundle even when a bag contains only one variety."],
      ["Thử độ ẩm","Iowa State dùng rêu than bùn hơi ẩm trong túi. Nếu bóp vật liệu thấy nước chảy, giảm nước trước khi đóng gói. Kiểm tra định kỳ cả hai đầu hom để phát hiện nhăn khô hoặc mềm bất thường.","Check moisture","Iowa State uses lightly moistened peat moss. If squeezing produces a stream, reduce moisture before packing. Inspect both ends periodically for shriveling or unusual softness."],
      ["Chốt ngày lấy ra","Lịch giữ lạnh của Oregon gắn với vụ nghỉ của nho tại đó. Nếu luống đã sẵn sàng và cành được cắt cuối kỳ nghỉ, có thể giâm trực tiếp. Đừng mặc định mọi lô phải qua một thời gian lạnh như nhau.","Plan removal","Oregon storage timing reflects local dormancy. Cuttings taken late in dormancy can go directly into prepared beds. Avoid assigning the same chilling period to every batch."],
    ],
    steps: [
      ["Phân lô","Tách giống trước khi bó.","Sort","Separate cultivars before tying."],
      ["Gói","Chừa đường thông khí.","Pack","Provide ventilation."],
      ["Mở","Đối chiếu nhãn và hướng.","Unpack","Check labels and direction."],
    ],
    faqs: [
      ["Có ngâm cả bó khi chờ?","Cách này dùng vật liệu hơi ẩm.","Submerge bundles?","This method uses lightly damp packing."],
      ["Mắt đã mở thì sao?","Đưa sang nhóm đánh giá riêng trước khi giâm.","Buds opening?","Assess separately before planting."],
    ],
    metrics: [
      ["Giống mỗi bó","Variety per bundle","1","Để tránh lẫn","Prevent mix-ups"],
      ["Đầu cần xem","Ends to check","2","Ngọn và gốc","Top and base"],
    ],
    comparisonTable: {"headersVi":["Quan sát","Kiểm tra","Việc làm"],"headersEn":["Sign","Check","Action"],"rowsVi":[["Đọng nước","Vật liệu","Giảm ẩm"],["Nhăn","Độ khô","Xem lại gói"],["Bật lá","Giai đoạn","Tách nhóm"]],"rowsEn":[["Pooling","Packing","Reduce moisture"],["Shriveling","Dryness","Check packing"],["Leaves","Stage","Separate"]]},
    related: ["danh-dau-dau-goc-hom-go","giam-canh-nho-than-go","quan-ly-nhan-lo-hom-giam"],
    references: [sources[2], sources[6]],
  }),
  guide({
    slug: "vit-canh-xuong-dat-cho-ra-re",
    group: "ky-thuat-nhan-giong",
    title: ["Vít cành xuống đất cho ra rễ khi còn nối cây mẹ","Rooting a low branch by simple layering"],
    subtitle: ["Chôn một đoạn có đốt và giữ ngọn ở ngoài.","Bury a node and keep the tip exposed."],
    summary: ["Thử độ dẻo, đặt ghim và xác nhận rễ trước khi cắt.","Test flexibility, anchor the branch and check roots before separation."],
    answer: ["Chọn cành thấp dài dễ uốn. Theo Iowa State, vùi đoạn có ít nhất 1 đốt sâu khoảng 5–10 cm, để ngọn hướng lên và giữ cành nối mẹ cho tới khi có rễ.","Choose a long flexible lower branch. Iowa State suggests burying at least 1 node about 5–10 cm deep, directing the tip upward and keeping the branch attached until rooted."],
    alt: ["Cành thấp uốn xuống đất và ngọn hướng lên cạnh cọc","Low branch curved into soil with the tip upright beside a stake"],
    tags: ["woody plants","simple layering"],
    sections: [
      ["Thử khi chưa đào","Hạ cành từ từ theo độ cong tự nhiên. Đánh dấu chỗ một đốt chạm đất mà ngọn vẫn đủ dài để vươn lên. Nếu thân bắt đầu nứt hoặc phải kéo căng mới tới, đổi cành.","Test before digging","Lower the branch along its natural curve. Mark where a node reaches soil while enough tip remains to turn upward. Switch branches if the stem cracks or requires stretching."],
      ["Cố định điểm tiếp xúc","Bỏ lá trên phần sẽ vùi. Đào rãnh tại điểm đánh dấu, đặt cành và dùng ghim cong giữ nếu cành bật lên. Lấp đất quanh đốt rồi đỡ ngọn bằng cọc nếu cần.","Secure contact","Strip leaves from the buried section. Dig at the mark, lay the branch down and pin if it springs back. Cover the node and support the tip with a stake if needed."],
      ["Đợi rễ thật","Iowa State nêu khoảng 6–12 tuần hoặc lâu hơn tùy loài. Gạt nhẹ đất một bên đốt để nhìn rễ, tránh nhấc cả cành. Nếu rễ còn thưa, lấp lại và tiếp tục giữ ẩm trước khi tách.","Wait for roots","Iowa State gives 6–12 weeks or longer depending on species. Ease soil away on one side to inspect without lifting the branch. If roots are sparse, replace soil and maintain moisture before separating."],
    ],
    steps: [
      ["Uốn","Chọn cành không nứt.","Bend","Select a sound flexible branch."],
      ["Vùi","Để ngọn ngoài đất.","Cover","Leave tip exposed."],
      ["Tách","Xác nhận rễ bám đất.","Separate","Confirm anchoring roots."],
    ],
    faqs: [
      ["Lá xanh chứng tỏ đã ra rễ?","Cây mẹ vẫn có thể nuôi cành.","Green leaves prove rooting?","The parent can still supply the branch."],
      ["Cành cao khó hạ?","Chọn cành thấp hơn thay vì bẻ gập.","Branch too high?","Choose a lower one to avoid a sharp bend."],
    ],
    metrics: [
      ["Độ sâu (cm)","Depth (cm)","5–10","Tham khảo","Reference"],
      ["Tuần chờ","Weeks","6–12","Có thể lâu hơn","May take longer"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Vị trí","Xử lý"],"headersEn":["Sign","Location","Action"],"rowsVi":[["Căng","Gốc","Đổi cành"],["Bật","Đốt","Ghim"],["Ít rễ","Dưới đất","Chờ"]],"rowsEn":[["Tension","Base","Switch"],["Springing","Node","Pin"],["Few roots","Below soil","Wait"]]},
    related: ["chon-canh-go-gia-hay-canh-mem","giam-canh-sung-my","hom-bat-mam-chua-co-re"],
    references: [sources[4], sources[3]],
  }),
  guide({
    slug: "giam-canh-sung-my",
    group: "nhan-giong-tung-cay",
    title: ["Giâm cành sung Mỹ từ đoạn gỗ một năm tuổi","Starting common figs from one-year-old wood"],
    subtitle: ["Chọn đoạn đã cứng và chừa mắt trên mặt luống.","Select firm wood and leave a bud above the bed."],
    summary: ["Thử cách giâm trực tiếp của Đại học Georgia cho sung Mỹ.","Try Georgia Extension’s direct-bed method for common figs."],
    answer: ["Với sung Mỹ Ficus carica, chọn cành một năm tuổi dài khoảng 20–25 cm, bỏ ngọn mềm. Giâm trên luống thoát nước để chỉ 1 mắt lộ trên mặt.","For Ficus carica, select one-year-old wood about 20–25 cm long and discard soft tips. Set in a draining bed with only 1 bud exposed."],
    alt: ["Hom sung Mỹ trong chậu cạnh lá và quả sung bổ đôi","Potted fig cuttings beside leaves and a halved fig"],
    tags: ["woody plants","Ficus carica"],
    sections: [
      ["Chọn đoạn giữa","Lần theo cành đã lớn từ vụ trước. Tìm đoạn chắc, mắt rõ và còn đủ chiều dài sau khi bỏ phần đầu non. Cắt phía ngọn ngay trên đốt, đặt hom cùng hướng trong lúc chuẩn bị luống.","Select a middle section","Trace the previous season’s shoot. Find firm wood with distinct buds and enough length after trimming tender growth. Cut just above the upper node and align the pieces while preparing the bed."],
      ["Ướm từng hom","Đặt hom cạnh rãnh rồi xác định cao độ đất theo mắt trên cùng. Hai hom dài bằng nhau có thể có khoảng đốt khác nhau. Điều chỉnh độ sâu từng vị trí để tránh vùi mắt định giữ.","Fit each cutting","Hold the cutting beside the trench and set the soil line using its top bud. Equal lengths can have different internode spacing. Adjust each hole to spare the intended exposed bud."],
      ["Chừa chỗ theo dõi","Hướng dẫn của Georgia dùng khoảng 25 cm giữa các hom trong hàng. Ghi đầu hàng tên giống, ngày cắt và số hom. Tưới khi thời tiết khô và kiểm tra sức rễ trước khi đưa ra vị trí lâu dài.","Allow inspection space","Georgia’s example uses about 25 cm between cuttings in a row. Label the row with cultivar, cutting date and count. Irrigate during dry weather and check rooting before permanent planting."],
    ],
    steps: [
      ["Cắt","Bỏ phần ngọn mềm.","Trim","Discard the tender tip."],
      ["Ướm","Xác định mắt lộ.","Gauge","Choose exposed bud."],
      ["Lấp","Giữ hom thẳng.","Fill","Keep upright."],
    ],
    faqs: [
      ["Áp dụng cho sung ta?","Bài này chỉ nêu Ficus carica.","Other fig species?","This method here covers only Ficus carica."],
      ["Giâm chậu nông được không?","Chọn chậu đủ sâu để giữ đúng phần thân cần vùi.","Use shallow pots?","Choose enough depth for the buried stem."],
    ],
    metrics: [
      ["Dài (cm)","Length (cm)","20–25","Khoảng tham khảo","Reference"],
      ["Cách hom (cm)","Spacing (cm)","25","Trong hàng","Within row"],
    ],
    comparisonTable: {"headersVi":["Phần","Dấu hiệu","Xử lý"],"headersEn":["Part","Sign","Action"],"rowsVi":[["Ngọn","Mềm","Bỏ"],["Thân","Chắc","Lấy hom"],["Mắt trên","Rõ","Chừa lộ"]],"rowsEn":[["Tip","Soft","Discard"],["Stem","Firm","Select"],["Top bud","Distinct","Expose"]]},
    related: ["chon-canh-go-gia-hay-canh-mem","danh-dau-dau-goc-hom-go","re-cay-giong-quan-day-chau"],
    references: [sources[3], sources[0]],
  }),
  guide({
    slug: "giam-canh-nho-than-go",
    group: "nhan-giong-tung-cay",
    title: ["Giâm cành nho gỗ với ba mắt trên mỗi hom","Rooting three-bud grape cuttings"],
    subtitle: ["Chọn cành đã nghỉ và giữ một mắt trên mặt đất.","Select dormant canes and keep one bud above ground."],
    summary: ["Từ cành tỉa tới luống ươm hoặc chậu riêng.","From pruning material to a nursery bed or individual pots."],
    answer: ["Chọn cành nho khỏe một năm tuổi, cỡ bút chì, mang 3 mắt. Chôn mắt gốc và mắt giữa, để mắt trên vừa lộ. Đây là cách Oregon State hướng dẫn cho nho ăn tươi.","Choose healthy dormant one-year canes about pencil thickness with 3 buds. Bury the lower and middle buds and expose the top one. Oregon State describes this for table grapes."],
    alt: ["Hom nho thân gỗ ra lá non trong dãy chậu ươm","Woody grape cuttings leafing out in nursery pots"],
    tags: ["woody plants","grape cuttings"],
    sections: [
      ["Chọn cành đón nắng","Tìm cành đã phát triển nơi đủ sáng, tránh cành mảnh yếu trong tán rậm. Ưu tiên các đốt vừa phải. Nếu khoảng mắt quá dài làm cả đoạn không vừa chậu, đổi cành hoặc dùng luống sâu hơn.","Select sun-grown wood","Look for canes grown in good light and avoid spindly shaded growth. Favor moderate internodes. If wide spacing makes a cutting too long for the pot, change canes or use a deeper bed."],
      ["Cắt theo mắt","Đặt kéo dưới mắt thấp nhất, giữ nguyên phần mắt. Cắt xiên phía trên để nhận ra ngọn. Đếm lại từ gốc lên trước khi chuyển tới chỗ giâm, loại đoạn gãy mắt khỏi lô cùng quy cách.","Cut by bud position","Cut below the lowest bud without damaging it. Slope the upper cut for identification. Count upward from the base before planting and separate pieces with broken buds from the standard batch."],
      ["Chọn đường ươm","Luống cần đất tơi thoát nước. Với chậu, Oregon State dùng khoảng 3,8 lít có lỗ đáy và mỗi chậu một hom. Ép nhẹ quanh thân để hom đứng yên. Duy trì ẩm ổn định và nhổ cỏ cạnh hom.","Choose a bed or pot","Use loose draining soil in beds. Oregon State describes pots of about 3.8 liters with drain holes and one cutting each. Firm around the stem for stability. Maintain even moisture and control weeds."],
    ],
    steps: [
      ["Đếm","Chọn đủ mắt nguyên.","Count","Select intact buds."],
      ["Cắm","Giữ đầu gốc phía dưới.","Insert","Keep the base down."],
      ["Kiểm","Xem độ lún sau tưới.","Check","Inspect settling after watering."],
    ],
    faqs: [
      ["Có phải hom nào cũng dài bằng nhau?","Khoảng đốt quyết định chiều dài.","Same length for all?","Internode spacing determines length."],
      ["Mọc lá là đem trồng ngay?","Đợi kiểm tra rễ vì chồi có thể đi trước.","Transplant at first leaf?","Check roots first as shoots may emerge earlier."],
    ],
    metrics: [
      ["Mắt mỗi hom","Buds per cutting","3","Mẫu Oregon","Oregon example"],
      ["Hom mỗi chậu","Cutting per pot","1","Có lỗ thoát","Draining pot"],
    ],
    comparisonTable: {"headersVi":["Mắt","Vị trí","Mục tiêu"],"headersEn":["Bud","Position","Goal"],"rowsVi":[["Gốc","Dưới","Vùi"],["Giữa","Thân","Vùi"],["Trên","Sát mặt","Để lộ"]],"rowsEn":[["Basal","Bottom","Bury"],["Middle","Stem","Bury"],["Top","Surface","Expose"]]},
    related: ["danh-dau-dau-goc-hom-go","bao-quan-hom-nho-chua-giam","hom-bat-mam-chua-co-re"],
    references: [sources[6], sources[2]],
  }),
  guide({
    slug: "hom-bat-mam-chua-co-re",
    group: "cham-soc-cay-giong",
    title: ["Hom nho đã bật mầm có chắc đã ra rễ?","Does bud break mean a grape cutting has rooted?"],
    subtitle: ["Ghi riêng ngày mở mắt và ngày nhìn thấy rễ.","Record bud break and visible roots separately."],
    summary: ["Kiểm tra bầu mà không kéo bật chồi non.","Inspect rooting without pulling on young shoots."],
    answer: ["Chưa chắc. Hom nho có thể bật mắt và vươn chồi một đoạn trước khi rễ phát triển. Giữ hom ổn định, theo dõi rễ và sức bầu trước khi chuyển.","Not necessarily. Grape buds can open and shoots extend slightly before roots develop. Keep cuttings stable and check roots and plug strength before moving."],
    alt: ["Hai hom gỗ trong cốc trong suốt với chồi non và rễ nhìn qua thành","Woody cuttings in clear cups showing a new shoot and visible roots"],
    tags: ["woody plants","bud break"],
    sections: [
      ["Đọc đúng tín hiệu","Chồi mới cho biết mắt đã hoạt động. Cành có phần dự trữ giúp nuôi giai đoạn đầu. Vì vậy một hàng hom cùng xanh vẫn có thể chênh lệch nhiều về khả năng giữ bầu khi nhấc.","Read the signal","A new shoot indicates an active bud. Stored reserves support early development. An evenly green row may still contain plants with very different abilities to hold the mix together when moved."],
      ["Kiểm tra ít xáo trộn","Nhìn qua thành cốc trong có lỗ thoát hoặc xem đáy chậu. Nếu chưa thấy rễ, ghi chưa xác nhận. Với khay đục, chọn một cây mẫu để kiểm tra khi bầu đã vững, tránh nhổ từng hom lên xem.","Minimize disturbance","Inspect clear draining cups or pot outlets. If roots are hidden, record them as unconfirmed. With opaque trays inspect a sample once the plug is stable instead of uprooting every cutting."],
      ["Chốt lô theo bằng chứng","Ví dụ 20 hom có 16 hom bật mầm, trong đó 9 hom đã thấy rễ. Ghi riêng 7 hom có chồi đang chờ xác nhận. Số cây đủ chuyển phải kiểm thêm sức rễ và khả năng giữ giá thể.","Use observed counts","Suppose a batch of 20 has 16 sprouts and 9 of those show roots. Record 7 shoots awaiting root confirmation. To decide transplant readiness also assess root vigor and how well roots bind the mix."],
    ],
    steps: [
      ["Đánh dấu","Ghi ngày mở mắt.","Mark","Date bud break."],
      ["Quan sát","Tìm rễ không kéo thân.","Inspect","Look without pulling."],
      ["Phân loại","Tách nhóm chưa xác nhận.","Grade","Separate unconfirmed plants."],
    ],
    faqs: [
      ["Không thấy rễ ở đáy là thất bại?","Rễ có thể vẫn ở trong bầu.","No roots below means failure?","Roots may still be inside."],
      ["Có chuyển cả khay cùng lúc?","Chỉ khi từng cây đạt tiêu chí đã chọn.","Move the entire tray?","Only when each plant meets the chosen criteria."],
    ],
    metrics: [
      ["Tổng hom","Starts","20","Ví dụ","Example"],
      ["Đã bật","Sprouted","16","Gồm nhóm thấy rễ","Includes visible roots"],
    ],
    comparisonTable: {"headersVi":["Nhóm ví dụ","Số hom","Trạng thái"],"headersEn":["Sample group","Count","Status"],"rowsVi":[["Chưa bật","4","Theo dõi"],["Có chồi","7","Chưa rõ rễ"],["Thấy rễ","9","Xem sức bầu"]],"rowsEn":[["Dormant","4","Monitor"],["Sprouted","7","Roots unclear"],["Visible roots","9","Check plug"]]},
    related: ["giam-canh-nho-than-go","re-cay-giong-quan-day-chau","tinh-so-hom-cat-tu-canh-me"],
    references: [sources[6], sources[2]],
  }),
  guide({
    slug: "re-cay-giong-quan-day-chau",
    group: "cham-soc-cay-giong",
    title: ["Rễ cây giống quấn đáy chậu nên xử lý thế nào?","What to do about circling roots on nursery plants"],
    subtitle: ["Kiểm tra mặt bên và đáy bầu trước khi sang chậu.","Check plug sides and base before repotting."],
    summary: ["Phân biệt rễ vừa ló khỏi lỗ với bầu đã bó chặt.","Distinguish emerging roots from a tightly bound root ball."],
    answer: ["Với cây thân gỗ đã ổn định, vài rễ ló ra chưa cho biết mức bó bầu. Đỡ bầu ra khỏi chậu, tìm vòng rễ quấn nhiều lớp rồi chọn cách gỡ theo mức độ.","On established woody plants a few protruding roots reveal little about crowding. Support the root ball as it slides out and inspect for overlapping coils before deciding how to loosen them."],
    alt: ["Bầu cây thân gỗ với rễ quấn vòng cạnh chậu nhựa","Woody plant with circling roots beside a plastic pot"],
    tags: ["woody plants","circling roots"],
    sections: [
      ["Xem hình dạng rễ","Nghiêng chậu, đỡ bầu bằng lòng bàn tay và bóp nhẹ thành chậu nhựa. Nhìn quanh đáy xem rễ chạy theo đường tròn rồi quay lên thành hay chỉ mới chạm mép. Tránh kéo cây bằng chồi non.","Read the root pattern","Tilt the pot, support the ball in your palm and gently squeeze flexible sides. See whether roots circle the base and turn up the sides or simply reach the edge. Avoid pulling by tender shoots."],
      ["Gỡ theo mức bó","Nếu rễ còn rời, nhẹ nhàng tách và hướng chúng ra ngoài. Với cây gỗ khỏe có lớp rễ đan chặt, Đại học Georgia hướng dẫn tỉa phần quấn vòng, giữ tối đa rễ sống. Không áp dụng thao tác mạnh cho hom vừa ra rễ.","Match the intervention","Ease loose roots outward. For vigorous woody plants with a dense mat, Georgia Extension advises trimming circling growth while preserving as much live root mass as possible. Avoid aggressive work on freshly rooted cuttings."],
      ["Kiểm tra sau sang chậu","Đặt bầu vào chậu có lỗ thoát và đủ chỗ cho rễ đã gỡ. Lấp quanh thành, tưới rồi xem nước có thấm vào bầu cũ. Ghi ngày đổi chậu để kiểm tra lại trước lần giao cây.","Check after repotting","Choose drainage holes and room for loosened roots. Backfill, water and check that moisture reaches the original ball. Date the move for another inspection before pickup."],
    ],
    steps: [
      ["Tháo","Đỡ nguyên bầu.","Remove","Support the ball."],
      ["So","Xem đáy và bên.","Compare","Inspect base and sides."],
      ["Ghi","Chụp rễ trước xử lý.","Record","Photograph roots first."],
    ],
    faqs: [
      ["Chỉ đổi chậu lớn có hết vòng rễ?","Vòng rễ cũ có thể vẫn giữ nguyên hình dạng.","Will a larger pot undo coils?","Existing coils can retain their shape."],
      ["Bầu vừa nhấc đã rời?","Đỡ lại và tránh làm đứt rễ non.","Plug falling apart?","Support it and protect fine roots."],
    ],
    metrics: [
      ["Mặt cần xem","Areas","2","Bên và đáy","Side and base"],
      ["Ảnh mỗi bầu","Photo per ball","1","Gợi ý trước xử lý","Suggested before work"],
    ],
    comparisonTable: {"headersVi":["Rễ","Mức độ","Hướng xử lý"],"headersEn":["Roots","Degree","Action"],"rowsVi":[["Ló lỗ","Chưa rõ","Xem bầu"],["Vòng lỏng","Nhẹ","Gỡ"],["Đan dày","Nặng","Đánh giá tỉa"]],"rowsEn":[["Protruding","Unknown","Inspect"],["Loose coils","Mild","Tease apart"],["Dense mat","Severe","Assess pruning"]]},
    related: ["giam-canh-sung-my","hom-bat-mam-chua-co-re","quan-ly-nhan-lo-hom-giam"],
    references: [sources[5], sources[6]],
  }),
  guide({
    slug: "tinh-so-hom-cat-tu-canh-me",
    group: "kinh-doanh-cay-giong",
    title: ["Một cành mẹ cắt được bao nhiêu hom nho ba mắt?","How many three-bud cuttings can a grape cane yield?"],
    subtitle: ["Đếm theo từng đoạn liền mạch trước khi cộng cả bó.","Count continuous sections before totaling the bundle."],
    summary: ["Dự trù chỗ giâm bằng số mắt dùng được và phần dư từng cành.","Plan rooting space using usable buds and leftovers per cane."],
    answer: ["Với mẫu hom 3 mắt, đếm các nhóm đủ mắt liên tiếp trên từng đoạn khỏe rồi cộng số nhóm. Không cộng mắt lẻ ở nhiều cành thành một hom.","For 3-bud cuttings, count complete groups of consecutive buds on each sound section and add the groups. Spare buds on separate canes cannot make a single cutting."],
    alt: ["Cành nho dài và các hom ngắn cạnh thước dây","Long grape cane and short cuttings beside a tape measure"],
    tags: ["woody plants","cutting yield"],
    sections: [
      ["Xác định phần có thể cắt","Chọn cành nho đã nghỉ, đủ cứng và có mắt nguyên. Đánh dấu đoạn bị gãy để chia cành thành các phần độc lập. Dùng thước kiểm tra khoảng trống cho vết cắt ở hai đầu mỗi hom dự kiến.","Define usable sections","Select mature dormant canes with intact buds. Mark breaks that split each cane into independent sections. Use a ruler to check clearance for cuts at both ends of each proposed piece."],
      ["Tính phần dư","Giả sử các đoạn có 8, 7 và 5 mắt. Lấy từng số chia cho 3, bỏ phần lẻ, được 2, 2 và 1 hom. Tổng là 5 hom. Nếu gộp 20 mắt trước rồi chia, kết quả 6 sẽ cao hơn thực tế.","Count leftovers","Suppose sections carry 8, 7 and 5 buds. Divide each by 3 and round down to get 2, 2 and 1 cutting respectively. Total yield is 5 cuttings. Pooling 20 buds first would incorrectly predict 6."],
      ["Từ dự tính đến đặt chậu","Nếu mỗi chậu giâm một hom, chuẩn bị chỗ theo số nhóm đủ chuẩn. Sau khi cắt, kiểm tra lại vết nứt và mắt bị dập. Ghi riêng số hom thực cắm và số cây ra rễ để lần sau dự báo sát hơn.","From count to pots","When planting individually, reserve space for complete groups. Recheck cuts for cracks and bruised buds. Record actual starts and rooted plants separately to improve the next forecast."],
    ],
    steps: [
      ["Chia đoạn","Đánh dấu phần hỏng.","Segment","Mark damage."],
      ["Đếm","Khoanh nhóm đủ mắt.","Count","Mark complete groups."],
      ["Đối chiếu","So dự tính với số cắm.","Reconcile","Compare forecast with starts."],
    ],
    faqs: [
      ["Mắt dập vẫn tính?","Loại khỏi quy cách mắt khỏe.","Count crushed buds?","Exclude them from healthy groups."],
      ["Sung Mỹ cũng tính như vậy?","Cần đổi quy cách theo cách giâm của từng loài.","Same for figs?","Adapt cutting specifications to the species."],
    ],
    metrics: [
      ["Mắt mỗi hom","Buds per cutting","3","Quy cách ví dụ","Example size"],
      ["Hom dự tính","Forecast","5","Trước kiểm tra cuối","Before final grading"],
    ],
    comparisonTable: {"headersVi":["Đoạn","Mắt dùng được","Hom đủ chuẩn"],"headersEn":["Section","Usable buds","Full cuttings"],"rowsVi":[["A","8","2"],["B","7","2"],["C","5","1"]],"rowsEn":[["A","8","2"],["B","7","2"],["C","5","1"]]},
    related: ["danh-dau-dau-goc-hom-go","giam-canh-nho-than-go","quan-ly-nhan-lo-hom-giam"],
    references: [sources[6], sources[3]],
  }),
  guide({
    slug: "quan-ly-nhan-lo-hom-giam",
    group: "kinh-doanh-cay-giong",
    title: ["Ghi nhãn lô hom giâm để tránh giao nhầm giống","Labeling cutting batches to prevent variety mix-ups"],
    subtitle: ["Nối mã cây mẹ với bó cành, khay và chậu bán.","Link parent codes to bundles, trays and sale pots."],
    summary: ["Theo một mã từ bàn cắt tới ngày bàn giao.","Follow a batch from the cutting bench to pickup."],
    answer: ["Ghi mã mẹ, ngày cắt và số lô ngay khi bó hom. Chép mã sang từng khay trước khi tháo dây. Khi chia khay, giữ mã gốc và thêm ký hiệu riêng cho từng phần.","Record parent code, date and batch at bundling. Copy the code to trays before untying. When splitting trays retain the original code and add a suffix for each group."],
    alt: ["Các khay hom gỗ có thẻ màu cạnh sổ ghi","Trays of woody cuttings with colored tags beside a notebook"],
    tags: ["woody plants","batch labels"],
    sections: [
      ["Đặt mã dễ đọc","Ví dụ M04 là cây mẹ đã có tên giống trong sổ, B02 là lần lấy cành. Nhãn M04-B02 đi cùng bó từ lúc cắt. Ghi ngày đầy đủ ở dòng kế để tránh nhầm khi dùng lại số lô vào vụ sau.","Use readable codes","For example M04 identifies a parent with a recorded cultivar and B02 a collection batch. Attach M04-B02 at cutting. Put the full date on the next line to avoid confusion when batch numbers repeat next season."],
      ["Chia khay có đối chiếu","Giả sử 24 hom được chia thành 14 ở khay A và 10 ở khay B. Ghi hậu tố lên cả hai nhãn trước khi chuyển. Cộng lại thành 24 rồi mới dọn bàn để làm giống tiếp theo.","Reconcile split trays","Suppose 24 cuttings split into 14 in tray A and 10 in tray B. Add suffixes to both labels before moving material. Reconcile the total to 24 before clearing the bench for another cultivar."],
      ["Khi thẻ rơi","Để riêng khay mất thẻ. So ảnh lúc xếp, mã trên thành khay và sổ chuyển chậu. Nếu các dấu vết không khớp, giữ trạng thái chưa xác định và loại khỏi đơn yêu cầu đúng giống. Màu thẻ chỉ hỗ trợ tìm nhanh.","When a tag falls","Isolate the tray. Compare placement photos, tray markings and transfer records. If evidence conflicts, keep the identity unresolved and exclude the plants from cultivar-specific orders. Tag color only aids quick lookup."],
    ],
    steps: [
      ["Gắn","Đánh dấu ngay khi cắt.","Attach","Mark at cutting."],
      ["Chép","Ghi trước lúc chuyển.","Copy","Write before transfer."],
      ["Kiểm","Đối chiếu trước giao.","Check","Verify before pickup."],
    ],
    faqs: [
      ["Chỉ ghi tên giống đủ không?","Khó phân biệt các lần cắt cùng giống.","Cultivar name alone?","It cannot distinguish repeated collections."],
      ["Thay khay giữ mã nào?","Giữ mã gốc và ghi vị trí mới.","Which code after moving?","Retain the original and log the destination."],
    ],
    metrics: [
      ["Khay nhận","Receiving trays","2","Ví dụ","Example"],
      ["Chênh số hom","Count difference","0","Sau khi chia đủ","After reconciliation"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Mã","Số hom"],"headersEn":["Location","Code","Count"],"rowsVi":[["Bó gốc","M04-B02","24"],["Khay A","M04-B02-A","14"],["Khay B","M04-B02-B","10"]],"rowsEn":[["Bundle","M04-B02","24"],["Tray A","M04-B02-A","14"],["Tray B","M04-B02-B","10"]]},
    related: ["bao-quan-hom-nho-chua-giam","tinh-so-hom-cat-tu-canh-me","so-theo-doi-lo-cay-giong"],
    references: [sources[2], sources[6], sources[7]],
  }),
];
