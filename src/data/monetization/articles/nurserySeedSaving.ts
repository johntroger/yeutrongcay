import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/saving-vegetable-seeds",
    "title": "Saving vegetable seeds",
    "source": "University of Minnesota Extension"
  },
  {
    "url": "https://seedsavers.org/grow-lettuce/",
    "title": "Growing Guide: Lettuce",
    "source": "Seed Savers Exchange"
  },
  {
    "url": "https://seedsavers.org/grow-bean/",
    "title": "Growing Guide: Beans",
    "source": "Seed Savers Exchange"
  },
  {
    "url": "https://seedsavers.org/learn/isolation-methods/",
    "title": "Isolation Methods",
    "source": "Seed Savers Exchange"
  },
  {
    "url": "https://seedsavers.org/learn/growing-guides/growing-and-saving-flower-seeds/",
    "title": "Growing and Saving Flower Seeds",
    "source": "Seed Savers Exchange"
  },
  {
    "url": "https://extension.umd.edu/resource/starting-vegetable-seeds-indoors",
    "title": "Starting Vegetable Seeds Indoors",
    "source": "University of Maryland Extension"
  },
  {
    "url": "https://extension.umn.edu/planting-and-growing-guides/starting-seeds-indoors",
    "title": "Starting seeds indoors",
    "source": "University of Minnesota Extension"
  },
  {
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting",
    "title": "Enterprise Budgeting",
    "source": "University of Maryland Extension"
  },
  {
    "url": "https://extension.illinois.edu/blogs/good-growing/2023-01-20-are-my-seeds-still-good-testing-seed-germination",
    "title": "Are my seeds still good? Testing seed germination",
    "source": "University of Illinois Extension",
    "publishedDate": "2023-01-20"
  },
  {
    "url": "https://extension.umd.edu/resource/planting-vegetable-transplants",
    "title": "Planting Vegetable Transplants",
    "source": "University of Maryland Extension"
  },
  {
    "title": "How to prevent seedling damping off",
    "source": "University of Minnesota Extension",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/how-to-prevent-seedling-damping-off"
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
    lastUpdated: '2026-12-28', isPillar: false, readTimeMinutes: 3,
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

export const NURSERY_SEED_SAVING: ArticleFullContent[] = [
  guide({
    slug: "giu-hat-giong-f1-hay-thu-phan-tu-do",
    group: "bat-dau-vuon-uom",
    title: ["Có nên giữ hạt từ cây F1 để gieo vụ sau?","Should you save seed from an F1 plant?"],
    subtitle: ["Chọn theo mục tiêu giữ giống hay thử cây mới.","Decide whether you want consistency or variation."],
    summary: ["Đọc nhãn gói gốc và tách lô gieo thử khỏi lô cần đồng đều.","Read the original packet and separate experiments from uniform crops."],
    answer: ["Nếu muốn cây đời sau giống cây mẹ, ưu tiên giống thụ phấn tự do đã được duy trì đúng cách. Hạt lấy từ cây lai F1 có thể nảy mầm nhưng cây con có thể khác nhau về hình dáng, màu và thời gian thu.","For similar offspring favor properly maintained open-pollinated varieties. Seed from F1 hybrids may germinate but offspring can vary in shape, color and harvest date."],
    alt: ["Hai gói hạt cạnh những quả cà chua khác hình dạng","Two seed packets beside differently shaped tomatoes"],
    tags: ["seed saving","open pollination"],
    sections: [
      ["Tìm thông tin trên gói cũ","Dòng F1 hoặc hybrid cho biết lô mua là đời lai đầu của phép lai có chủ đích. OP là viết tắt của open-pollinated. Nếu chỉ còn tên thương mại, tra lại mô tả của đơn vị cung cấp. Thiếu chữ F1 trên nhãn viết tay chưa đủ để kết luận giống thụ phấn tự do.","Read the original packet","F1 or hybrid identifies a first generation from a deliberate cross. OP means open-pollinated. If only a trade name remains, consult the supplier description. A handwritten tag missing F1 cannot establish open pollination."],
      ["Quả đẹp chưa nói hết về hạt","Một quả cà chua hợp khẩu vị là lý do để thử, nhưng không dự đoán được độ đồng đều của cả luống sau. Ngay với giống OP, nguồn phấn từ giống tương hợp khác vẫn có thể làm thay đổi đời con.","Fruit quality has limits","A delicious tomato is a reason to experiment but cannot predict uniformity in the next bed. Even an OP variety can produce different offspring after receiving pollen from another compatible variety."],
      ["Tách hai mục đích","Nếu có đơn giao cây đúng giống, dùng nguồn xác minh được. Dành một hàng riêng cho hạt tự giữ chưa rõ tính ổn định. So cây cùng tuổi và ghi cả cây khác dạng thay vì chỉ chụp cây đẹp nhất.","Separate the goals","Use verified material for cultivar orders. Reserve a separate row for unverified saved seed. Compare plants of the same age and record off-types as well as the best specimen."],
    ],
    steps: [
      ["Đọc gói","Tìm thông tin lai hoặc OP.","Read","Check hybrid or OP status."],
      ["Chọn nguồn","Chỉ lấy từ cây khỏe.","Select","Use healthy plants only."],
      ["Tách hàng","Ghi mục tiêu từng hàng trước khi gieo.","Separate","Assign each row a purpose before sowing."],
    ],
    faqs: [
      ["Hạt lai luôn bất thụ?","Không. Nảy mầm và giữ đặc tính là hai câu hỏi khác nhau.","Are hybrids always sterile?","No. Germination and trait retention are separate questions."],
      ["Thử nảy mầm xác nhận đúng giống?","Không, cần theo dõi đặc tính cây.","Can a germination test verify identity?","No, evaluate plant traits separately."],
    ],
    metrics: [
      ["Nhóm mục tiêu","Goals","2","Giữ giống và thử nghiệm","Maintenance and trials"],
      ["Gói đối chiếu","Reference packet","1","Mỗi nguồn","Per source"],
    ],
    comparisonTable: {"headersVi":["Nguồn","Mục tiêu","Xử lý"],"headersEn":["Source","Goal","Action"],"rowsVi":[["OP rõ nguồn","Giữ giống","Kiểm tra phấn"],["F1","Khám phá","Gieo riêng"],["Mất gói","Chưa rõ","Tra nguồn"]],"rowsEn":[["Known OP","Maintenance","Check pollen"],["F1","Experiment","Separate row"],["Missing packet","Unknown","Verify"]]},
    related: ["khi-nao-hat-du-gia-de-thu","cach-ly-giong-theo-lich-ra-hoa","chon-phuong-phap-nhan-giong"],
    references: [sources[0], sources[3]],
  }),
  guide({
    slug: "khi-nao-hat-du-gia-de-thu",
    group: "bat-dau-vuon-uom",
    title: ["Khi nào hạt đủ già để thu? Nhìn quả, vỏ và cụm hoa","When is seed mature? Read fruit, pods and flower heads"],
    subtitle: ["Mốc hái ăn và mốc để giống có thể cách xa nhau.","Harvest for food and seed can be weeks apart."],
    summary: ["So ba trường hợp dễ gặp ở vườn rau gia đình.","Compare three common vegetable garden cases."],
    answer: ["Đậu cô ve cần để quả qua giai đoạn ăn non. Xà lách cần trổ ngồng và tạo hạt. Với cà chua, chọn quả chín hoàn toàn trên cây khỏe. Dùng dấu hiệu của từng loài để quyết định.","Let snap beans pass the edible stage. Lettuce must bolt and set seed. Choose fully ripe tomatoes on healthy plants. Judge maturity by crop."],
    alt: ["Quả đậu xanh và quả già màu rơm trên cây","Green and straw-colored mature pods on bean vines"],
    tags: ["seed saving","seed maturity"],
    sections: [
      ["Đánh dấu trước khi hái","Chọn cây khỏe có đặc điểm muốn giữ rồi buộc thẻ lỏng trên giá đỡ cạnh cây. Báo cho người cùng chăm biết phần nào dành để giống. Nếu tất cả quả đẹp đều đã hái non, phần còn lại có thể không đại diện cho mục tiêu chọn ban đầu.","Mark before picking","Choose healthy plants with desired traits and loosely tag nearby supports. Tell other pickers what to leave. If all preferred pods are taken young, the remainder may poorly represent the original selection goal."],
      ["Mỗi cơ quan có một tín hiệu","Đậu ăn quả cần vỏ chuyển màu và khô giòn. Ở xà lách, nhìn từng đầu hoa có túm lông bung. Quả cà chua chín vẫn mọng nước nên không thể dùng độ giòn như quả đậu. Tách riêng nhóm hạt khô và hạt trong quả thịt ngay lúc thu.","Different signals","Bean pods change color and become brittle. Look for emerging fluff on individual lettuce heads. Ripe tomatoes remain fleshy so the brittle pod test is irrelevant. Separate dry crops and fleshy fruits at harvest."],
      ["Đừng chờ cả cây cùng chín","Đi một vòng kiểm tra các vị trí khác nhau. Thu phần đã đạt vào khay riêng, ghi ngày rồi quay lại với phần còn non. Nếu cây có biểu hiện bệnh, bỏ khỏi nguồn giữ hạt thay vì trộn cùng rồi lựa lại.","Avoid waiting for the whole plant","Inspect several positions. Collect mature material separately, date it and return for younger portions. Exclude diseased plants from seed collection rather than sorting after mixing."],
    ],
    steps: [
      ["Giữ cây","Đánh dấu trước đợt hái ăn.","Reserve","Mark before the food harvest."],
      ["So mẫu","Mở một quả đậu mẫu hoặc xem một đầu hoa.","Sample","Open a sample pod or inspect a head."],
      ["Thu riêng","Tách theo giống và ngày.","Collect","Separate by variety and date."],
    ],
    faqs: [
      ["Quả to là đủ già?","Kích cỡ không thay cho dấu hiệu chín.","Is large enough?","Size alone cannot establish maturity."],
      ["Xà lách đang cuốn bắp có hạt chưa?","Phải chờ cây ra hoa và kết hạt.","Does heading lettuce have seeds yet?","Wait for flowering and seed set."],
    ],
    metrics: [
      ["Loài đối chiếu","Crops compared","3","Dấu hiệu khác nhau","Distinct signals"],
      ["Nhóm xử lý","Handling groups","2","Khô và quả thịt","Dry and fleshy"],
    ],
    comparisonTable: {"headersVi":["Cây","Tín hiệu","Thu"],"headersEn":["Crop","Signal","Collect"],"rowsVi":[["Đậu","Vỏ giòn","Quả khô"],["Xà lách","Lông bung","Đầu hoa"],["Cà chua","Chín hoàn toàn","Quả mọng"]],"rowsEn":[["Bean","Brittle shell","Dry pod"],["Lettuce","Fluff","Seed head"],["Tomato","Full ripeness","Fleshy fruit"]]},
    related: ["de-giong-dau-co-ve","thu-hat-xa-lach","thu-ty-le-nay-mam-hat-cu"],
    references: [sources[0], sources[2], sources[1]],
  }),
  guide({
    slug: "cach-ly-giong-theo-lich-ra-hoa",
    group: "ky-thuat-nhan-giong",
    title: ["Gieo lệch ngày có tránh được lai chéo khi để giống?","Can staggered sowing prevent crossing in saved seed?"],
    subtitle: ["So ngày hoa nở thay vì chỉ nhìn lịch gieo.","Compare actual bloom dates rather than sowing dates alone."],
    summary: ["Lập lịch ra hoa cho hai giống có thể trao đổi phấn trong vườn nhỏ.","Track flowering for two compatible varieties in a small garden."],
    answer: ["Chỉ gieo lệch ngày chưa đủ. Muốn cách ly bằng thời gian, cần tránh chồng lấn thời kỳ trao đổi phấn của các giống tương hợp, kể cả nguồn phấn gần vườn.","A sowing gap alone is insufficient. Temporal isolation requires compatible varieties to avoid overlapping pollen exchange, including nearby pollen sources."],
    alt: ["Ong ghé hoa bí vàng trong vườn","Bee visiting a yellow squash flower"],
    tags: ["seed saving","flowering isolation"],
    sections: [
      ["Xác định cặp cần theo dõi","Ghi tên loài và giống từ bao bì. Hai quả bí nhìn khác hẳn vẫn có thể thuộc cùng loài. Kiểm tra khả năng lai theo loài trước khi dành chỗ cách ly. Hoa có ong ghé cho thấy có đường vận chuyển phấn, chưa chứng minh hạt đã lai.","Identify compatible plants","Record species and cultivar from the packet. Very different squashes may share a species. Check compatibility before planning isolation. A visiting bee indicates a pollen route but cannot prove crossing."],
      ["Vẽ lịch theo ngày thực","Ví dụ giả định giống A có hoa từ ngày 10 đến 16, giống B từ ngày 15 đến 21 cùng tháng. Hai giống trùng ngày 15 và 16. Đánh dấu lô có nguy cơ thay vì ghi chắc chắn thuần giống. Kiểm tra tiếp nếu cây ra hoa đợt sau.","Plot actual dates","Suppose A blooms from day 10 through 16 and B from day 15 through 21 of the same month. They overlap on days 15 and 16. Flag potential crossing rather than claiming purity. Watch for later flushes."],
      ["Biết lúc đổi cách","Seed Savers Exchange khuyến nghị cách ly theo thời gian cho cây có kỳ hoa ngắn, đồng loạt như ngô. Với cây nở kéo dài hoặc không biết vườn bên trồng gì, cân nhắc chỉ giữ một giống và kiểm tra khoảng cách theo cây. Không có khoảng cách chung cho mọi loài.","Know when to switch","Seed Savers Exchange favors timing for short uniform flowering periods such as corn. For long flowering or unknown neighbors consider saving just one variety and checking crop-specific distances. No universal distance fits all crops."],
    ],
    steps: [
      ["Tra loài","Đối chiếu tên khoa học của hai giống.","Identify","Check both scientific names."],
      ["Ghi hoa","Ghi hoa đầu, cuối và đợt nở lại.","Log","Record first, last and repeat bloom."],
      ["So lịch","Khoanh ngày trùng và ghi nguồn phấn chưa rõ.","Compare","Circle overlaps and note unknown pollen sources."],
    ],
    faqs: [
      ["Khác màu quả có an toàn?","Không thể dựa vào màu để kết luận.","Does color prevent crossing?","Fruit color cannot establish that."],
      ["Không trùng trong vườn là đủ?","Cần xét nguồn phấn tương hợp bên ngoài.","Enough within my plot?","Check external compatible sources too."],
    ],
    metrics: [
      ["Giống mẫu","Example varieties","2","Cùng tháng","Same month"],
      ["Ngày trùng","Overlapping days","2","Tính cả hai đầu","Inclusive"],
    ],
    comparisonTable: {"headersVi":["Lịch mẫu","Ngày đầu","Ngày cuối"],"headersEn":["Example","Start","End"],"rowsVi":[["Giống A","10","16"],["Giống B","15","21"],["Trùng","15","16"]],"rowsEn":[["Variety A","10","16"],["Variety B","15","21"],["Overlap","15","16"]]},
    related: ["giu-hat-giong-f1-hay-thu-phan-tu-do","de-giong-dau-co-ve","thu-hat-xa-lach"],
    references: [sources[3], sources[2]],
  }),
  guide({
    slug: "sang-say-hat-kho-tach-vo",
    group: "ky-thuat-nhan-giong",
    title: ["Sàng và sảy hạt khô mà không làm mất hạt nhỏ","Screen and winnow dry seeds without losing small seed"],
    subtitle: ["Giữ lại cả hai phần cho đến khi kiểm tra xong.","Keep both fractions until inspection is complete."],
    summary: ["Chọn mắt sàng, thử luồng gió và tìm hạt còn lẫn trong vỏ vụn.","Select mesh, test airflow and recover seed from chaff."],
    answer: ["Thử trên một nhúm trước. Sàng phân tách theo kích thước, sảy dùng luồng khí đưa phần nhẹ đi. Hứng cả hạt lẫn phần vụn để điều chỉnh trước khi làm cả lô.","Test a pinch first. Screens sort by size while airflow moves lighter material. Catch both seed and debris to adjust before handling the batch."],
    alt: ["Rây kim loại và khay hạt khô trên bàn","Metal sieve and tray of dry seed on a bench"],
    tags: ["seed saving","seed cleaning"],
    sections: [
      ["Xác định hạt nằm phía nào","Đặt khay sáng màu dưới rây. Với mắt đủ lớn cho hạt lọt, mảnh vỏ lớn sẽ nằm trên. Nếu dùng rây nhỏ hơn để tách bụi vụn, chính phần hạt cần giữ có thể nằm lại bên trên. Viết tên phần giữ trên khay trước khi đổi rây.","Know which side holds seed","Place a light tray beneath the screen. Openings that pass seeds retain large husks. With a finer screen for dust the desired seeds may stay on top. Mark the retained fraction before switching screens."],
      ["Thử gió yếu","Rót một lượng nhỏ từ thấp xuống khay rộng trong luồng gió nhẹ. Hứng phía cuối gió bằng khay thứ hai. Nếu thấy nhiều hạt nguyên ở đó, giảm gió hoặc hạ độ cao. Với hạt rất nhẹ, nhặt tay đôi khi ít hao hơn cố sảy sạch.","Test gentle air","Pour a small amount from a low height into a wide tray in gentle airflow. Catch downwind material separately. If whole seeds travel there, reduce air or height. Hand sorting may waste less for very light seed."],
      ["Dừng trước khi trộn giống","Hạt sạch nhìn bằng mắt chưa nói lên sức nảy mầm. Giữ một mẫu để thử sau. Gõ sạch mép rây, góc khay và đường gấp giấy trước khi đổi giống. Hạt mắc ở mép là nguồn gây lẫn ở mẻ kế.","Finish without mixing","Visual cleanliness cannot establish germination. Retain a test sample. Clear screen rims, tray corners and paper folds between varieties. Trapped seeds can contaminate the next lot."],
    ],
    steps: [
      ["Tách thô","Nhặt cuống và mảnh vỏ lớn.","Presort","Remove stems and large husks."],
      ["Chạy thử","So phần trên và dưới rây.","Test","Compare both sides of the mesh."],
      ["Thu hồi","Xem lại phần nhẹ trước khi bỏ.","Recover","Inspect the light fraction before disposal."],
    ],
    faqs: [
      ["Hạt bay xa là hạt lép?","Không thể kết luận chỉ theo đường bay.","Are blown seeds empty?","Travel distance alone is inconclusive."],
      ["Mẻ chỉ vài hạt thì sao?","Dùng khay tương phản và nhặt tay.","Only a few seeds?","Hand sort on a contrasting tray."],
    ],
    metrics: [
      ["Khay mẫu","Trial trays","2","Chính và cuối gió","Main and downwind"],
      ["Giống mỗi lượt","Varieties per pass","1","Tránh lẫn","Avoid mixing"],
    ],
    comparisonTable: {"headersVi":["Dụng cụ","Phân theo","Kiểm tra"],"headersEn":["Tool","Sorts by","Check"],"rowsVi":[["Rây thô","Kích cỡ","Vỏ lớn"],["Rây mịn","Kích cỡ","Bụi"],["Gió nhẹ","Khả năng bay","Hạt thất thoát"]],"rowsEn":[["Coarse screen","Size","Husks"],["Fine screen","Size","Dust"],["Gentle air","Drift","Lost seed"]]},
    related: ["de-giong-dau-co-ve","thu-hat-xa-lach","thu-ty-le-nay-mam-hat-cu"],
    references: [sources[4], sources[1], sources[2]],
  }),
  guide({
    slug: "de-giong-dau-co-ve",
    group: "nhan-giong-tung-cay",
    title: ["Để giống đậu cô ve từ quả khô trên giàn","Save common bean seed from dry pods on the vine"],
    subtitle: ["Chừa quả trước khi hái đợt đậu non.","Reserve pods before picking tender beans."],
    summary: ["Chọn cây, nhận biết vỏ giòn và tách hạt bằng tay cho lô nhỏ.","Choose plants, recognize brittle pods and shell small lots by hand."],
    answer: ["Với đậu cô ve Phaseolus vulgaris, chọn cây khỏe đúng đặc tính, để quả già khô trên cây khi thời tiết cho phép. Hái ngày khô, bóc khi vỏ đã giòn và giữ riêng từng giống.","For Phaseolus vulgaris select healthy typical plants and let pods dry on the vine when weather permits. Harvest on a dry day, shell brittle pods and separate varieties."],
    alt: ["Quả đậu khô mở vỏ để lộ hạt trên mẹt tre","Open dry pods revealing beans on a bamboo tray"],
    tags: ["seed saving","common bean"],
    sections: [
      ["Đừng chỉ chọn quả dài nhất","Ghi lại dáng cây, màu quả và thời điểm thu mà bạn muốn duy trì. Nếu định giữ giống qua nhiều thế hệ, Seed Savers Exchange gợi ý lấy từ 5–10 cây đậu cô ve. Đây là số cây nguồn, không phải số quả trên một dây.","Look beyond pod length","Record the habit, pod color and harvest timing you want. For maintenance over generations Seed Savers Exchange suggests 5–10 common bean plants. Count source plants rather than pods on one vine."],
      ["Từ quả xanh đến vỏ ôm hạt","Quả hái ăn thường còn mềm. Quả giống nhạt màu dần, vỏ co sát đường viền hạt rồi khô giòn. Kiểm tra cả những quả khuất dưới tán. Nếu một số quả còn mềm, tách chúng khỏi mẻ đã khô và chưa đóng kín.","From green to papery","Eating pods are usually tender. Seed pods fade and shrink around the seed contours before turning brittle. Check shaded pods too. Separate flexible pods from dry ones and leave them unsealed."],
      ["Bóc trên khay theo giống","Mở từng quả trên khay có thành. Bỏ mảnh vỏ và tách hạt nứt, hư. Đậu thường tự thụ phấn nhưng côn trùng vẫn có thể chuyển phấn. Nếu giống khác cùng nở gần đó, ghi lại rủi ro trước khi dùng lô này cho vụ sau.","Shell by variety","Open each pod over a rimmed tray. Remove husks and separate cracked or damaged seed. Beans generally self-pollinate but insects may transfer pollen. Record nearby flowering varieties before reusing the lot."],
    ],
    steps: [
      ["Chọn cây","Gắn dấu ở chân giàn.","Select","Mark the vine base."],
      ["Thu quả","Hái quả khô khi trời ráo.","Harvest","Pick dry pods in dry weather."],
      ["Tách hạt","Bóc tay và kiểm tra từng mẻ.","Shell","Open by hand and inspect each lot."],
    ],
    faqs: [
      ["Có áp dụng cho đậu đũa?","Đậu đũa khác loài, tra hướng dẫn riêng.","Also for yardlong beans?","They are a different species. Check separately."],
      ["Hạt từ một cây có mọc?","Có thể, nhưng ít cây nguồn hơn mục tiêu duy trì lâu dài.","Can one plant yield viable seed?","Yes, though it samples fewer parents than long-term maintenance suggests."],
    ],
    metrics: [
      ["Cây nguồn","Parent plants","5–10","Duy trì nhiều thế hệ","Long-term maintenance"],
      ["Giống mỗi khay","Varieties per tray","1","Tách riêng","Keep separate"],
    ],
    comparisonTable: {"headersVi":["Quả","Vỏ","Xử lý"],"headersEn":["Pod","Shell","Action"],"rowsVi":[["Non","Xanh mềm","Chờ"],["Đang già","Nhạt màu","Theo dõi"],["Khô","Giòn","Bóc"]],"rowsEn":[["Young","Green and soft","Wait"],["Maturing","Fading","Monitor"],["Dry","Brittle","Shell"]]},
    related: ["giu-hat-giong-f1-hay-thu-phan-tu-do","cach-ly-giong-theo-lich-ra-hoa","sang-say-hat-kho-tach-vo"],
    references: [sources[2], sources[0]],
  }),
  guide({
    slug: "thu-hat-xa-lach",
    group: "nhan-giong-tung-cay",
    title: ["Thu hạt xà lách trước khi gió cuốn mất","Collect lettuce seeds before the wind takes them"],
    subtitle: ["Nhìn túm lông trên từng đầu hoa.","Watch the fluff on individual heads."],
    summary: ["Thu gọn từng đợt từ vài cây xà lách đã trổ ngồng.","Collect successive small lots from bolted lettuce."],
    answer: ["Khi đầu hoa xuất hiện túm lông xám nhạt, kiểm tra hạt và thu trước khi phát tán. Cùng một cây có thể cần nhiều lượt hái vì các nhánh chín lần lượt.","Check for seed as pale gray fluff emerges and collect before dispersal. Branches mature in sequence, so revisit the plant."],
    alt: ["Cụm hoa xà lách mang túm lông trắng cạnh túi giấy","Fluffy lettuce seed heads beside a paper bag"],
    tags: ["seed saving","lettuce"],
    sections: [
      ["Chọn cây từ khi còn ăn lá","Ghi dáng lá và độ cuốn bắp nếu có. Nếu muốn giữ cây lâu trổ ngồng, tránh chỉ lấy hạt cây ra hoa sớm nhất vì thuận tiện. Chừa chỗ cho thân hoa vươn cao và phân nhánh, không cắt ngọn như khi thu rau.","Select during leaf growth","Record leaf shape and heading habit. If slow bolting matters, avoid selecting only the earliest flowering plant for convenience. Allow room for branching stalks and leave the growing tip intact."],
      ["Hứng ngay dưới đầu hoa","Đưa miệng túi giấy dưới đầu đã bung lông. Dùng tay nhẹ nhàng gom phần chín để hạt rơi vào túi. Để lại đầu chưa bung rồi kiểm tra lần sau. Tránh lắc cả thân khi các đầu hoa còn ở nhiều giai đoạn.","Catch beneath the head","Hold a paper bag below a fluffy head. Gently gather ripe material by hand so seeds fall inside. Leave closed heads for another pass. Avoid shaking the whole stalk when stages differ."],
      ["Tách lông trên nền tương phản","Khi vật liệu khô, xoa nhẹ giữa hai tay trên khay để tách lông. Nhìn kỹ phần lông bỏ đi vì hạt có thể còn dính. Seed Savers Exchange gợi ý 5–10 cây khi duy trì giống xà lách qua nhiều thế hệ. Vài đầu trên cùng một cây vẫn chỉ đại diện một nguồn mẹ.","Remove fluff over a contrasting tray","Once dry, rub gently between palms over a tray. Inspect discarded fluff for attached seed. Seed Savers Exchange suggests 5–10 plants to maintain lettuce across generations. Several heads on one plant still represent one mother."],
    ],
    steps: [
      ["Chọn đầu","Tìm lông sáng màu vừa bung.","Select","Look for fresh pale fluff."],
      ["Hứng túi","Giữ túi sát dưới đầu hoa.","Catch","Keep the bag close below."],
      ["Nhặt lại","Kiểm phần lông và tách hạt còn sót.","Recover","Check fluff for retained seeds."],
    ],
    faqs: [
      ["Có cắt cả ngồng ngay không?","Với vài cây nên thu từng đầu chín.","Cut the whole stalk immediately?","For a few plants collect ripe heads individually."],
      ["Lông trắng có phải hạt?","Đó là phần hỗ trợ phát tán, cần tìm hạt bên dưới.","Is the fluff the seed?","It assists dispersal. Look beneath it for seed."],
    ],
    metrics: [
      ["Cây nguồn","Parent plants","5–10","Duy trì giống","Variety maintenance"],
      ["Đơn vị thu","Picking unit","1","Từng đầu hoa","Individual head"],
    ],
    comparisonTable: {"headersVi":["Đầu hoa","Dấu hiệu","Xử lý"],"headersEn":["Head","Sign","Action"],"rowsVi":[["Chưa chín","Khép","Chờ"],["Đến lứa","Bung lông","Hứng"],["Đã thu","Còn lông","Xoa nhẹ"]],"rowsEn":[["Immature","Closed","Wait"],["Ready","Fluffy","Collect"],["Collected","Fluff attached","Rub gently"]]},
    related: ["khi-nao-hat-du-gia-de-thu","cach-ly-giong-theo-lich-ra-hoa","sang-say-hat-kho-tach-vo"],
    references: [sources[1], sources[3]],
  }),
  guide({
    slug: "tia-cay-con-chung-o",
    group: "cham-soc-cay-giong",
    title: ["Hai cây con mọc chung một ô nên tỉa hay tách?","Two seedlings in one cell: thin or transplant?"],
    subtitle: ["Quyết định trước khi rễ đan chặt.","Decide before roots tangle."],
    summary: ["Giữ cây khỏe trong ô hoặc chuyển cây dư sang chỗ trống khi còn đủ điều kiện.","Keep a strong plant or move a spare while separation remains practical."],
    answer: ["Nếu mỗi ô chỉ cần một cây và rễ đã đan, dùng kéo sạch tỉa cây yếu sát mặt giá thể. Nếu giống chịu chuyển và rễ còn rời, có thể tách sớm khi lá thật bắt đầu xuất hiện.","For a single plant per cell and intertwined roots, snip the weaker seedling at mix level with clean scissors. For tolerant crops with separate roots, move extras as true leaves appear."],
    alt: ["Kéo nhỏ cạnh hai cây con trong cùng ô","Small scissors beside two seedlings sharing a cell"],
    tags: ["seed saving","seedling thinning"],
    sections: [
      ["Chọn cây giữ lại","So gốc, lá mới và thế đứng. Cây cao hơn nhưng thân mảnh, nghiêng về phía sáng chưa chắc là cây nên giữ. Nếu cổ rễ mềm hoặc thắt, tách ô nghi bệnh ra kiểm tra thay vì chuyển cây sang khay khỏe.","Choose the keeper","Compare bases, new leaves and posture. A taller plant with a thin leaning stem may be a poor choice. Isolate cells with soft or pinched stems instead of moving suspect seedlings into a healthy tray."],
      ["Nếu ưu tiên bầu nguyên","Khi lá thật xuất hiện, đưa kéo vào từ bên hông để nhìn rõ cả hai gốc. Cắt thân cây bỏ ngang mặt giá thể, lấy phần lá ra. Không nhổ tiếp phần rễ còn lại vì có thể kéo bật cây vừa chọn.","Preserve the plug","At true leaves approach from the side so both bases are visible. Cut the unwanted stem at the surface and remove foliage. Leave its roots undisturbed to avoid dislodging the retained plant."],
      ["Nếu cần giữ cả hai","Chuẩn bị ô ẩm trước. Với cây chịu chuyển như cà chua, nâng từ dưới bằng thìa nhỏ, đỡ bằng lá khi cần và tránh bóp thân. Nếu rễ không tách nhẹ nhàng, dừng lại. Ghi cây vừa chuyển riêng để theo dõi hồi phục.","Keep both if practical","Prepare a moist cell. For tolerant plants such as tomatoes lift from below with a spoon, supporting a leaf if needed without squeezing stems. Stop if roots resist gentle separation. Track moved seedlings separately."],
    ],
    steps: [
      ["Nhận lá","Tìm lá thật giữa hai lá mầm ở cây hai lá mầm.","Identify","Look between seed leaves for true leaves on dicots."],
      ["Chọn cách","Xem mức đan rễ và đặc tính giống.","Choose","Consider root overlap and crop tolerance."],
      ["Kiểm lại","Theo dõi cây giữ và cây chuyển riêng.","Review","Track retained and moved plants separately."],
    ],
    faqs: [
      ["Có tách dưa như cà chua?","Dưa nhạy với xáo trộn rễ, ưu tiên giữ bầu.","Treat cucumber like tomato?","Cucumber roots dislike disturbance. Favor intact plugs."],
      ["Tỉa xong có tính hai cây?","Chỉ ghi số cây còn sống sử dụng được.","Count both after thinning?","Count usable living plants only."],
    ],
    metrics: [
      ["Cây ban đầu","Starting plants","2","Trong một ô","In one cell"],
      ["Cây mục tiêu","Target plants","1","Mỗi ô sau xử lý","Per finished cell"],
    ],
    comparisonTable: {"headersVi":["Tình trạng","Ưu tiên","Cách làm"],"headersEn":["Condition","Priority","Method"],"rowsVi":[["Rễ đan","Giữ bầu","Tỉa"],["Rễ rời","Giữ cả hai","Tách nếu phù hợp"],["Gốc nhũn","Bảo vệ khay","Cách ly"]],"rowsEn":[["Tangled","Keep plug","Snip"],["Separate","Keep both","Move if suitable"],["Soft base","Protect tray","Isolate"]]},
    related: ["khay-uom-moc-khong-deu","gieo-hat-tren-khay-uom","cay-con-bi-vong-cao"],
    references: [sources[6], sources[5], sources[10]],
  }),
  guide({
    slug: "khay-uom-moc-khong-deu",
    group: "cham-soc-cay-giong",
    title: ["Khay ươm mọc không đều khi nào nên gieo bù?","When should you resow gaps in a seed tray?"],
    subtitle: ["Đếm ô trống theo vị trí trước khi mở gói hạt mới.","Map gaps before opening another packet."],
    summary: ["Phân biệt ô chưa mọc, cây đã đổ và cây mọc chậm để xử lý đúng.","Separate delayed emergence, empty cells and collapsed seedlings."],
    answer: ["Kiểm tra khoảng mọc của giống và bản đồ ô trống. Nếu đã qua mốc dự kiến, xem vài ô mẫu và sửa nguyên nhân trước khi gieo bù. Đánh dấu ngày mới để không trộn tuổi cây.","Check the expected emergence window and gap pattern. Once overdue inspect sample cells and correct likely causes before resowing. Mark the new date to separate ages."],
    alt: ["Khay cây non có các ô trống dọc mép","Seedling tray with empty edge cells"],
    tags: ["seed saving","uneven emergence"],
    sections: [
      ["Đọc hình dạng khoảng trống","Nếu mép khay trống liên tiếp, so độ ẩm và hướng gió với vùng giữa. Một dải trùng đường tưới có thể gợi ý hạt bị xô hoặc độ sâu khác nhau. Đây là giả thuyết để kiểm tra, chưa phải kết luận hạt kém.","Read the pattern","For an empty edge compare moisture and airflow with the center. A gap along a watering path may point to displaced seeds or uneven depth. Treat patterns as leads rather than proof of poor seed."],
      ["Xem lại ảnh ngày trước","Ô từng có cây rồi mất khác với ô chưa bao giờ nhú. Nếu thấy thân thắt hoặc gốc nhũn, tách phần nghi bệnh khỏi khay gieo mới. Với ô chưa nhú, mở nhẹ một mẫu ở mép và giữa để xem hạt còn nguyên vị trí hay không.","Review previous photos","A cell that lost a sprout differs from one that never emerged. Isolate suspect areas with pinched or mushy stems from new sowings. For unseen sprouts gently inspect an edge and center sample for seed position."],
      ["Tính phần cần bù","Ví dụ 72 ô có 58 cây đạt, 6 ô còn chờ và 8 ô xác định cần gieo lại. Nếu cần đủ 72 cây cùng tuổi, gieo bù muộn không giải quyết được chênh lệch tuổi. Dùng khay phụ và dự kiến hai ngày chuyển nếu cần.","Plan replacements","For example, 72 cells include 58 usable plants, 6 pending and 8 confirmed for resowing. If the order requires 72 plants of equal age, late sowing cannot erase an age gap. Use a second tray and consider two planting dates."],
    ],
    steps: [
      ["Chụp khay","Giữ một hướng chụp để so vị trí.","Photograph","Keep a fixed orientation."],
      ["Kiểm mẫu","So mép và giữa trước khi kết luận.","Sample","Compare edge and center."],
      ["Tách đợt","Ghi ngày và số ô gieo lại.","Separate","Record date and count resown."],
    ],
    faqs: [
      ["Gieo chồng lên hạt đang nhú?","Tránh làm xáo trộn mầm đang lên.","Sow over emerging seeds?","Avoid disturbing emerging seedlings."],
      ["Trống cả khay thì sao?","Rà nhiệt, ẩm và thử mẫu cùng lô.","Entire tray empty?","Review heat and moisture and test a lot sample."],
    ],
    metrics: [
      ["Ô ví dụ","Example cells","72","Mỗi ô một vị trí","Single positions"],
      ["Đợt gieo","Sowings","2","Gốc và bổ sung","Original and replacement"],
    ],
    comparisonTable: {"headersVi":["Trạng thái","Số ô","Việc làm"],"headersEn":["Status","Cells","Action"],"rowsVi":[["Đạt","58","Dưỡng"],["Chờ","6","Kiểm lại"],["Gieo lại","8","Khay phụ"]],"rowsEn":[["Usable","58","Grow on"],["Pending","6","Recheck"],["Resow","8","Spare tray"]]},
    related: ["tia-cay-con-chung-o","tinh-so-hat-can-mua","phong-benh-chet-rap-cay-con"],
    references: [sources[5], sources[6], sources[8], sources[10]],
  }),
  guide({
    slug: "tinh-so-hat-can-mua",
    group: "kinh-doanh-cay-giong",
    title: ["Cần mua bao nhiêu hạt để có đủ cây giống giao khách?","How many seeds should you buy for a seedling order?"],
    subtitle: ["Tính ngược từ số cây đạt đến số gói cần mua.","Work back from usable plants to whole packets."],
    summary: ["Dùng tỷ lệ mọc trên khay, tỷ lệ cây đạt sau dưỡng và tồn hạt để lập đơn mua.","Use tray emergence, subsequent grading and stock on hand to plan purchases."],
    answer: ["Chia số cây còn thiếu cho tích của tỷ lệ mọc và tỷ lệ đạt trong nhóm đã mọc. Làm tròn lên, trừ hạt sẵn dùng rồi chia cho số hạt mỗi gói và làm tròn lên lần nữa.","Divide the plant shortfall by emergence multiplied by the pass rate among emerged seedlings. Round up, deduct usable seed stock, divide by packet count and round up again."],
    alt: ["Hạt đậu cạnh gói mở và khay ươm trống","Pea seeds beside an open packet and empty tray"],
    tags: ["seed saving","seed purchasing"],
    sections: [
      ["Chọn đúng mẫu số","Ví dụ giả định gieo 100 hạt, mọc 80 cây và sau dưỡng còn 72 cây đạt. Tỷ lệ mọc là 80%, tỷ lệ đạt trong nhóm đã mọc là 90%. Tính trực tiếp từ hạt đến cây đạt được 72%. Nếu đã dùng tỷ lệ cuối, không nhân thêm tỷ lệ mọc.","Choose the denominator","Suppose 100 seeds produce 80 seedlings and 72 pass grading. Emergence is 80% and the pass rate among emerged plants is 90%. Overall success is 72%. When using the final rate directly, do not multiply by emergence again."],
      ["Đổi sang số gói","Đơn cần 90 cây, có sẵn 18 cây đạt chưa giữ cho ai, còn thiếu 72. Theo giả định trên cần gieo 100 hạt. Kho còn 25 hạt cùng chất lượng, phải mua ít nhất 75 hạt. Nếu mỗi gói có 40 hạt, mua 2 gói và dư 5 hạt sau gieo.","Convert to packets","An order for 90 plants with 18 free finished plants leaves 72 to grow. The example requires sowing 100 seeds. With 25 equivalent seeds on hand, buy at least 75. At 40 seeds per packet buy 2 packets and retain 5 seeds after sowing."],
      ["Thử kịch bản xấu hơn","Nếu tỷ lệ chung chỉ còn 60%, cần gieo 120 hạt để kỳ vọng 72 cây. Với cùng tồn kho cần mua 3 gói. Kiểm lại số ô và chỗ dưỡng trước khi nhận đơn. Đây là dự toán, không bảo đảm số cây giao được.","Stress the estimate","At 60% overall success sow 120 seeds to expect 72 plants. The same inventory now requires 3 packets. Check cells and holding space before accepting. These estimates cannot guarantee output."],
    ],
    steps: [
      ["Chốt nhu cầu","Trừ cây sẵn có chưa dành cho đơn khác.","Set demand","Deduct unreserved ready stock."],
      ["Tính hạt","Dùng dữ liệu cùng giống và điều kiện gần nhất.","Estimate seed","Use recent comparable batches."],
      ["Đặt gói","Kiểm số hạt trên bao bì và làm tròn lên.","Order","Check labeled count and round up."],
    ],
    faqs: [
      ["Gói chỉ ghi gam?","Cần số hạt mỗi gam của lô hoặc cân đếm mẫu trước.","Only grams listed?","Obtain lot-specific seeds per gram or weigh a counted sample."],
      ["Thay tỷ lệ mọc bằng thử giấy?","Dùng làm tham khảo rồi kiểm tra lại trên khay.","Use paper germination instead?","Treat it as a guide and check tray performance."],
    ],
    metrics: [
      ["Hạt mỗi gói","Seeds per packet","40","Giả định","Assumption"],
      ["Hạt trong kho","Stock seeds","25","Cùng chất lượng","Comparable quality"],
    ],
    comparisonTable: {"headersVi":["Tỷ lệ chung","Hạt gieo","Gói mua"],"headersEn":["Overall rate","Sow","Packets"],"rowsVi":[["60%","120","3"],["72%","100","2"],["80%","90","2"]],"rowsEn":[["60%","120","3"],["72%","100","2"],["80%","90","2"]]},
    related: ["khay-uom-moc-khong-deu","tu-uom-hay-mua-cay-con","thu-ty-le-nay-mam-hat-cu"],
    references: [sources[8], sources[6], sources[7]],
  }),
  guide({
    slug: "tu-uom-hay-mua-cay-con",
    group: "kinh-doanh-cay-giong",
    title: ["Tự ươm hay mua cây con? So chi phí cho cùng một ngày trồng","Raise seedlings or buy plugs? Compare costs for one planting date"],
    subtitle: ["So cây đạt đúng hẹn thay vì so giá một hạt với một chậu.","Compare plants ready on time, not a seed against a pot."],
    summary: ["Tính công, hao hụt, vận chuyển và chi phí mua bù trên cùng nhu cầu.","Include labor, losses, delivery and replacements for the same demand."],
    answer: ["Chốt số cây, giống, cỡ bầu và ngày cần trước khi so. Với phương án tự ươm, cộng tiền mua bù cho phần thiếu. Với phương án mua, cộng chi phí giao và kiểm nhận.","Fix quantity, cultivar, plug size and date first. Add shortfall purchases to home production and include delivery and inspection when buying."],
    alt: ["Khay rau giống cạnh gói hạt và sổ tính chi phí","Vegetable plugs beside a seed packet and notebook"],
    tags: ["seed saving","transplant budgeting"],
    sections: [
      ["Đặt cùng yêu cầu đầu ra","Ví dụ một đợt cần 60 cây cùng giống đúng ngày trồng. Chỉ tính cây thân chắc, bầu nguyên và đã quen điều kiện trồng. Nếu tự ươm còn cây nhỏ phải giữ thêm, ghi riêng thay vì coi như đã đủ số. Mọi khoản dưới đây là giả định bằng VND cho một đợt, không phải giá thị trường.","Define equivalent results","Suppose one planting requires 60 plants of one cultivar on a fixed date. Count only sturdy, intact, acclimated plugs. Log undersized plants separately. All amounts below are assumed VND per batch, not market prices."],
      ["Tính đủ công và phần thiếu","Tự ươm tốn 60 000 tiền hạt, 50 000 giá thể, 30 000 cho nước và khấu hao khay, 3 giờ công × 40 000 = 120 000. Tổng 260 000. Nếu chỉ có 54 cây đạt, mua bù 6 cây × 5 000 và thêm 20 000 phí nhận hàng, tổng thành 310 000.","Include labor and gaps","Sowing costs 60 000 for seed, 50 000 for mix, 30 000 for water and tray depreciation, plus 3 hours × 40 000 = 120 000 labor. Total 260 000. With only 54 ready, buy 6 at 5 000 and add 20 000 for receipt, bringing total cost to 310 000."],
      ["Đổi một giả định để xem quyết định có đổi","Mua đủ 60 cây × 5 000 cộng 30 000 giao và kiểm nhận là 330 000. Tự ươm có mua bù tiết kiệm 20 000. Nếu cần thêm 1 giờ công giá 40 000, tổng lên 350 000 và phương án mua rẻ hơn. Chưa tính thiệt hại do lỡ lịch hoặc giá trị cây dư.","Change one assumption","Buying 60 at 5 000 plus 30 000 delivery and inspection totals 330 000. Raising with replacements saves 20 000. Add 1 labor hour at 40 000 and the total reaches 350 000, making purchase cheaper. Delay losses and surplus value are excluded."],
    ],
    steps: [
      ["Định chuẩn","Ghi ngày, cỡ bầu và chất lượng cần.","Specify","Record date, size and grade."],
      ["Hỏi nguồn bù","Kiểm tra cùng giống còn giao đúng ngày không.","Check backup","Confirm cultivar and delivery date."],
      ["So tổng","Thay giờ công và số cây thiếu bằng thực tế.","Compare","Enter actual hours and shortfall."],
    ],
    faqs: [
      ["Khay có sẵn tính thế nào?","Phân bổ phần hao mòn cho lứa, tránh tính lại cả giá mua.","Existing trays?","Charge batch depreciation rather than full purchase cost."],
      ["Không mua bù được?","Đánh dấu phương án thiếu cây đúng hạn, không so như đã đủ.","No replacements available?","Flag unmet demand instead of comparing as complete."],
    ],
    metrics: [
      ["Nhu cầu","Demand","60","Cây cùng đợt","Plants per batch"],
      ["Công mẫu","Example labor","3 h","Phương án tự ươm","Home production"],
    ],
    comparisonTable: {"headersVi":["Phương án","Cây đủ","Tổng VND"],"headersEn":["Option","Ready plants","Total VND"],"rowsVi":[["Tự ươm đủ","60","260 000"],["Ươm và bù","60","310 000"],["Mua hết","60","330 000"]],"rowsEn":[["Raise all","60","260 000"],["Raise and top up","60","310 000"],["Buy all","60","330 000"]]},
    related: ["tinh-so-hat-can-mua","tinh-gia-thanh-cay-giong","chi-phi-cho-ke-uom"],
    references: [sources[7], sources[9], sources[5]],
  }),
];
