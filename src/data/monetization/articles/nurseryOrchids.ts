import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "How Are Orchids Propagated?",
    "url": "https://www.aos.org/orchids/orchid-breeding-and-hybridizing/how-are-orchids-propagated",
    "source": "American Orchid Society"
  },
  {
    "title": "How to grow Phalaenopsis (moth orchids)",
    "url": "https://www.rhs.org.uk/plants/phalaenopsis/growing-guide",
    "source": "Royal Horticultural Society"
  },
  {
    "title": "How to grow cymbidium orchids",
    "url": "https://www.rhs.org.uk/plants/cymbidium-orchids/how-to-grow-cymbidium-orchids",
    "source": "Royal Horticultural Society"
  },
  {
    "title": "Cattleya Culture Sheet",
    "url": "https://www.aos.org/orchid-care/care-sheets/cattleya-culture-sheet",
    "source": "American Orchid Society"
  },
  {
    "title": "In Celebration of Orchids",
    "source": "University of Missouri",
    "url": "https://ipm.missouri.edu/meg/2023/1/orchid-DT/",
    "publishedDate": "2023-01-26"
  },
  {
    "title": "What is the proper care for a moth orchid?",
    "url": "https://yardandgarden.extension.iastate.edu/faq/what-proper-care-moth-orchid",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Enterprise Budgeting",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting",
    "source": "University of Maryland Extension",
    "publishedDate": "2021-03-30"
  },
  {
    "title": "The New Economics of Greenhouse Production",
    "url": "https://ellisonchair.tamu.edu/files/2013/09/Combined-costing-series.pdf",
    "source": "Texas A&M University, Ellison Chair"
  },
  {
    "title": "Cymbidium Culture (March 2009)",
    "url": "https://www.aos.org/orchid-care/orchid-care-and-culture-sheets/cymbidium-culture-sheet/cymbidium-culture",
    "source": "American Orchid Society"
  },
  {
    "title": "Care of Phalaenopsis Orchids (Moth Orchids)",
    "url": "https://www.extension.umd.edu/resource/care-phalaenopsis-orchids-moth-orchids",
    "source": "University of Maryland Extension",
    "publishedDate": "2023-03-13"
  },
  {
    "title": "Orchid Care and Repotting",
    "url": "https://homegarden.cahnr.uconn.edu/factsheets/orchid-care-and-repotting/",
    "source": "University of Connecticut"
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
    lastUpdated: '2026-12-29', isPillar: false, readTimeMinutes: 3,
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

export const NURSERY_ORCHIDS: ArticleFullContent[] = [
  guide({
    slug: "lan-don-than-hay-da-than",
    group: "bat-dau-vuon-uom",
    title: ["Lan đơn thân hay đa thân? Nhìn đâu để chọn cách nhân giống?","How orchid growth habits guide propagation"],
    subtitle: ["Tìm chỗ lá mới mọc trước khi nghĩ đến tách bụi.","Find where new leaves grow before considering division."],
    summary: ["So hồ điệp với Cattleya để nhận ra hướng cây phát triển.","Compare moth orchids and Cattleya to trace growth direction."],
    answer: ["Hồ điệp thường kéo dài một trục chính, có thể nhân từ cây con trên vòi hoa. Cattleya phát triển ngang qua thân rễ và có thể chia bụi khi đủ lớn.","Moth orchids usually extend a single axis and may produce plantlets on flower spikes. Cattleyas spread along a rhizome and can be divided when large enough."],
    alt: ["Hồ điệp lá rộng và cụm Cattleya có nhiều giả hành","Broad-leaved moth orchid beside a Cattleya with multiple pseudobulbs"],
    tags: ["orchids","growth habit"],
    sections: [
      ["Nhìn từ trên xuống","Ở hồ điệp, lá non thường xuất hiện giữa các lá phía trên. Nhiều rễ bò ra ngoài chậu vẫn có thể thuộc cùng một cây. Lần về gốc từng rễ để tránh đếm nhầm chúng thành cây con.","Look from above","A moth orchid unfolds leaves at the top center. Several roots spilling over the rim may belong to the same plant. Trace them to their origin before counting potential offspring."],
      ["Nhìn ngang mặt chậu","Ở Cattleya, tìm đoạn thân nối các phần phình mang lá gọi là giả hành. Xác định giả hành già và hướng mầm mới vươn tới. Một dãy giả hành nối nhau vẫn là một bụi cho đến khi được chia.","Look across the pot","On Cattleya find the stem connecting swollen leafy segments called pseudobulbs. Locate older bulbs and the direction of new shoots. A connected row remains one clump until divided."],
      ["Chọn việc tiếp theo","Nếu hồ điệp chỉ có vòi hoa và nụ, tiếp tục chăm cây. Với lan đa thân, đếm phần khỏe và đánh dấu mầm trước khi chia. Một số lan đa thân như lan hài mọc thành quạt lá, không có giả hành rõ.","Decide what comes next","If a moth orchid has only spikes and buds, keep growing it. For sympodial orchids count healthy units and mark new shoots. Some, such as slipper orchids, form leaf fans without distinct pseudobulbs."],
    ],
    steps: [
      ["Quan sát","Tìm lá non.","Observe","Locate new leaves."],
      ["Lần gốc","Kiểm tra phần nối.","Trace","Check connections."],
      ["Ghi nhãn","Ghi kiểu sinh trưởng.","Label","Record growth habit."],
    ],
    faqs: [
      ["Nhiều vòi là nhiều cây?","Một cây có thể mang nhiều vòi.","Several spikes mean several plants?","One plant can bear multiple spikes."],
      ["Chưa rõ tên cây thì sao?","Chụp cả gốc và lá để xác định trước khi cắt.","Unknown orchid?","Photograph base and leaves for identification before cutting."],
    ],
    metrics: [
      ["Kiểu mọc","Habits","2","Đơn và đa thân","Monopodial and sympodial"],
      ["Góc quan sát","Views","2","Trên và ngang","Top and side"],
    ],
    comparisonTable: {"headersVi":["Lan","Dấu hiệu","Hướng xử lý"],"headersEn":["Orchid","Sign","Action"],"rowsVi":[["Hồ điệp","Trục chính","Tìm cây con"],["Cattleya","Giả hành","Đếm bụi"],["Lan hài","Quạt lá","Xem gốc"]],"rowsEn":[["Moth orchid","Main axis","Look for plantlets"],["Cattleya","Pseudobulbs","Assess clump"],["Slipper","Leaf fans","Check base"]]},
    related: ["tach-bui-lan-da-than","uom-gia-hanh-lan-cu","tach-keiki-lan-ho-diep"],
    references: [sources[4], sources[0], sources[1]],
  }),
  guide({
    slug: "vo-thong-hay-reu-cho-lan",
    group: "bat-dau-vuon-uom",
    title: ["Vỏ thông hay rêu nước cho hồ điệp con?","Bark or sphagnum for young moth orchids?"],
    subtitle: ["Chọn theo thời gian khô ở chính kệ ươm.","Choose by drying time on your own shelf."],
    summary: ["So độ giữ nước ở lõi chậu trước khi đổi giá thể.","Compare moisture at the center before changing media."],
    answer: ["Rêu nước sphagnum thường giữ ẩm lâu hơn vỏ cây dạng miếng. Nếu lõi chậu thường xuyên ướt, kiểm tra độ nén và lỗ thoát trước khi thay cả lô.","Sphagnum usually retains water longer than bark chips. If the center stays wet, inspect packing and drainage before changing the batch."],
    alt: ["Vỏ thông dạng miếng và rêu nước bên chậu hồ điệp nhỏ","Bark chips and sphagnum beside a small moth orchid"],
    tags: ["orchids","sphagnum"],
    sections: [
      ["Mở lớp trang trí","Nhấc chậu nhựa ra khỏi vỏ ngoài. Nhìn qua thành xem dưới lớp vỏ thông có nút rêu ôm gốc không. Khi hai lớp khô khác nhau, mặt chậu sáng màu vẫn có thể che một lõi ẩm.","Remove the cover","Lift the plastic pot out of its sleeve. Look for a moss plug beneath surface bark. When layers dry at different rates, pale bark can conceal a damp center."],
      ["Thử trên cặp chậu","Chọn hai cây tương đương vừa đến kỳ thay chậu. Dùng chậu cùng cỡ, đặt cạnh nhau, mỗi cây một loại giá thể. Sau khi tưới và để ráo, ghi độ nặng và thời gian tới lúc cần tưới lại.","Trial a pair","Select similar plants due for repotting. Use equal pots side by side with different media. After watering and draining, note pot weight and the interval until each needs water again."],
      ["Chỉnh theo kệ","Nếu rêu còn ướt khi vỏ thông đã se, chia nhóm tưới. Nếu vỏ thông khô quá nhanh giữa hai lần kiểm tra, thử rêu ở một nhóm nhỏ. Giữ rễ thoáng và tránh nhồi chặt.","Adapt to the shelf","If moss remains wet as bark begins drying, water separately. If bark dries too quickly between checks, trial moss on a small group. Keep roots aerated and avoid tight packing."],
    ],
    steps: [
      ["Kiểm tra","Tìm lõi rêu.","Inspect","Look for a moss core."],
      ["Ghi ngày","Theo dõi từng chậu.","Date","Track pots individually."],
      ["Phân nhóm","Xếp theo tốc độ khô.","Group","Sort by drying rate."],
    ],
    faqs: [
      ["Mặt khô là tưới?","Xem thêm bên trong và sức nặng chậu.","Water when the top dries?","Check inside and weigh by hand."],
      ["Có cần thay ngay khi thấy rêu?","Nếu rễ khỏe và độ ẩm phù hợp, tiếp tục theo dõi.","Replace moss immediately?","Monitor if roots and moisture are satisfactory."],
    ],
    metrics: [
      ["Chậu thử","Trial pots","2","Cùng cỡ","Equal size"],
      ["Biến thay đổi","Variable","1","Loại giá thể","Medium type"],
    ],
    comparisonTable: {"headersVi":["Vật liệu","Kiểm tra","Điều chỉnh"],"headersEn":["Medium","Check","Adjust"],"rowsVi":[["Rêu","Lõi ướt","Giãn tưới"],["Vỏ","Khô nhanh","Xem sớm"],["Phối lớp","Chênh ẩm","Kiểm tra lõi"]],"rowsEn":[["Moss","Wet center","Wait longer"],["Bark","Rapid drying","Check sooner"],["Layered","Uneven","Check core"]]},
    related: ["tach-keiki-lan-ho-diep","re-gio-lan-ho-diep","tuoi-lan-ho-diep-chau-kep"],
    references: [sources[5], sources[1], sources[10]],
  }),
  guide({
    slug: "tach-bui-lan-da-than",
    group: "ky-thuat-nhan-giong",
    title: ["Tách bụi lan đa thân cần giữ mấy giả hành?","How many pseudobulbs should an orchid division keep?"],
    subtitle: ["Đếm theo từng chi lan và tìm mắt đang phát triển.","Count by genus and locate active growth."],
    summary: ["So tiêu chí tách Cattleya và Cymbidium trước khi cắt thân rễ.","Compare Cattleya and Cymbidium before cutting the rhizome."],
    answer: ["AOS khuyên giữ 3–5 giả hành mỗi phần Cattleya để hạn chế gián đoạn ra hoa. Với Cymbidium, RHS khuyên mỗi phần có ít nhất 5 giả hành khỏe.","AOS advises 3–5 pseudobulbs per Cattleya division to limit flowering interruptions. RHS recommends at least 5 healthy pseudobulbs per Cymbidium division."],
    alt: ["Hai phần lan đa thân với lá, giả hành và rễ bên kéo","Two orchid divisions with leaves, pseudobulbs and roots beside snips"],
    tags: ["orchids","division"],
    sections: [
      ["Vẽ đường chia","Gỡ vừa đủ giá thể để thấy thân rễ nối các giả hành. Đánh dấu mầm mới và rễ khỏe của từng phía. Dùng hai sợi dây màu khoanh thử các nhóm trước khi đưa dụng cụ vào giữa bụi.","Map the cuts","Clear enough medium to see the connecting rhizome. Mark new shoots and healthy roots on each side. Outline possible groups with colored ties before inserting tools into the clump."],
      ["Thử phép chia","Ví dụ bụi Cymbidium có 9 giả hành khỏe. Chia thành 5 và 4 khiến phần nhỏ thiếu so với hướng dẫn RHS. Giữ nguyên bụi nếu mục tiêu là hai phần cùng đủ sức và đổi chậu khi cần.","Test the split","Take a Cymbidium with 9 healthy pseudobulbs. Splitting into 5 and 4 leaves the smaller piece below RHS guidance. Keep it together if both pieces must meet that target and repot as needed."],
      ["Gắn nhãn theo sức mầm","Với Cattleya, nhóm có mầm đang lớn khác nhóm chỉ còn mắt ngủ. Để riêng phần già còn mắt sống cho việc ươm thử. Ghi số giả hành và tình trạng mầm thay vì hẹn cả hai cùng ra hoa.","Label by growth","In Cattleya a section with a growing lead differs from one carrying only dormant eyes. Reserve viable old bulbs for a separate trial. Record bulb count and growth status instead of promising simultaneous bloom."],
    ],
    steps: [
      ["Nhận diện","Xác nhận chi lan.","Identify","Confirm genus."],
      ["Đếm","Loại phần hỏng khỏi phép tính.","Count","Exclude damaged units."],
      ["Cắt","Dùng dụng cụ sạch, giữ rễ hai bên.","Cut","Use clean tools and spare roots on both sides."],
    ],
    faqs: [
      ["Bụi chật có phải chia?","Có thể chỉ thay chậu lớn hơn.","Must crowded plants be divided?","A larger pot may suffice."],
      ["Đếm lá thay được không?","Một giả hành có thể mang nhiều lá.","Can I count leaves instead?","One pseudobulb can carry several leaves."],
    ],
    metrics: [
      ["Giả hành Cattleya","Cattleya bulbs","≥6","Trưởng thành trước khi cân nhắc chia","Mature before considering division"],
      ["Giả hành Cymbidium","Cymbidium bulbs","≥5","Khỏe mỗi phần","Healthy per division"],
    ],
    comparisonTable: {"headersVi":["Nhóm","Giả hành mỗi phần","Lưu ý"],"headersEn":["Group","Bulbs per piece","Note"],"rowsVi":[["Cattleya","3–5","Xem mầm"],["Cymbidium","≥5","Chọn khỏe"],["Phần già","Tùy mắt","Ươm riêng"]],"rowsEn":[["Cattleya","3–5","Check lead"],["Cymbidium","≥5","Healthy only"],["Backbulbs","Check eyes","Separate trial"]]},
    related: ["lan-don-than-hay-da-than","uom-gia-hanh-lan-cu","thay-chau-lan-cattleya"],
    references: [sources[3], sources[2], sources[0]],
  }),
  guide({
    slug: "uom-gia-hanh-lan-cu",
    group: "ky-thuat-nhan-giong",
    title: ["Ươm lại giả hành địa lan Cymbidium đã rụng lá","Starting Cymbidium from leafless backbulbs"],
    subtitle: ["Tìm mắt ngủ ở chân giả hành khi thay chậu.","Look for dormant eyes at the base during repotting."],
    summary: ["Chọn phần già còn chắc và theo dõi đợt mầm đầu.","Select firm backbulbs and track the first shoot."],
    answer: ["Chọn giả hành già còn chắc, bỏ bẹ khô và kiểm tra chân gốc. Dựng đứng trong giá thể thoáng, giữ ẩm đều. Mắt ngủ có thể cần 1–2 tháng mới bật theo hướng dẫn AOS.","Select firm backbulbs, remove dry sheaths and inspect the base. Stand upright in airy mix and maintain even moisture. AOS describes a possible wait of 1–2 months for shoots."],
    alt: ["Giả hành lan già với mầm xanh nhỏ sát chân","Orchid backbulbs with a small green shoot near the base"],
    tags: ["orchids","Cymbidium"],
    sections: [
      ["Chọn lúc đã mở bầu","Tận dụng đợt thay chậu cần thiết để chọn phần già tách ra. Bóc nhẹ bẹ khô dễ rời, quan sát kẽ gốc xem có côn trùng. Tách riêng phần nghi ngờ và bỏ phần mềm nhũn.","Select during repotting","Use a necessary repotting session to recover old bulbs. Ease away loose dry sheaths and check basal crevices for insects. Isolate questionable pieces and discard soft collapsing ones."],
      ["Giữ đúng chiều","Đặt phần chân từng nối với thân rễ xuống dưới. AOS mô tả cách dùng vỏ cây mịn phối cát, đặt phần đáy sâu khoảng 1,3–2,5 cm. Chèn vừa đủ giữ thẳng, tránh vùi cả giả hành.","Orient the bulb","Set the former rhizome end downward. AOS describes fine bark mixed with sand and a base about 1.3–2.5 cm beneath the surface. Support it upright without burying the entire bulb."],
      ["Đợi rễ sau mầm","Khi mắt xanh nhú lên, chụp cùng thước thay vì nhổ lên tìm rễ. Theo AOS, mầm dài khoảng 8 cm có thể bắt đầu ra rễ. Đêm mát hơn có thể kéo dài thời gian chờ.","Wait for roots","Photograph emerging shoots beside a ruler instead of lifting to find roots. AOS notes roots may begin when shoots reach about 8 cm. Cooler nights can extend the wait."],
    ],
    steps: [
      ["Chọn","Kiểm tra dưới bẹ.","Select","Inspect under sheaths."],
      ["Đặt","Giữ chân hướng xuống.","Position","Keep the base down."],
      ["Ghi","Theo dõi mầm và rễ riêng.","Record","Track shoots and roots separately."],
    ],
    faqs: [
      ["Còn xanh là chắc nảy?","Cần mắt sống và điều kiện phù hợp.","Does green guarantee growth?","A viable eye and suitable conditions matter."],
      ["Có nên tách bụi chỉ để lấy phần già?","Ưu tiên lúc cây đã cần thay chậu.","Divide just to collect bulbs?","Prefer a scheduled repot."],
    ],
    metrics: [
      ["Tháng chờ","Months to sprout","1–2","Tham khảo","Approximate"],
      ["Mầm (cm)","Shoot (cm)","8","Mốc xem rễ","Root check guide"],
    ],
    comparisonTable: {"headersVi":["Tình trạng","Việc làm","Theo dõi"],"headersEn":["State","Action","Watch"],"rowsVi":[["Chắc","Ươm","Mắt ngủ"],["Có mầm","Giữ ổn định","Rễ"],["Mềm nhũn","Loại","Phần lân cận"]],"rowsEn":[["Firm","Start","Eyes"],["Sprout","Keep stable","Roots"],["Mushy","Discard","Neighbors"]]},
    related: ["lan-don-than-hay-da-than","tach-bui-lan-da-than","thay-chau-lan-cattleya"],
    references: [sources[8], sources[0]],
  }),
  guide({
    slug: "tach-keiki-lan-ho-diep",
    group: "nhan-giong-tung-cay",
    title: ["Khi nào tách keiki trên vòi hoa hồ điệp?","When to remove a keiki from a moth orchid spike"],
    subtitle: ["Chờ cây con tự có bộ rễ khỏe.","Wait for the plantlet to develop healthy roots."],
    summary: ["Nhận diện cây con trên vòi và chọn chậu đầu tiên.","Identify a spike plantlet and choose its first pot."],
    answer: ["Keiki là cây con có thể mọc từ mắt trên vòi hoa. Theo RHS, hãy đợi cây có vài rễ khỏe rồi mới tách và trồng vào giá thể dành cho lan.","A keiki is a plantlet that can emerge from a flower spike node. RHS recommends waiting for several good roots before detaching and potting in orchid mix."],
    alt: ["Cây con hồ điệp mọc trên vòi với lá nhỏ và rễ buông xuống","Moth orchid plantlet with small leaves and hanging roots on a spike"],
    tags: ["orchids","keiki"],
    sections: [
      ["Lần rễ về điểm xuất phát","Đặt tờ giấy sáng sau vòi để nhìn rõ. Rễ của keiki xuất phát ngay dưới cụm lá nhỏ. Rễ dài của cây mẹ có thể vắt ngang khiến người mới tưởng cây con đã đủ rễ.","Trace roots to their origin","Hold light paper behind the spike. Keiki roots begin beneath its tiny leaf cluster. A long parent root crossing the spike can make an immature plantlet look ready."],
      ["Chuẩn bị trước khi cắt","Ướm chậu nhỏ có lỗ thoát theo độ xòe tự nhiên của rễ. Đỡ cây con và dùng kéo sạch cắt vòi hai bên điểm bám, tránh phạm gốc. Nếu phải bẻ rễ mới lọt chậu, đổi dáng chậu.","Prepare first","Fit a small draining pot to the natural root spread. Support the plantlet and cut the spike on either side with clean snips, sparing the base. Change pot shape if roots would need to snap to fit."],
      ["Giữ tâm lá thoáng","Đưa giá thể vào khoảng giữa các rễ, gõ nhẹ thành chậu cho vật liệu ổn định. Để tâm lá trên mặt. Chụp ảnh đầu rễ nhìn qua thành chậu trong để so sự phát triển về sau.","Keep the crown clear","Guide mix between roots and tap the pot to settle it. Leave the crown above the surface. Photograph visible root tips through a clear wall to compare later growth."],
    ],
    steps: [
      ["Xác nhận","Tìm rễ riêng.","Confirm","Find independent roots."],
      ["Đỡ","Giữ cây trước khi cắt.","Support","Steady before cutting."],
      ["Đặt","Tránh nén lên rễ.","Pot","Avoid crushing roots."],
    ],
    faqs: [
      ["Có lá nhưng chưa có rễ?","Giữ trên vòi và theo dõi.","Leaves but no roots?","Keep it attached and monitor."],
      ["Cây mọc sát gốc có làm vậy?","Hướng dẫn này chỉ áp dụng cây trên vòi.","What about basal growth?","This guide covers spike keikis only."],
    ],
    metrics: [
      ["Vị trí cắt","Cuts","2","Hai bên điểm bám","Either side of node"],
      ["Cây mỗi chậu","Plant per pot","1","Để theo dõi","For monitoring"],
    ],
    comparisonTable: {"headersVi":["Quan sát","Kết luận","Việc làm"],"headersEn":["Observation","Finding","Action"],"rowsVi":[["Lá mới","Chưa rõ rễ","Đợi"],["Nhiều rễ khỏe","Có thể tách","Ướm chậu"],["Rễ bị ép","Chậu chật","Đổi chậu"]],"rowsEn":[["Leaves","Roots unclear","Wait"],["Several good roots","Ready","Fit pot"],["Crushed roots","Tight fit","Resize"]]},
    related: ["lan-don-than-hay-da-than","vo-thong-hay-reu-cho-lan","re-gio-lan-ho-diep"],
    references: [sources[1], sources[0]],
  }),
  guide({
    slug: "thay-chau-lan-cattleya",
    group: "nhan-giong-tung-cay",
    title: ["Thay chậu Cattleya khi mầm mới sát mép","Repotting Cattleya as new growth reaches the rim"],
    subtitle: ["Nhìn hướng thân rễ và đầu rễ non.","Check rhizome direction and fresh root tips."],
    summary: ["Quyết định giữ bụi, chọn cỡ chậu và chừa chỗ cho mầm.","Decide when to keep the clump, size the pot and leave growth space."],
    answer: ["Nếu thân rễ vượt mép hoặc giá thể mục làm nước thoát chậm, cân nhắc thay chậu. AOS ưu tiên lúc rễ hoặc mầm mới vừa nhú. Nếu chưa có dấu hiệu đó, thường đợi sau hoa.","Consider repotting when the rhizome crosses the rim or decayed mix drains slowly. AOS favors emerging roots or shoots. Otherwise wait until flowering ends."],
    alt: ["Cattleya có mầm gần mép chậu cạnh chậu trống","Cattleya with fresh growth near the rim beside an empty pot"],
    tags: ["orchids","Cattleya"],
    sections: [
      ["Phân biệt rễ và thân rễ","Rễ thường có dạng dây, còn thân rễ là phần nối chân các giả hành. Theo đường nối từ phần già đến mầm mới. Nếu chỉ có rễ bò ra ngoài, xem thêm khoảng trống phía mầm và tình trạng giá thể.","Tell roots from rhizomes","Roots look cordlike. The rhizome connects pseudobulb bases. Trace it from older growth toward the newest shoot. If only roots escape, also check space ahead of the shoot and medium condition."],
      ["Ướm cỡ mới","AOS gợi ý chừa chỗ cho khoảng 2 năm sinh trưởng, thường tăng đường kính 5–8 cm. Thử đặt cây vào chậu trống. Xoay hướng mầm về phần rộng, kiểm tra cả chiều cao để thân rễ không bị lấp sâu.","Dry fit","AOS suggests room for roughly 2 years of growth, often increasing diameter by 5–8 cm. Test the empty pot. Turn the lead toward open space and check height to avoid burying the rhizome deeply."],
      ["Hạn chế xê dịch","Đỡ phần giả hành già khi thêm vỏ cây quanh rễ. Tránh ấn vào đầu rễ đang lớn. Nếu bụi chao khi nhấc chậu, cố định bằng điểm tựa tạm rồi kiểm tra lại sau khi rễ bám.","Limit movement","Support older bulbs while filling bark around roots. Avoid pressing tender tips. If the clump rocks when lifted, add temporary support and reassess once roots anchor."],
    ],
    steps: [
      ["Kiểm","Quan sát lúc nước thoát.","Check","Observe drainage."],
      ["Xoay","Chừa chỗ phía mầm.","Orient","Leave space ahead."],
      ["Đỡ","Giữ bụi vững.","Support","Stabilize the clump."],
    ],
    faqs: [
      ["Có chia luôn bụi nhỏ?","Ưu tiên giữ nguyên nếu chưa đủ giả hành trưởng thành.","Divide a small clump too?","Keep it intact until enough bulbs mature."],
      ["Đến hạn là phải thay?","Xem tình trạng vật liệu và hướng cây mọc.","Repot on a fixed date?","Check medium and growth direction."],
    ],
    metrics: [
      ["Tăng đường kính (cm)","Diameter increase (cm)","5–8","Tham khảo AOS","AOS guide"],
      ["Năm sinh trưởng","Years of growth","2","Ước lượng chỗ trống","Space estimate"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Xem thêm","Hành động"],"headersEn":["Sign","Check","Action"],"rowsVi":[["Rễ ngoài","Chỗ trống","Quan sát"],["Thân vượt","Mầm","Ướm chậu"],["Vỏ mục","Thoát chậm","Thay mới"]],"rowsEn":[["Exposed roots","Room","Observe"],["Rhizome over rim","Shoot","Fit pot"],["Decayed bark","Slow drainage","Renew"]]},
    related: ["lan-don-than-hay-da-than","tach-bui-lan-da-than","tinh-gia-dich-vu-thay-chau-lan"],
    references: [sources[3], sources[0]],
  }),
  guide({
    slug: "re-gio-lan-ho-diep",
    group: "cham-soc-cay-giong",
    title: ["Rễ gió hồ điệp bò ra ngoài có nên cắt?","Should you trim aerial roots on a moth orchid?"],
    subtitle: ["Phân biệt rễ khỏe với phần đã hỏng.","Separate healthy roots from damaged tissue."],
    summary: ["Quan sát màu, độ chắc và đường đi của rễ trước khi chuyển chậu.","Check color, firmness and root position before moving pots."],
    answer: ["Giữ rễ gió khỏe dù chúng vươn khỏi chậu. Rễ khô bề mặt có thể bạc trắng và chuyển xanh nhạt khi thấm nước. Đừng cắt chỉ vì màu bạc.","Keep healthy aerial roots even outside the pot. Dry surfaces can appear silvery white and turn pale green when wet. Silver alone is no reason to cut."],
    alt: ["Rễ gió bạc có đầu xanh vươn qua miệng chậu hồ điệp","Silvery aerial roots with green tips over a moth orchid pot"],
    tags: ["orchids","aerial roots"],
    sections: [
      ["Lần theo rễ trước khi nhấc","Hồ điệp vốn có thể bám trên thân cây. Trên kệ, rễ có thể luồn giữa nan hoặc vòng qua chậu bên. Nhìn cả phía sau và đáy trước khi kéo chậu ra để tránh làm gãy đầu non.","Trace before lifting","Moth orchids naturally attach to trees. On shelves roots may weave through slats or loop around adjacent pots. Check the back and base before sliding a pot out to spare growing tips."],
      ["So cùng một đoạn","Chụp rễ trước và sau khi tưới. Lớp ngoài hút nước có thể đổi màu rõ, trong khi đoạn khác đổi ít hơn. Quan sát độ căng và mô mềm nhũn nếu có, tránh bóp mạnh để thử.","Compare the same section","Photograph roots before and after watering. The absorbent surface may change color markedly in some places and less in others. Look for plumpness or collapse without squeezing hard."],
      ["Đổi chỗ thay vì cắt cho gọn","Để khoảng trống nơi rễ đang vươn. Nếu rễ đã bám vào giá đỡ, di chuyển cả giá khi có thể. Kiểm tra riêng độ ẩm bên trong vì rễ trên không có thể khô trước lõi chậu.","Make room","Clear space along the growing tip. Move the support with attached roots when practical. Check moisture inside separately because exposed roots can dry sooner than the center."],
    ],
    steps: [
      ["Nhìn","Kiểm tra dưới kệ.","Look","Check below the shelf."],
      ["So màu","Cùng đoạn sau tưới.","Compare","Recheck after watering."],
      ["Bố trí","Tránh chèn rễ.","Arrange","Avoid trapping roots."],
    ],
    faqs: [
      ["Có ép hết vào chậu?","Để rễ khỏe theo hướng tự nhiên nếu ép dễ gãy.","Force all roots inside?","Leave them naturally positioned if bending risks breakage."],
      ["Rễ bạc cần tưới cả chậu?","Xem thêm độ ẩm giá thể.","Water when roots turn silver?","Check the medium too."],
    ],
    metrics: [
      ["Lần quan sát","Observations","2","Trước và sau tưới","Before and after water"],
      ["Rễ khỏe cần cắt","Healthy roots to trim","0","Chỉ vì mọc ngoài","For exposure alone"],
    ],
    comparisonTable: {"headersVi":["Rễ","Kiểm tra","Việc làm"],"headersEn":["Root","Check","Action"],"rowsVi":[["Bạc","Độ chắc","Giữ nếu khỏe"],["Vướng","Điểm bám","Gỡ nhẹ nếu rời"],["Mềm","Ẩm trong","Kiểm tra kỹ"]],"rowsEn":[["Silver","Firmness","Keep if sound"],["Caught","Attachment","Free loose sections"],["Soft","Internal moisture","Inspect"]]},
    related: ["vo-thong-hay-reu-cho-lan","tach-keiki-lan-ho-diep","tuoi-lan-ho-diep-chau-kep"],
    references: [sources[9], sources[1]],
  }),
  guide({
    slug: "tuoi-lan-ho-diep-chau-kep",
    group: "cham-soc-cay-giong",
    title: ["Tưới hồ điệp trong chậu kép sao cho ráo nước?","How to drain a moth orchid in a decorative outer pot"],
    subtitle: ["Nhấc chậu trong ra để nhìn đường nước thoát.","Lift out the inner pot to see where water goes."],
    summary: ["Tách bước làm ướt giá thể và bước đưa cây về chỗ trưng.","Separate watering from returning the plant to display."],
    answer: ["Nhấc chậu có lỗ ra khỏi vỏ trang trí, tưới vào giá thể rồi để ráo. Kiểm tra đáy vỏ và tâm lá trước khi đặt lại, tránh để nước đọng ở cả hai nơi.","Remove the draining pot from its decorative cover, water the medium and drain. Check the cover base and leaf crown for trapped water before replacing it."],
    alt: ["Hồ điệp trong chậu trong suốt bên vỏ chậu gốm","Moth orchid in a transparent pot beside a ceramic cover"],
    tags: ["orchids","cachepot"],
    sections: [
      ["Xem đáy trước khi tưới","Nếu đáy vỏ còn nước từ lần trước, đổ hết và kiểm tra lỗ chậu trong. Một lớp rêu ướt bên dưới vỏ cây có thể giữ ẩm lâu. Nhấc chậu cân tay và nhìn thành trong trước khi quyết định tưới.","Check the base first","Empty any leftover water and inspect the inner outlets. Moss under bark can stay damp. Lift the pot to judge its weight and look through the wall before deciding to water."],
      ["Với chậu vỏ cây","Đại học Maryland gợi ý tưới thành 3–4 lượt trong khoảng 10 phút để vỏ cây hút dần. Hướng nước vào giá thể, chờ giữa các lượt. Không dùng lịch này tự động cho chậu rêu còn ướt.","For bark pots","Maryland Extension suggests 3–4 passes over about 10 minutes so bark absorbs water gradually. Aim at the mix and pause between passes. Avoid applying this routine to still-wet moss."],
      ["Kiểm tra khi trả chậu","Đặt chậu trên giá thoát cho tới khi ngừng nhỏ giọt. Nếu nước lọt vào tâm lá, thấm nhẹ bằng góc giấy sạch. Sau khi đưa về kệ, nhấc thử lần nữa để tìm nước rỉ muộn.","Check on return","Drain on a rack until dripping stops. Wick splashes out of the crown with a clean paper corner. After returning to the shelf, lift once more to check for delayed runoff."],
    ],
    steps: [
      ["Nhấc","Tách hai chậu.","Lift","Separate containers."],
      ["Tưới","Tránh tâm lá.","Water","Avoid the crown."],
      ["Trả","Kiểm tra vỏ khô.","Return","Check dry cover."],
    ],
    faqs: [
      ["Có tưới xuyên qua vỏ kín?","Nên nhấc lõi để kiểm soát nước dư.","Water inside a sealed cover?","Lift the liner to control excess."],
      ["Rêu và vỏ cùng ngày tưới?","Đối chiếu độ ẩm từng chậu.","Same day for moss and bark?","Check each pot individually."],
    ],
    metrics: [
      ["Lượt tưới","Passes","3–4","Ví dụ vỏ cây","Bark example"],
      ["Phút","Minutes","10","Tổng thời gian tham khảo","Approximate overall time"],
    ],
    comparisonTable: {"headersVi":["Nơi xem","Dấu hiệu","Thao tác"],"headersEn":["Location","Sign","Action"],"rowsVi":[["Vỏ","Có nước","Đổ"],["Đáy","Nhỏ giọt","Chờ"],["Tâm","Đọng","Thấm"]],"rowsEn":[["Cover","Water","Empty"],["Base","Drips","Wait"],["Crown","Pooling","Wick"]]},
    related: ["vo-thong-hay-reu-cho-lan","tach-keiki-lan-ho-diep","re-gio-lan-ho-diep"],
    references: [sources[10], sources[9], sources[5]],
  }),
  guide({
    slug: "tinh-gia-dich-vu-thay-chau-lan",
    group: "kinh-doanh-cay-giong",
    title: ["Tính giá dịch vụ thay chậu lan tại vườn","Pricing an orchid repotting service"],
    subtitle: ["Ghi cả công tháo chậu, dọn bàn và bàn giao.","Include unpotting, cleanup and handover."],
    summary: ["Tách phí vật tư khỏi thời gian xử lý từng chậu.","Separate supply costs from time per pot."],
    answer: ["Trong ví dụ giả định, chậu tiêu chuẩn tốn 48 nghìn đồng gồm vật tư, công và chi phí chung. Nếu phải gỡ rễ lâu hơn, hãy tính lại thời gian trước khi báo giá.","In this example a standard pot costs VND 48 thousand including supplies, labor and overhead. Recalculate time before quoting if roots take longer to free."],
    alt: ["Bàn thay chậu lan có vỏ cây, kéo và sổ ghi","Orchid bench with bark, snips and a notebook"],
    tags: ["orchids","repotting costs"],
    sections: [
      ["Lập phiếu một ca","Giả định ca 4 giờ, một người nhận 6 chậu cùng loại. Đơn vị tiền là nghìn đồng. Công 60 mỗi giờ thành 240, chi phí bàn và dụng cụ phân bổ 24. Vỏ cây và nhãn mỗi chậu 4, khách mang chậu mới.","Build a shift sheet","Assume a 4-hour shift with one worker and 6 similar pots. Amounts are thousands of VND. Labor at 60 per hour totals 240, allocated bench and tool costs are 24. Bark and label cost 4 per pot. Customers supply pots."],
      ["Chia theo số hoàn tất","Với 6 chậu, phần công và chi phí chung là 44 mỗi chậu. Cộng vật tư thành 48. Nếu chỉ làm xong 4 chậu và vẫn tính đủ ca, chi phí tăng lên 70 mỗi chậu dù lượng vỏ cây không đổi.","Divide by completed jobs","With 6 pots, labor and overhead total 44 per pot. Supplies bring it to 48. If only 4 are finished and the full shift is charged, cost rises to 70 per pot despite unchanged bark use."],
      ["Báo riêng phần phát sinh","Giả sử thu 60 mỗi chậu, bảng cho thấy khoản còn lại trước thuế, vận chuyển và chi phí bán. Nếu khách muốn chia bụi hoặc mua chậu mới, xác nhận phần việc và giá bổ sung trước khi cắt. Đây là bài tính thử.","Quote extras separately","Assume a fee of 60 per pot. The table shows the balance before taxes, transport and selling expenses. For divisions or new pots agree on added work and pricing before cutting. All figures are illustrative."],
    ],
    steps: [
      ["Đếm","Ghi số chậu hoàn tất.","Count","Record completed pots."],
      ["Tính","Chia chi phí ca rồi cộng vật tư.","Calculate","Allocate shift costs and add materials."],
      ["Báo","Ghi rõ ai cung cấp chậu.","Quote","Specify who supplies pots."],
    ],
    faqs: [
      ["Vì sao công vẫn đủ ca?","Ví dụ giả định nhân công được trả theo ca.","Why charge full labor?","The example assumes a paid shift."],
      ["Đây là giá thị trường?","Không, hãy thay bằng chi phí tại vườn.","Market rates?","No, substitute local costs."],
    ],
    metrics: [
      ["Giờ mỗi ca","Hours per shift","4","Giả định","Assumed"],
      ["Vật tư","Supplies","4","Nghìn đồng mỗi chậu","Thousand VND per pot"],
    ],
    comparisonTable: {"headersVi":["Chậu mỗi ca","Chi phí mỗi chậu","Dư mỗi chậu"],"headersEn":["Pots per shift","Unit cost","Unit balance"],"rowsVi":[["4","70","−10"],["6","48","12"],["8","37","23"]],"rowsEn":[["4","70","−10"],["6","48","12"],["8","37","23"]]},
    related: ["vo-thong-hay-reu-cho-lan","thay-chau-lan-cattleya","lap-lich-thay-chau-lan-cho-khach"],
    references: [sources[6], sources[7], sources[3]],
  }),
  guide({
    slug: "lap-lich-thay-chau-lan-cho-khach",
    group: "kinh-doanh-cay-giong",
    title: ["Một ca nhận thay được bao nhiêu chậu lan?","How many orchid repottings fit into one shift?"],
    subtitle: ["Xếp lịch theo phút làm và chỗ chờ trả cây.","Schedule by work minutes and pickup space."],
    summary: ["Tính lại lịch khi có bụi lớn hoặc khách nhận trễ.","Recalculate for large clumps or late pickups."],
    answer: ["Giả sử ca 4 giờ dành 30 phút cho việc chung, còn 210 phút. Nếu mỗi chậu cần 35 phút thì nhận được 6 chậu, với điều kiện đủ chỗ giữ cây.","Assume a 4-hour shift with 30 minutes for shared tasks, leaving 210 minutes. At 35 minutes each, 6 pots fit if holding space permits."],
    alt: ["Hai dãy lan trong nhà lưới và bàn làm việc ở giữa","Two orchid benches and a central work area in a shade house"],
    tags: ["orchids","appointments"],
    sections: [
      ["Phân việc từ lúc hẹn","Xin ảnh mặt chậu, hướng mầm và đáy chậu. Hỏi khách muốn thay vật liệu, tăng cỡ hay tách bụi. Với Cattleya đang nở chưa có rễ hoặc mầm mới và giá thể còn tốt, cân nhắc hẹn sau hoa.","Screen requests","Ask for photos of the surface, new growth and base. Clarify whether the job involves fresh medium, a larger pot or division. For flowering Cattleya with sound mix and no new roots or shoots, consider booking after bloom."],
      ["Thử lịch hỗn hợp","Trong ví dụ, 35 phút mỗi chậu đã gồm dọn giữa các cây. Một bụi lớn mất 70 phút sẽ chiếm chỗ của 2 chậu thường. Nhận 1 bụi lớn và 4 chậu thường là vừa đủ 210 phút, chưa có thời gian dự phòng.","Test a mixed schedule","The example allows 35 minutes including cleanup between plants. A large clump taking 70 minutes replaces 2 standard jobs. Booking 1 large clump and 4 standard pots uses all 210 minutes with no buffer."],
      ["Tính chỗ chờ","Nếu kệ chỉ còn 4 vị trí và khách cùng đến cuối ca, giảm số nhận hoặc bố trí trả sớm. Đếm theo số chậu sau tách vì một bụi có thể trả thành nhiều chậu. Các mốc thời gian chỉ là giả định.","Check holding space","With only 4 spaces and all pickups at closing, reduce bookings or arrange earlier collection. Count pots after division because a single clump may leave in several containers. All timings are assumptions."],
    ],
    steps: [
      ["Ghi yêu cầu","Xác nhận thao tác được phép.","Scope","Confirm approved work."],
      ["Đo thời gian","Tính cả vệ sinh.","Time","Include cleanup."],
      ["Hẹn trả","Giữ kệ theo giờ lấy.","Schedule","Reserve space until pickup."],
    ],
    faqs: [
      ["Việc chung là gì?","Ví dụ mở bàn và bàn giao cuối ca.","Shared tasks?","Examples include setup and final handover."],
      ["Lịch đủ phút có nên nhận thêm?","Chỉ nhận khi có thời gian và chỗ trống thực.","Add a job to a full shift?","Only when time and space actually open up."],
    ],
    metrics: [
      ["Phút xử lý","Working minutes","210","Sau việc chung","After shared tasks"],
      ["Phút mỗi bụi lớn","Minutes per large clump","70","Ví dụ","Example"],
    ],
    comparisonTable: {"headersVi":["Chậu thường","Bụi lớn","Phút còn"],"headersEn":["Standard","Large","Minutes left"],"rowsVi":[["6","0","0"],["4","1","0"],["3","1","35"]],"rowsEn":[["6","0","0"],["4","1","0"],["3","1","35"]]},
    related: ["tach-bui-lan-da-than","thay-chau-lan-cattleya","tinh-gia-dich-vu-thay-chau-lan"],
    references: [sources[3], sources[7], sources[2]],
  }),
];
