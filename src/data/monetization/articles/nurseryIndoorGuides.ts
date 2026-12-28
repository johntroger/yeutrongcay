import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "Managing insects on indoor plants",
    "source": "University of Minnesota Extension",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/yard-and-garden-insects/insects-on-indoor-plants"
  },
  {
    "title": "Pot-Bound Indoor Plants",
    "source": "University of Maryland Extension",
    "url": "https://www.extension.umd.edu/resource/pot-bound-indoor-plants"
  },
  {
    "title": "How to Propagate Houseplants by Stem Section (Cane) Cuttings",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-houseplants-stem-section-cane-cuttings"
  },
  {
    "title": "A Houseplant Anyone Can Grow...Mother-In-Laws Tongue",
    "source": "University of Illinois Extension",
    "url": "https://extension.illinois.edu/blogs/ilriverhort/2015-01-25-houseplant-anyone-can-growmother-laws-tongue",
    "publishedDate": "2015-01-25"
  },
  {
    "title": "How to Propagate Houseplants by Leaf Section Cuttings",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-houseplants-leaf-section-cuttings"
  },
  {
    "title": "How to Propagate Houseplants by Leaf Petiole Cuttings",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-houseplants-leaf-petiole-cuttings"
  },
  {
    "title": "How can I propagate an African violet?",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/faq/how-can-i-propagate-african-violet"
  },
  {
    "title": "Mineral and Fertilizer Salt Deposits on Indoor Plants",
    "source": "University of Maryland Extension",
    "url": "https://extension.umd.edu/resource/mineral-and-fertilizer-salt-deposits-indoor-plants"
  },
  {
    "title": "Watering Indoor Plants",
    "source": "University of Maryland Extension",
    "url": "https://extension.umd.edu/resource/watering-indoor-plants"
  },
  {
    "title": "Enterprise Budgeting",
    "source": "University of Maryland Extension",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting"
  },
  {
    "title": "Spider plant, Chlorophytum comosum",
    "source": "University of Wisconsin Extension",
    "url": "https://hort.extension.wisc.edu/articles/spider-plant-chlorophytum-comosum/"
  },
  {
    "title": "Fungus Gnats as Houseplant and Indoor Pests (reviewed August 2025)",
    "source": "Colorado State University Extension",
    "url": "https://extension.colostate.edu/resource/fungus-gnats-as-houseplant-and-indoor-pests/"
  },
  {
    "title": "How to Care for Houseplants",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-care-houseplants"
  },
  {
    "title": "How to take cuttings from houseplants",
    "source": "Royal Horticultural Society",
    "url": "https://www.rhs.org.uk/plants/types/houseplants/how-to-take-cuttings-from-houseplants"
  },
  {
    "title": "The New Economics of Greenhouse Production",
    "source": "Texas A&M University, Ellison Chair",
    "url": "https://ellisonchair.tamu.edu/files/2013/09/Combined-costing-series.pdf"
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
    lastUpdated: '2026-12-27', isPillar: false, readTimeMinutes: 3,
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

export const NURSERY_INDOOR_GUIDES: ArticleFullContent[] = [
  guide({
    slug: "cach-ly-cay-canh-moi-mua",
    group: "bat-dau-vuon-uom",
    title: ["Cây cảnh mới mua nên để riêng bao lâu trước khi lấy giống?","How long should a new houseplant stay apart before propagation?"],
    subtitle: ["Dành một chỗ quan sát trước khi đưa cây lên kệ giống.","Reserve an observation spot before adding a plant to the nursery."],
    summary: ["Kiểm tra mặt dưới lá, nách lá và mặt chậu để tránh chuyển sinh vật gây hại sang cả lô.","Inspect leaf undersides, leaf joints and the pot surface before spreading pests to a batch."],
    answer: ["Đại học Minnesota khuyến nghị để riêng cây mới trong 1–2 tuần. Dùng thời gian đó để kiểm tra nhiều lần. Nếu còn dấu hiệu bất thường, tiếp tục tách riêng và hoãn lấy hom.","University of Minnesota Extension recommends isolating new plants for 1–2 weeks. Inspect repeatedly during that time. Keep suspect plants separate and postpone taking cuttings."],
    alt: ["Cây mới đặt riêng cạnh kính lúp trên bệ cửa sổ","A single plant beside a magnifier on a windowsill"],
    tags: ["houseplants","plant isolation"],
    sections: [
      ["Chuẩn bị chỗ nhận cây","Một chậu có thể trông sạch khi còn bọc trong túi. Mở bao tại chỗ dễ vệ sinh, cách xa khu cây mẹ. Chọn nơi có ánh sáng phù hợp và đĩa hứng riêng. Ghi ngày nhận và nguồn cây để sau này truy lại những chậu đã đến cùng chuyến.","Prepare a receiving area","A plant can look clean through its sleeve. Unpack on an easy-to-clean surface away from stock plants. Match the light to the plant and give it a separate saucer. Record arrival and source to identify other pots from that shipment later."],
      ["Xem lại cùng một vị trí","Lật lá già, soi nách lá và xem đọt non. Chụp cận cảnh vết nghi ngờ cạnh một gân lá dễ nhận. Lần sau so xem vết có lan hoặc xuất hiện thêm đốm hay tơ. Vết xước do vận chuyển và tổn thương đang lan cần quyết định khác nhau.","Revisit the same spot","Turn older leaves, examine joints and inspect new tips. Photograph suspect marks beside a recognizable vein. Compare later for spreading damage, fresh spots or webbing. A shipping scratch and expanding injury call for different decisions."],
      ["Khi nào nhập kệ?","Nếu có ruồi nhỏ bay lên khi tưới, đặt thẻ dính để theo dõi và xem lại giá thể. Một thẻ trống không loại trừ loài sống dưới lá. Chỉ nhập kệ khi kiểm lại thấy ổn. Khoảng quan sát tại nhà không chứng nhận cây sạch dịch hại.","When to admit the plant","If tiny flies rise during watering, monitor with a sticky card and inspect the mix. An empty card cannot exclude pests under leaves. Admit the plant only after a clear recheck. Home observation cannot certify pest freedom."],
    ],
    steps: [
      ["Ghi nhận","Ghi ngày mua và chụp toàn cây.","Record","Note purchase date and photograph the plant."],
      ["Soi kỹ","So lá, nách lá và mặt chậu dưới ánh sáng tốt.","Inspect","Examine leaves, joints and pot surface in good light."],
      ["Quyết định","Nhập kệ hoặc ghi lý do cần giữ riêng.","Decide","Admit or record the reason for continued isolation."],
    ],
    faqs: [
      ["Có cắt hom ngay nếu cây đẹp?","Nên chờ kiểm lại vì hom cũng có thể mang sinh vật gây hại.","Take attractive cuttings immediately?","Wait for reinspection as cuttings can carry pests too."],
      ["Hết hạn nhưng vẫn còn tơ?","Tiếp tục cách ly và xác định nguyên nhân.","Webbing still visible?","Maintain separation and identify the cause."],
    ],
    metrics: [
      ["Tuần quan sát","Observation weeks","1–2","Mốc tham khảo","Reference window"],
      ["Vùng kiểm","Inspection zones","3","Lá, nách và mặt chậu","Leaves, joints and mix"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Xem thêm","Việc làm"],"headersEn":["Sign","Inspect","Action"],"rowsVi":[["Đốm mới","Mặt dưới","Chụp so sánh"],["Ruồi nhỏ","Giá thể","Đặt thẻ"],["Vết cũ","Đọt mới","Kiểm lại"]],"rowsEn":[["New spots","Underside","Compare photos"],["Small flies","Mix","Monitor"],["Old scratch","New growth","Recheck"]]},
    related: ["ruoi-nam-chau-uom","can-trang-mieng-chau","chon-cham-cay-me-lay-hom"],
    references: [sources[0], sources[11]],
  }),
  guide({
    slug: "chon-chau-cay-con-trong-nha",
    group: "bat-dau-vuon-uom",
    title: ["Chọn chậu cho cây con trong nhà theo bầu rễ và đường thoát nước","Choose a houseplant pot by root ball and drainage"],
    subtitle: ["Đặt bầu cạnh chậu trước khi đổ giá thể.","Compare the root ball and pot before adding mix."],
    summary: ["Đọc dấu hiệu chật rễ, chọn cỡ kế tiếp và dùng chậu trang trí không lỗ đúng cách.","Recognize crowded roots, select the next size and use a decorative outer pot."],
    answer: ["Chọn chậu có lỗ thoát vừa chứa bầu và một lớp giá thể mới quanh rễ. Khi thật sự chật, thử tăng một cỡ trước. Chậu trang trí kín nên dùng làm vỏ ngoài để lấy chậu trong ra tưới.","Use a draining pot with room for the root ball and fresh mix around it. If roots are crowded, try one size up first. Use a solid decorative pot as a removable outer sleeve."],
    alt: ["Các chậu đất nung khác cỡ và lỗ thoát ở đáy","Terracotta pots in different sizes with a visible drainage hole"],
    tags: ["houseplants","pot size"],
    sections: [
      ["Nước ra ngay chưa chắc đã tưới đủ","Ở chậu có rễ quấn kín, nước có thể chảy dọc thành trong khi lõi bầu vẫn khô. Sau tưới, xem độ ẩm gần bầu và nhấc thử chậu. Khi bầu quá chặt và nước khó thấm, kiểm tra rễ trước khi tăng số lần tưới.","Fast drainage can hide a dry core","Water may run down the walls of a root-bound pot while the center stays dry. Check moisture near the root mass and lift the pot after watering. If the ball is tight and resists wetting, inspect roots before watering more often."],
      ["So hai chậu trên bàn","Đặt bầu còn nguyên vào chậu dự kiến. Nếu phải ép cong rễ để lọt, thử cỡ tiếp theo. Nếu bầu nhỏ lọt thỏm giữa nhiều giá thể ướt, quay về cỡ gần hơn. Với cây cao, ưu tiên đáy rộng để tăng độ vững thay vì chỉ tăng chiều sâu.","Compare two pots","Lower the intact ball into a candidate pot. If roots must bend to fit, try the next size. If a tiny plug disappears in a large volume of wet mix, choose a closer fit. For tall plants favor a broad base for stability over extra depth alone."],
      ["Giấu chậu nhựa mà không giữ nước","Chậu gốm kín có thể làm vỏ ngoài. Nhấc chậu trồng ra tưới, để ráo rồi đặt lại. Kiểm tra nước đọng dưới đáy sau đó. Sỏi dưới đáy không tạo được lối thoát cho một chậu kín.","Hide the liner without trapping water","Use a sealed ceramic container as a sleeve. Lift the growing pot out, water, drain and return it. Check for pooled water later. Gravel cannot create an outlet in a sealed pot."],
    ],
    steps: [
      ["Xem rễ","Phân biệt vài rễ ló đáy với rễ quấn kín bầu.","Check roots","Distinguish stray root tips from dense circling roots."],
      ["Thử cỡ","Giữ cổ cây ở độ cao cũ và chừa mép tưới.","Test fit","Maintain planting depth and leave watering room."],
      ["Thử thoát","Đảm bảo chậu trong không ngâm nước.","Test drainage","Keep the liner out of standing water."],
    ],
    faqs: [
      ["Chậu đẹp không lỗ dùng được chứ?","Dùng bên ngoài chậu có lỗ.","Can I use a solid pot?","Place it outside a draining liner."],
      ["Rễ ló đáy là phải thay ngay?","Xem cả khối rễ và khả năng hút nước.","Repot at the first root tip?","Check the root mass and wetting pattern."],
    ],
    metrics: [
      ["Cỡ tăng thử","Trial increment","1","Cỡ chậu","Pot size"],
      ["Nước giữ trong vỏ","Standing water","0","Sau khi để ráo","After draining"],
    ],
    comparisonTable: {"headersVi":["Hiện tượng","Kiểm tra","Lựa chọn"],"headersEn":["Observation","Check","Choice"],"rowsVi":[["Lõi khô","Rễ quấn","Tăng cỡ nếu chật"],["Chậu nghiêng","Đáy","Đế rộng"],["Đáy đọng","Vỏ ngoài","Đổ nước"]],"rowsEn":[["Dry core","Circling roots","Upsize if crowded"],["Tipping","Base","Wider footprint"],["Pooling","Sleeve","Empty"]]},
    related: ["can-trang-mieng-chau","chi-phi-cho-ke-uom","sang-chau-duong-cay-sau-ra-re"],
    references: [sources[12], sources[1], sources[8]],
  }),
  guide({
    slug: "giam-than-khuc-thiet-moc-lan",
    group: "ky-thuat-nhan-giong",
    title: ["Giâm thân khúc thiết mộc lan bằng cách đặt nằm ngang","Root corn plant cane sections horizontally"],
    subtitle: ["Tận dụng đoạn thân trụi lá còn mắt khỏe.","Use bare cane that still carries healthy buds."],
    summary: ["Nhận diện đốt, chia thân và đặt khúc giâm sao cho dễ quan sát chồi mới.","Identify nodes, divide the cane and position sections for easy shoot checks."],
    answer: ["Với thiết mộc lan Dracaena fragrans, chọn khúc thân chắc dài khoảng 5–8 cm có ít nhất 2 đốt. Đặt nằm ngang trên giá thể ẩm thoáng và phủ đến gần mặt trên của thân.","For Dracaena fragrans choose firm cane about 5–8 cm long with at least 2 nodes. Lay horizontally on moist airy medium and cover nearly to the upper surface."],
    alt: ["Khúc thân đặt ngang trên giá thể với mầm xanh nhỏ","Cane sections lying across rooting medium with a small green bud"],
    tags: ["houseplants","cane cutting"],
    sections: [
      ["Tìm đốt trước khi chia","Trên thân già, lần theo những vòng sẹo lá và tìm mắt gần đó. Đánh dấu trên cả đoạn trước khi cắt. Nếu hai đốt cách xa, ưu tiên giữ đủ đốt hơn là cắt cho tất cả hom dài bằng nhau. Để riêng đoạn mềm hoặc thâm ướt.","Find nodes first","Follow old leaf scars and look for nearby buds. Mark the whole cane before cutting. Where nodes are far apart, preserve enough nodes instead of making identical lengths. Set aside soft or water-soaked sections."],
      ["Đặt thân như thế nào?","Dùng khay sạch thoát nước, trải perlite hoặc vermiculite đã làm ẩm. Đặt từng khúc nằm ngang, để mắt dễ quan sát hướng lên nếu có thể. Bổ sung vật liệu hai bên để thân khỏi lăn. Phần lưng thân có thể vừa nhô hoặc nằm ngay dưới mặt giá thể.","Position the cane","Use a clean draining tray with moist perlite or vermiculite. Lay each piece flat with a visible bud facing up where practical. Add medium along the sides to prevent rolling. The upper surface can sit just above or just below the mix."],
      ["Khi mắt nhú còn phải chờ gì?","Iowa State nêu khoảng 8–10 tuần cho rễ và chồi trong điều kiện phù hợp. Giữ ấm, sáng tán xạ và ẩm không khí cao nhưng để nước thừa thoát đi. Nếu thấy chồi trước, tránh bẩy thân lên tìm rễ. Chỉ chuyển khi có cả rễ và chồi đủ phát triển để giữ cây.","What comes after bud break?","Iowa State gives roughly 8–10 weeks for roots and shoots under suitable conditions. Provide warmth, indirect light and humid air while draining excess water. If shoots appear first, avoid prying up the cane. Move only once roots and shoots are well developed."],
    ],
    steps: [
      ["Chia đoạn","Dùng dụng cụ sạch, bỏ lá còn sót và ghi mã cây mẹ.","Divide","Use clean tools, remove remaining leaves and record parent ID."],
      ["Đặt ngang","Phủ nhẹ hai bên và tưới cho ổn định.","Lay flat","Cover the sides lightly and water to settle."],
      ["Kiểm tra","Ghi chồi mới và tách riêng đoạn mềm nhũn.","Inspect","Log shoots and isolate soft sections."],
    ],
    faqs: [
      ["Thân không lá có giâm được?","Được nếu thân còn khỏe và có mắt.","Can bare cane grow?","Yes, if healthy and carrying viable buds."],
      ["Có cần vùi sâu?","Đặt sát mặt để dễ kiểm tra và tránh lấp dày.","Bury deeply?","Keep near the surface for observation."],
    ],
    metrics: [
      ["Chiều dài mẫu","Example length","5–8 cm","Điều chỉnh theo đốt","Adjust to nodes"],
      ["Đốt mỗi khúc","Nodes per piece","≥2","Theo Iowa State","Iowa State guidance"],
    ],
    comparisonTable: {"headersVi":["Trạng thái","Xem gì","Quyết định"],"headersEn":["State","Check","Decision"],"rowsVi":[["Thân lăn","Điểm tựa","Chèn giá thể"],["Mắt nhú","Rễ","Chờ phát triển"],["Thân mềm","Ẩm đọng","Tách riêng"]],"rowsEn":[["Rolling","Support","Bank mix"],["Bud break","Roots","Allow growth"],["Soft cane","Pooling","Isolate"]]},
    related: ["chon-chau-cay-con-trong-nha","ruoi-nam-chau-uom","vom-giu-am-hom-giam-thong-khi"],
    references: [sources[2], sources[12]],
  }),
  guide({
    slug: "ghim-cay-con-lan-chi",
    group: "ky-thuat-nhan-giong",
    title: ["Ghim cây con lan chi vào chậu khi vẫn còn nối với cây mẹ","Root spider plant babies while still attached"],
    subtitle: ["Đặt hai chậu đủ gần để ngó không bị kéo căng.","Keep both pots close enough for slack in the runner."],
    summary: ["Dẫn cây con xuống giá thể, giữ tiếp xúc và chọn lúc cắt ngó nối.","Guide the plantlet onto mix, hold contact and decide when to sever the runner."],
    answer: ["Đặt hoa thị con của lan chi lên mặt chậu nhỏ cạnh cây mẹ. Ghim nhẹ phần ngó sát gốc con, giữ tâm lá trên mặt và chờ rễ bám vào giá thể trước khi cắt ngó.","Rest a spider plant rosette on a small pot beside its parent. Pin the runner near the base, keep the crown exposed and wait for rooting before severing."],
    alt: ["Cây mẹ lan chi nối với cây con trong chậu nhỏ bên cạnh","Spider plant linked by a runner to a plantlet in a neighboring pot"],
    tags: ["houseplants","spider plant"],
    sections: [
      ["Cây con ở đầu ngó khác cây mọc sát gốc","Lan chi Chlorophytum comosum có thể tạo hoa thị nhỏ sau khi ra hoa trên ngó dài. Nếu thấy chùm lá nhỏ treo ngoài mép chậu, lần theo sợi nối để tìm cây mẹ. Cây mọc chung trong bầu lại phù hợp hơn với cách tách bụi khi có rễ riêng.","A runner baby differs from a basal clump","Chlorophytum comosum can form small rosettes after flowering on long runners. Trace a hanging cluster back to its parent. Plants sharing the original root ball are better candidates for division once independently rooted."],
      ["Ghim sao cho không phạm tâm lá?","Đặt chậu con ngang tầm với đáy hoa thị. Uốn kẹp giấy thành vòng cung và ghim qua ngó sát bên cây con, để gốc chạm giá thể mà không đâm xuyên lá. Nếu nhấc tay ra thấy gốc bật lên, kê lại chậu thay vì siết kẹp mạnh hơn.","Pin without damaging the crown","Raise the receiving pot to the rosette base. Bend a paper clip into an arch and pin the adjacent runner so the base touches the mix without piercing leaves. If the base springs up, reposition the pot rather than tightening the clip."],
      ["Cắt khi nào?","Quan sát rễ đi vào giá thể và thử tháo kẹp khi cây đã tự đứng. Khi đã xác nhận cây bén rễ, đỡ ngó và cắt đoạn nối bằng kéo sạch. Nếu ngó vô tình đứt trước đó, RHS cũng mô tả cách cho cây con rời ra rễ trong nước hoặc trồng trực tiếp vào chậu.","When to sever","Watch for roots entering the mix and remove the clip once the plant supports itself. After confirming rooting, steady the runner and cut with clean scissors. If it snaps earlier, RHS also describes rooting detached plantlets in water or directly in potting mix."],
    ],
    steps: [
      ["Kê chậu","Chọn vị trí để ngó còn độ chùng.","Position","Leave slack in the runner."],
      ["Ghim nhẹ","Giữ đáy hoa thị tiếp xúc, không vùi tâm.","Pin lightly","Keep the base touching and crown exposed."],
      ["Tách","Kiểm tra rễ rồi cắt, ghi ngày tách.","Separate","Confirm roots, cut and date the pot."],
    ],
    faqs: [
      ["Có cần kéo thử cây?","Không kéo vì rễ mới dễ tổn thương.","Tug to check?","Avoid pulling on fragile new roots."],
      ["Hai chậu tưới giống nhau?","Kiểm tra riêng vì chậu nhỏ có thể khô trước.","Water both equally?","Check individually as small pots can dry first."],
    ],
    metrics: [
      ["Chậu trong ví dụ","Pots in example","2","Mẹ và con","Parent and baby"],
      ["Vị trí ghim","Pin site","1","Trên ngó cạnh gốc","Runner beside base"],
    ],
    comparisonTable: {"headersVi":["Vấn đề","Nguyên nhân có thể","Điều chỉnh"],"headersEn":["Problem","Possible cause","Adjustment"],"rowsVi":[["Gốc bật","Ngó căng","Kê gần"],["Tâm bị lấp","Đặt sâu","Nâng lên"],["Đứt ngó","Va chạm","Ươm riêng"]],"rowsEn":[["Base lifts","Tension","Bring closer"],["Buried crown","Too deep","Raise"],["Broken runner","Impact","Root separately"]]},
    related: ["chon-chau-cay-con-trong-nha","ban-cap-chau-cay-mini","tach-bui-tach-cay-con"],
    references: [sources[10], sources[13]],
  }),
  guide({
    slug: "nhan-giong-luoi-ho-vien-vang",
    group: "nhan-giong-tung-cay",
    title: ["Muốn lưỡi hổ con giữ viền vàng nên tách bụi hay giâm lá?","Divide or take leaf cuttings to keep yellow edges on snake plants?"],
    subtitle: ["Chọn phương pháp trước khi cắt chiếc lá đẹp nhất.","Choose the method before cutting your best leaf."],
    summary: ["Hiểu vì sao cây con từ lá Laurentii có thể xanh toàn bộ và cách quản lý hai lô riêng.","Learn why Laurentii leaf cuttings can produce green shoots and how to separate the lots."],
    answer: ["Với lưỡi hổ Laurentii, ưu tiên tách nhánh đã có rễ để duy trì viền vàng. Giâm đoạn lá có thể tạo cây mới xanh toàn bộ dù lá mẹ mang viền rõ.","For Laurentii snake plants, favor division of rooted offsets to retain yellow margins. Leaf sections may yield entirely green plants even from a strongly edged leaf."],
    alt: ["Lưỡi hổ viền vàng và cây con trong chậu riêng","Yellow-edged snake plant and a young plant in a separate pot"],
    tags: ["houseplants","snake plant"],
    sections: [
      ["Một lá có thể mang nhiều dòng tế bào","Viền vàng của Laurentii liên quan đến cấu trúc khảm, trong đó các mô khác nhau cùng tạo nên hoa văn. Chồi tái sinh từ lát lá có thể không giữ cách sắp xếp đó. Vì vậy lá mẹ càng vàng cũng không bảo đảm cây giâm có viền đậm.","One leaf can carry different cell lines","Laurentii margins reflect a chimera in which distinct tissues form the pattern together. A shoot regenerated from a leaf segment may lack that arrangement. Choosing a more yellow leaf cannot guarantee stronger margins in new plants."],
      ["Tách nhánh khi nhìn thấy điểm nối","Nhấc bầu ra và gỡ nhẹ giá thể quanh chân nhánh. Tìm đoạn thân rễ nối với bụi mẹ và kiểm tra nhánh có rễ riêng. Tách ở điểm nối bằng dụng cụ sạch, giữ phần gốc và rễ của nhánh. Nếu không thấy phần rễ riêng, để nhánh lớn thêm trước khi chia.","Divide at a visible junction","Slide out the root ball and gently clear mix around the offset. Find the connecting rhizome and check for independent roots. Separate at the link with a clean tool, retaining the base and roots. If independent roots are absent, allow more growth before dividing."],
      ["Nếu muốn thử cả hai cách","Gắn nhãn riêng cho cây tách và cây giâm. Với lát lá, đánh dấu đầu gốc trước khi chia rồi cắm đúng chiều vào giá thể ẩm thoáng. Khi cây ra lá mới, chụp cả mép lá và ghi màu thật. Một cây xanh khỏe vẫn có giá trị nhưng không nên giao theo đơn yêu cầu viền vàng.","If trying both methods","Label divisions and leaf cuttings separately. Mark the basal end before sectioning and insert it down into airy moist mix. When leaves emerge, photograph margins and log actual color. A healthy green plant still has value but cannot fill a yellow-margin order."],
    ],
    steps: [
      ["Chọn nhánh","Xem màu lá và bộ rễ riêng.","Select","Check leaf pattern and independent roots."],
      ["Tách","Giữ gốc nhánh nguyên và trồng vào chậu thoát nước.","Divide","Keep the base intact and use a draining pot."],
      ["Đối chiếu","Kiểm tra lá mới trước khi ghi nhãn bán.","Verify","Inspect new leaves before labeling for sale."],
    ],
    faqs: [
      ["Cắt cả phần viền có giữ màu?","Lát lá có viền vẫn có thể cho chồi xanh.","Does including the margin preserve it?","An edged cutting can still produce green shoots."],
      ["Mọi giống sọc đều như vậy?","Bài này xét Laurentii, cần tra riêng cơ chế tạo màu của giống khác.","Does this apply to every stripe?","This concerns Laurentii. Other cultivars may differ."],
    ],
    metrics: [
      ["Lô đối chiếu","Comparison lots","2","Tách và giâm","Division and cuttings"],
      ["Dấu định hướng","Orientation mark","1","Đầu gốc lá","Basal leaf end"],
    ],
    comparisonTable: {"headersVi":["Mục tiêu","Cách chọn","Kiểm tra"],"headersEn":["Goal","Method","Check"],"rowsVi":[["Giữ viền","Tách nhánh","Lá mới"],["Thử giâm","Lát lá","Đúng chiều"],["Giao cây","Theo màu thật","Nhãn"]],"rowsEn":[["Keep margins","Division","New leaves"],["Try cuttings","Leaf section","Orientation"],["Dispatch","Actual color","Tag"]]},
    related: ["chon-chau-cay-con-trong-nha","giam-la-hoa-tim-chau-phi","tach-bui-tach-cay-con"],
    references: [sources[4], sources[3]],
  }),
  guide({
    slug: "giam-la-hoa-tim-chau-phi",
    group: "nhan-giong-tung-cay",
    title: ["Giâm lá hoa tím châu Phi từ lúc cắt cuống đến khi tách cây con","Propagate African violets from a leaf and separate the plantlets"],
    subtitle: ["Rễ có thể đã hình thành trước khi thấy cụm lá con.","Roots can form before a cluster of leaves appears."],
    summary: ["Chọn lá chắc, đặt cuống nghiêng và theo dõi hai mốc ra rễ và ra cây.","Choose a firm leaf, angle the petiole and track rooting separately from plantlet formation."],
    answer: ["Giữ khoảng 2,5–4 cm cuống trên lá khỏe rồi cắm nghiêng khoảng 45° vào giá thể ẩm. Giữ sáng tán xạ, hạn chế mất nước và đợi từng cây con có đủ rễ trước khi chia.","Leave about 2.5–4 cm of petiole on a healthy leaf and insert at about 45° into moist mix. Provide indirect light, limit water loss and wait for adequate roots before dividing."],
    alt: ["Lá hoa tím châu Phi và cụm lá non bên gốc cuống","African violet leaf with a young rosette at the petiole base"],
    tags: ["houseplants","African violet"],
    sections: [
      ["Chọn lá có cuống nguyên","Lá phải còn chắc, không dập cuống. Chuẩn bị chậu sạch có lỗ thoát trước khi cắt. Iowa State gợi ý trộn vermiculite và cát thô theo thể tích bằng nhau. Làm ẩm trước để cuống không phải chịu lực khi cắm vào vật liệu khô cứng.","Select an intact petiole","Choose a firm leaf without a bruised stalk. Prepare a clean draining pot before cutting. Iowa State suggests equal volumes of vermiculite and coarse sand. Premoisten to avoid forcing the petiole into hard dry material."],
      ["Đặt nghiêng để chừa chỗ cho cây con","Tạo lỗ nhỏ rồi đặt cuống nghiêng, giữ phiến lá trên mặt. Ép nhẹ quanh cuống, tưới và để ráo. Có thể dùng túi trong giữ ẩm nhưng tránh để màng đè lên lá. Chọn nơi sáng không có nắng chiếu trực tiếp vào túi.","Leave room for new plants","Make a small hole and insert the stalk at an angle with the blade above the surface. Firm gently, water and drain. A clear bag can conserve humidity if kept off the leaf. Use bright light away from direct sun on the bag."],
      ["Hai mốc dễ nhầm","Trong hướng dẫn Iowa State, rễ thường hình thành sau 3–4 tuần và lá con xuất hiện khoảng 6–8 tuần từ lúc giâm. Đây là hai mốc tham khảo cùng tính từ ngày đầu. Khi có nhiều hoa thị, xác định tâm riêng và giữ rễ cho từng cây trước khi đưa vào chậu nhỏ.","Two different milestones","Iowa State describes roots in about 3–4 weeks and visible plantlets around 6–8 weeks from insertion. Both estimates start on the same day. When multiple rosettes form, locate separate crowns and retain roots for each before potting individually."],
    ],
    steps: [
      ["Cắt cuống","Dùng dụng cụ sạch và giữ phiến lá nguyên.","Trim","Use clean tools and retain the blade."],
      ["Giâm","Cắm nghiêng, tưới nhẹ và che ẩm.","Insert","Angle the stalk, water gently and cover."],
      ["Tách","Chia cụm có rễ và ghi ngày vào chậu.","Separate","Divide rooted crowns and record potting date."],
    ],
    faqs: [
      ["Chưa có lá con sau tháng đầu?","Nếu cuống còn chắc, tiếp tục quan sát mà không nhổ lên.","No babies after a month?","If firm, keep observing without uprooting."],
      ["Một lá cho nhiều cây được không?","Có thể có nhiều hoa thị ở gốc cuống.","Can a leaf produce several plants?","Several rosettes may develop at the base."],
    ],
    metrics: [
      ["Góc cắm","Insertion angle","≈45°","So với mặt giá thể","Relative to surface"],
      ["Tỷ lệ mẫu","Example ratio","1:1","Vermiculite và cát thô","Vermiculite and coarse sand"],
    ],
    comparisonTable: {"headersVi":["Mốc","Quan sát","Hành động"],"headersEn":["Stage","Observation","Action"],"rowsVi":[["Ngày giâm","Lá chắc","Giữ ẩm"],["3–4 tuần","Có thể có rễ","Không kéo"],["6–8 tuần","Tìm lá con","Xem rễ trước khi chia"]],"rowsEn":[["Insertion","Firm leaf","Conserve moisture"],["3–4 weeks","Possible roots","Avoid pulling"],["6–8 weeks","Look for leaves","Check roots before dividing"]]},
    related: ["giam-than-khuc-thiet-moc-lan","nhan-giong-luoi-ho-vien-vang","giam-la-cuong-la-hom-co-mat"],
    references: [sources[5], sources[6]],
  }),
  guide({
    slug: "ruoi-nam-chau-uom",
    group: "cham-soc-cay-giong",
    title: ["Ruồi nhỏ bay quanh chậu ươm có phải ruồi nấm?","Are the tiny flies around your nursery pots fungus gnats?"],
    subtitle: ["Theo dõi cả phía trên lẫn dưới mặt giá thể.","Check both above and below the surface."],
    summary: ["Kết hợp thẻ dính vàng và kiểm tra lớp mặt để tìm chậu phát sinh ruồi.","Combine yellow cards with a surface check to locate the source."],
    answer: ["Ruồi nhỏ bay sát chậu ẩm gợi ý ruồi nấm. Đặt thẻ vàng gần mặt chậu để theo dõi con trưởng thành và kiểm tra ấu trùng trong giá thể. Điều chỉnh tưới theo nhu cầu rễ từng lô.","Small flies around wet pots suggest fungus gnats. Place yellow cards near the surface to monitor adults and check the mix for larvae. Adjust watering to each batch."],
    alt: ["Thẻ dính vàng sát mặt chậu cây non","Yellow sticky card close to the potting surface"],
    tags: ["houseplants","fungus gnats"],
    sections: [
      ["Tìm chậu phát sinh","Con trưởng thành có thể bay từ chậu bên cạnh. Ghi vị trí thẻ, ngày đặt và chậu nào còn ẩm lâu. Đặt thẻ cùng độ cao dưới tán và so số mới dính trong các khoảng thời gian bằng nhau. Tránh để lá non chạm keo.","Locate the source","Adults may arrive from adjacent pots. Record card location, placement date and which pots stay wet longest. Keep cards at similar heights below foliage and compare fresh catches over equal intervals. Keep tender leaves off adhesive."],
      ["Kiểm tra dưới mặt","Colorado State mô tả cách đặt lát khoai tây sống dày khoảng 6 mm tiếp xúc với giá thể. Sau vài ngày lật lên xem mặt dưới rồi bỏ lát khoai. Ấu trùng ruồi nấm thường có thân nhạt gần trong và đầu đen. Không thấy trên một lát chưa đủ để loại trừ cả kệ.","Look below the surface","Colorado State describes placing a raw potato slice about 6 mm thick in contact with the mix. After a few days inspect the underside and discard it. Fungus gnat larvae typically have translucent pale bodies and dark heads. One negative slice cannot clear a whole bench."],
      ["Giảm ẩm thừa mà không làm héo hom","Dọn lá mục và nước đọng. Với cây đã bén rễ chịu được khô nhẹ, để lớp mặt se lại giữa hai lần tưới. Tách hom mới cần ẩm khỏi lịch tưới của chậu lớn. Thẻ bắt được ruồi trưởng thành nhưng không xử lý ấu trùng dưới mặt.","Reduce excess moisture without wilting cuttings","Remove decaying leaves and pooled water. Let the surface dry slightly between waterings for established plants that tolerate it. Manage fresh cuttings separately from large pots. Cards catch adults but leave larvae in the mix."],
    ],
    steps: [
      ["Lập sơ đồ","Gắn mã chậu cạnh từng thẻ.","Map","Record pot IDs beside each card."],
      ["Đối chiếu","Xem thẻ cùng độ ẩm và dấu hiệu dưới mặt.","Compare","Check cards alongside moisture and larval signs."],
      ["Theo dõi lại","So lượt bắt mới sau khi sửa cách tưới.","Review","Compare new catches after watering changes."],
    ],
    faqs: [
      ["Có cần để cả bầu khô?","Không ép hom yếu khô kiệt để diệt ruồi.","Dry out the entire ball?","Avoid desiccating fragile cuttings."],
      ["Ruồi ở cạnh trái cây thì sao?","Kiểm tra thêm nguồn quả chín và rác hữu cơ trước khi quy cho chậu.","Flies near fruit?","Check ripening fruit and organic waste before blaming pots."],
    ],
    metrics: [
      ["Lát khoai","Potato slice","≈6 mm","Độ dày tham khảo","Example thickness"],
      ["Giai đoạn kiểm","Stages checked","2","Trưởng thành và ấu trùng","Adults and larvae"],
    ],
    comparisonTable: {"headersVi":["Bằng chứng","Cho biết","Giới hạn"],"headersEn":["Evidence","Indicates","Limit"],"rowsVi":[["Thẻ vàng","Con bay","Chưa rõ nguồn"],["Lát khoai","Ấu trùng","Mẫu cục bộ"],["Mặt ướt","Điều kiện thuận lợi","Chưa định loài"]],"rowsEn":[["Yellow card","Flying adults","Source uncertain"],["Potato","Larvae","Local sample"],["Wet mix","Favorable conditions","Species unknown"]]},
    related: ["cach-ly-cay-canh-moi-mua","chon-chau-cay-con-trong-nha","phong-benh-chet-rap-cay-con"],
    references: [sources[11], sources[0]],
  }),
  guide({
    slug: "can-trang-mieng-chau",
    group: "cham-soc-cay-giong",
    title: ["Cặn trắng trên miệng chậu có phải do bón quá nhiều phân?","Does white crust on a pot mean too much fertilizer?"],
    subtitle: ["Đọc đường nước trước khi đổi phân.","Trace water movement before changing fertilizer."],
    summary: ["Phân biệt dấu hiệu tích khoáng với tổn thương đầu lá và chọn khi nào cần xả chậu.","Compare mineral buildup with tip damage and decide when to flush."],
    answer: ["Cặn trắng có thể đến từ khoáng trong nước hoặc muối phân bón. Xem nguồn nước, lượng phân và lối thoát trước khi kết luận. Chỉ xả khi nước có đường đi ra.","White deposits can come from water minerals or fertilizer salts. Check the water source, feed and drainage before deciding. Flush only where water can escape."],
    alt: ["Vệt cặn trắng quanh vành chậu đất nung","White crust on a clay pot rim"],
    tags: ["houseplants","mineral deposits"],
    sections: [
      ["Vệt trắng xuất hiện ở đâu?","Nước bay hơi có thể để lại khoáng ở mép chậu và mặt giá thể. So các chậu cùng nguồn nước nhưng bón phân khác nhau. Nếu cả nhóm ít bón cũng có vệt, kiểm tra nguồn nước. Một lớp xốp như tơ cần xem riêng thay vì mặc định mọi thứ trắng đều là muối.","Where is the residue?","Evaporation can leave minerals on rims and surfaces. Compare pots sharing water but receiving different feed. Deposits on lightly fed pots warrant checking water too. Investigate fluffy growth separately instead of assuming all white material is salt."],
      ["Xem đường nước ra","Nhấc chậu khỏi vỏ trang trí, kiểm tra lỗ đáy và đổ bỏ nước cũ. Với cây đã ổn định và chậu thoát tốt, Đại học Maryland khuyến nghị cho nước sạch đi từ trên qua giá thể để rửa phần muối hòa tan. Để ráo và bỏ nước chảy ra. Nếu tắc, giải quyết thoát nước trước.","Follow the outlet","Remove the decorative sleeve, inspect holes and empty old water. For established plants in draining pots, Maryland Extension recommends passing clean water through from above to leach soluble salts. Drain and discard runoff. Resolve blockages first."],
      ["Dùng lá mới để đánh giá","Đầu lá nâu trên lan chi còn có thể liên quan đến khô hạn hoặc độ ẩm không khí thấp. Đừng tăng phân chỉ vì lá cũ chưa đẹp lại. Ghi lại cách pha theo nhãn, chụp mép chậu sau vệ sinh và so với lá mới. Nếu tích tụ nặng, cân nhắc thay giá thể.","Judge new growth","Spider plant tip browning can also reflect dry mix or low humidity. Avoid increasing feed because old damage remains visible. Record label-based mixing, photograph the cleaned rim and compare new foliage. Severe buildup may warrant fresh mix."],
    ],
    steps: [
      ["So chậu","Chọn chậu cùng nước nhưng khác lịch bón.","Compare","Select pots with shared water but different feeding."],
      ["Kiểm đường thoát","Tháo vỏ ngoài và kiểm tra đáy.","Check drainage","Lift out the liner and inspect its base."],
      ["Theo dõi","Ghi cặn trở lại và tình trạng lá mới.","Track","Log returning deposits and new foliage."],
    ],
    faqs: [
      ["Lau vành là đủ chưa?","Lau chỉ làm sạch vành, không rửa muối trong bầu.","Is wiping enough?","Wiping does not leach the mix."],
      ["Tưới đáy có xả muối không?","Cần dòng nước đi từ trên ra dưới và loại bỏ nước thải.","Does bottom watering flush salts?","Leaching requires downward flow and removal of runoff."],
    ],
    metrics: [
      ["Nguồn khoáng","Mineral sources","2","Nước và phân","Water and feed"],
      ["Nước giữ lại","Retained runoff","0","Sau khi xả","After flushing"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Kiểm tra","Ưu tiên"],"headersEn":["Sign","Check","Priority"],"rowsVi":[["Vành trắng","Nước và phân","So lịch"],["Đáy đọng","Lỗ thoát","Thông thoát"],["Đầu nâu","Lá mới","Theo dõi"]],"rowsEn":[["White rim","Water and feed","Compare logs"],["Pooling","Holes","Restore drainage"],["Brown tips","New leaves","Monitor"]]},
    related: ["chon-chau-cay-con-trong-nha","ruoi-nam-chau-uom","chon-gia-the-giam-canh-thoat-nuoc"],
    references: [sources[7], sources[8], sources[10]],
  }),
  guide({
    slug: "chi-phi-cho-ke-uom",
    group: "kinh-doanh-cay-giong",
    title: ["Tính chi phí chỗ kệ ươm khi mỗi lô chiếm diện tích khác nhau","Allocate nursery shelf costs by area and time"],
    subtitle: ["Một khay nhỏ nằm lâu có thể dùng nhiều chỗ hơn bạn nghĩ.","A small tray held for weeks can consume surprising capacity."],
    summary: ["Dùng mét vuông nhân tuần để chia chi phí chung khi lô cây phải giãn chậu giữa kỳ.","Use square meter weeks to split shared costs when spacing changes mid-batch."],
    answer: ["Nhân diện tích kệ mỗi lô sử dụng với số tuần ở từng giai đoạn rồi cộng lại. Phân bổ chi phí chung theo tỷ trọng này. Tách riêng giống, chậu, công và vật tư đã tính trực tiếp.","Multiply each batch footprint by weeks at each stage and add the results. Allocate shared costs in that proportion. Keep directly charged plants, pots, labor and supplies separate."],
    alt: ["Kệ cây cảnh nhiều tầng và sổ ghi chép trên bàn","Houseplant shelves and a record book on the bench"],
    tags: ["houseplants","bench costs"],
    sections: [
      ["Đo phần không thể đặt lô khác","Khi cây còn nhỏ, một khay chỉ chiếm một góc. Lúc tán mở, khoảng trống giữa các chậu cũng dành cho lô đó. Đo cả hình chữ nhật bao quanh nhóm sau khi giãn. Nếu dùng nhiều tầng, chỉ tính tầng thực sự sử dụng được với ánh sáng phù hợp.","Measure the space unavailable to others","A tray may start in a corner. As leaves spread, gaps between pots also belong to the batch. Measure the entire rectangle after spacing. For multiple tiers include only usable shelves with suitable light."],
      ["Ví dụ hai lô trong 6 tuần","Giả định lan chi dùng 0,5 m² trong 2 tuần rồi 1 m² trong 4 tuần, tổng 5 m²·tuần. Hoa tím dùng 0,5 m² suốt 6 tuần, tổng 3 m²·tuần. Hai lô dùng 8 m²·tuần. Lô lan chi nhận 5 phần trong tổng 8 phần chi phí.","Two batches over 6 weeks","Assume spider plants use 0.5 m² for 2 weeks then 1 m² for 4 weeks, totaling 5 m²·weeks. Violets take 0.5 m² for 6 weeks, totaling 3 m²·weeks. Together they use 8 m²·weeks. Spider plants take 5 of the 8 cost shares."],
      ["Chia khoản nào?","Giả định cả kỳ có 160 000 VND gồm hao mòn kệ 60 000 và tiền chỗ phân bổ 100 000. Mỗi m²·tuần sử dụng chịu 20 000 VND. Cách này dồn cả chi phí chỗ trống vào hai lô đang trồng. Để đánh giá hiệu suất, ghi thêm diện tích bỏ trống riêng. Đây là bài tập phân bổ, không phải giá thuê thực tế.","Which expenses belong here?","Assume 160 000 VND for the period comprising shelf depreciation of 60 000 and allocated rent of 100 000. Each occupied m²·week carries 20 000 VND. This method spreads idle capacity costs over both active batches. Track empty space separately to evaluate utilization. Figures are illustrative, not rental quotes."],
    ],
    steps: [
      ["Vẽ sơ đồ","Đo chiều dài và rộng từng nhóm bằng mét.","Map","Measure group length and width in meters."],
      ["Ghi lần giãn","Tách dòng khi diện tích thay đổi.","Log spacing","Start a new row when the footprint changes."],
      ["Đối soát","Cộng tiền phân bổ hai lô và so với chi phí chung.","Reconcile","Check both allocations against shared costs."],
    ],
    faqs: [
      ["Chia theo số chậu được không?","Chỉ hợp lý khi chậu dùng diện tích và thời gian tương tự.","Allocate per pot?","Only for similar footprints and holding periods."],
      ["Cả kệ trống thì sao?","Ghi chi phí nhàn rỗi, không chia cho 0.","What if all shelves are empty?","Record idle costs and avoid dividing by 0."],
    ],
    metrics: [
      ["Tuần tính mẫu","Example weeks","6","Cùng kỳ cho hai lô","Same period for both"],
      ["Đơn giá phân bổ","Allocation rate","20 000 VND","Mỗi mét vuông nhân tuần","Per square meter week"],
    ],
    comparisonTable: {"headersVi":["Lô","M² nhân tuần","Chi phí VND"],"headersEn":["Batch","Square meter weeks","Cost VND"],"rowsVi":[["Lan chi","5","100 000"],["Hoa tím","3","60 000"],["Tổng","8","160 000"]],"rowsEn":[["Spider plant","5","100 000"],["Violet","3","60 000"],["Total","8","160 000"]]},
    related: ["ban-cap-chau-cay-mini","tinh-gia-thanh-cay-giong","lap-lich-nhan-giong-theo-nhu-cau"],
    references: [sources[14], sources[9]],
  }),
  guide({
    slug: "ban-cap-chau-cay-mini",
    group: "kinh-doanh-cay-giong",
    title: ["Bán bộ hai chậu cây mini sao cho không nhận quá số có thể giao","Sell paired mini plants without overbooking stock"],
    subtitle: ["Đếm theo loại cây còn thiếu trước khi mở đơn.","Count the limiting plant before taking orders."],
    summary: ["Ghép cặp lan chi và hoa tím châu Phi, trừ cây đã giữ và tính tiền còn lại sau bao gói.","Pair spider plants with African violets, deduct reservations and account for packing."],
    answer: ["Với bộ gồm một chậu mỗi loại, trừ đơn đã giữ khỏi số cây đạt của từng loại rồi lấy số nhỏ hơn. Kiểm tra thêm khay đựng và công đóng trước khi nhận đủ số đó.","For a set with one of each plant, subtract reservations from eligible stock by variety and take the smaller result. Check trays and packing capacity before accepting that many orders."],
    alt: ["Một chậu lan chi và một chậu hoa tím trong khay xách","One spider plant and one African violet in a carry tray"],
    tags: ["houseplants","plant sets"],
    sections: [
      ["Bán thành bộ nhưng giữ chậu riêng","Hai cây có thể đi chung khay quà nhưng mỗi chậu cần có lỗ thoát và được kiểm tra độ ẩm riêng. Đặt thử chậu cạnh nhau để lá lan chi không cọ hoa. Nếu mẫu bán có hoa, ghi rõ khách nhận cây đang nở hay cây chưa nở. Kiểm từng chậu theo đúng mô tả trước khi tính tồn.","Pair for sale but retain separate pots","Both plants can share a gift tray while keeping separate drainage and moisture checks. Trial the fit so arching foliage clears blooms. When the listing shows flowers, state whether delivery includes blooms. Check each pot against the description before counting."],
      ["Ví dụ chốt đơn trong ngày","Giả sử có 18 lan chi đạt, đã giữ 3 chậu, còn 15. Hoa tím có 14 chậu đạt, đã giữ 2, còn 12. Với 16 khay trống và đủ công đóng, nhận thêm tối đa 12 bộ. Sau đó còn 3 lan chi chưa phân bổ. Không cộng hai loại rồi chia đôi.","Example for one sales day","Assume 18 eligible spider plants with 3 reserved, leaving 15. Of 14 eligible violets, 2 are reserved and 12 remain. With 16 trays and enough packing time, accept up to 12 more sets. That leaves 3 unallocated spider plants. Adding both counts and halving would overstate availability."],
      ["Đừng quên công ghép bộ","Ví dụ giả định bằng VND mỗi bộ, chi phí hai cây lần lượt 20 000 và 30 000, khay 8 000, công đóng 7 000, tổng 65 000. Giá bán thử 80 000 còn 15 000 trước phí bán hàng, vận chuyển, thuế và đổi trả. Nếu giao đủ 12 bộ theo giá này, phần còn lại là 180 000 VND trước các khoản trên. Đây không phải báo giá hay lợi nhuận cam kết.","Include assembly labor","Assume per-set costs in VND of 20 000 and 30 000 for plants, 8 000 for the tray and 7 000 for labor, totaling 65 000. A trial price of 80 000 leaves 15 000 before selling fees, delivery, taxes and returns. Delivering all 12 sets at that price leaves 180 000 VND before those charges. This is neither a quote nor a profit guarantee."],
    ],
    steps: [
      ["Đếm đạt","Tách cây chưa đúng mô tả và cây đã giữ.","Count eligible","Exclude mismatches and reserved plants."],
      ["Thử khay","Xem khoảng trống giữa lá và tay xách.","Trial the tray","Check leaf and handle clearance."],
      ["Khóa tồn","Khi chốt đơn trừ đồng thời cả hai chậu và khay.","Reserve","Deduct both pots and the tray together at confirmation."],
    ],
    faqs: [
      ["Khách đổi một loài thì sao?","Tạo dòng bộ khác và kiểm lại tồn dùng chung.","What if a plant changes?","Create a separate set line and recheck shared inventory."],
      ["Chậu dư có tính đã bán?","Chỉ ghi doanh thu khi thực sự bán, giữ cây dư ở sổ tồn.","Are spare pots sales?","Keep spares in stock until actually sold."],
    ],
    metrics: [
      ["Bộ tối đa","Maximum sets","12","Trong ví dụ","In the example"],
      ["Chênh lệch mỗi bộ","Balance per set","15 000 VND","Trước phí còn lại","Before remaining fees"],
    ],
    comparisonTable: {"headersVi":["Hạng mục","Đạt","Đã giữ","Còn"],"headersEn":["Item","Eligible","Reserved","Free"],"rowsVi":[["Lan chi","18","3","15"],["Hoa tím","14","2","12"],["Khay","16","0","16"]],"rowsEn":[["Spider plant","18","3","15"],["Violet","14","2","12"],["Tray","16","0","16"]]},
    related: ["chi-phi-cho-ke-uom","phan-loai-cay-giong-truoc-khi-ban","ban-lo-cay-giong-dau-tien"],
    references: [sources[9], sources[10], sources[12]],
  }),
];
