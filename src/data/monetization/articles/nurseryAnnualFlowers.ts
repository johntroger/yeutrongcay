import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "Zinnia",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/zinnia",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Germination Requirements for Annuals and Vegetables",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/germination-requirements-annuals-and-vegetables",
    "source": "Iowa State University Extension"
  },
  {
    "title": "How to Start Petunias from Seed Indoors",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-start-petunias-seed-indoors",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Starting seeds indoors",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/starting-seeds-indoors",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Marigolds",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/marigolds",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Sunflower Cut Flower Production in Utah",
    "url": "https://extension.usu.edu/productionhort/research/sunflower-cut-flower-production-in-utah",
    "source": "Utah State University Extension"
  },
  {
    "title": "Pinching Flowers and Herbs",
    "url": "https://ucanr.edu/sites/default/files/2020-08/332407.pdf",
    "source": "University of California Agriculture and Natural Resources"
  },
  {
    "title": "Deadheading Herbaceous Ornamentals and Roses",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/deadheading-herbaceous-ornamentals-and-roses",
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

export const NURSERY_ANNUAL_FLOWERS: ArticleFullContent[] = [
  guide({
    slug: "chon-giong-hoa-trong-chau-hay-cat-canh",
    group: "bat-dau-vuon-uom",
    title: ["Chọn giống cúc zinnia trồng chậu hay cắt cành?","Choosing zinnias for pots or cut flowers"],
    subtitle: ["Đọc dáng cây trước khi chọn màu hoa.","Check plant habit before flower color."],
    summary: ["So chiều cao, độ phân nhánh và chiều dài cành hữu dụng.","Compare height, branching and usable stem length."],
    answer: ["Chậu nhỏ hợp với giống thấp, tán gọn. Để cắm bình, chọn dòng cho cành dài và thử cắt vài cành theo đúng cỡ bình trước khi ươm nhiều.","Compact varieties suit small pots. For vases, choose long stems and trial a few cuts in the intended vase before scaling up."],
    alt: ["Cúc zinnia thấp trong chậu cạnh luống hoa cao","Compact potted zinnia beside taller garden flowers"],
    tags: ["annual flowers","zinnia varieties"],
    sections: [
      ["Mang theo kích thước thật","Đo bề ngang chỗ đặt chậu và khoảng trống lên tới kệ trên. Đọc chiều cao trưởng thành trên bao hạt. Cùng là zinnia nhưng có giống mọc thành bụi thấp, có giống vươn thân cao.","Take actual measurements","Measure the display width and clearance to the shelf above. Read mature height on the packet. Zinnias range from low bushy forms to tall upright plants."],
      ["Đo từ điểm cắt","Cây cao chưa chắc cho đoạn cành cắm bình dài. Chọn điểm dự kiến cắt phía trên đốt, đo tới dưới đầu hoa rồi thử trong bình. Ghi cả đoạn cong phải bỏ khi chỉnh cành.","Measure from the cut","Height alone can overstate usable length. Select a cut above a node, measure to the flower base and test in a vase. Record any bent portion lost during trimming."],
      ["Giữ mẫu để so","Gieo riêng mỗi giống và chụp cùng thước khi nở. Với chậu, xem tán có chạm cây bên cạnh. Với hoa cắt, đếm cành đạt yêu cầu của người mua trên mỗi cây.","Keep trial plants","Sow varieties separately and photograph them beside a ruler at bloom. Check canopy overlap for pots. For cuts, count stems meeting the buyer’s specification per plant."],
    ],
    steps: [
      ["Đo chỗ","Ghi giới hạn chiều cao.","Measure","Record height limits."],
      ["Gieo riêng","Gắn tên giống vào khay.","Separate","Label trays by variety."],
      ["Thử mẫu","Đặt vào chậu hoặc bình thật.","Test","Use the actual pot or vase."],
    ],
    faqs: [
      ["Chọn theo ảnh hoa được không?","Ảnh cận cảnh thường thiếu tỷ lệ cây.","Choose by flower photo?","Close-ups often hide plant scale."],
      ["Cây thấp vẫn cắm được?","Có thể dùng bình miệng thấp nếu cành vừa.","Can short plants provide cuts?","Try a low vase if stems fit."],
    ],
    metrics: [
      ["Hướng dùng","Uses","2","Chậu và cắt cành","Pots and cuts"],
      ["Nhãn mỗi giống","Label per variety","1","Tối thiểu mỗi khay riêng","Minimum per separate tray"],
    ],
    comparisonTable: {"headersVi":["Mục tiêu","Đo","Thử"],"headersEn":["Goal","Measure","Test"],"rowsVi":[["Chậu","Tán","Xếp kệ"],["Bình","Cành","Cắm thử"],["Bó","Độ đều","Ghép cành"]],"rowsEn":[["Pot","Spread","Shelf"],["Vase","Stem","Arrange"],["Bouquet","Uniformity","Bundle"]]},
    related: ["gieo-huong-duong-mot-than-phan-nhanh","bam-ngon-hoa-cuc-nham","nhan-don-hoa-giong-theo-mau"],
    references: [sources[0], sources[5]],
  }),
  guide({
    slug: "anh-sang-nay-mam-hat-hoa",
    group: "bat-dau-vuon-uom",
    title: ["Hạt hoa cần sáng hay tối để nảy mầm?","Do flower seeds need light or darkness?"],
    subtitle: ["Đọc ký hiệu trước khi phủ khay.","Read the code before covering a tray."],
    summary: ["Phân biệt gieo nổi, phủ mỏng và phủ kín bằng ví dụ từ bảng Iowa State.","Compare surface sowing, light covering and burial using the Iowa State chart."],
    answer: ["Theo bảng Iowa State, L là cần sáng, D là cần tối và L-D là phủ nhẹ. Tra đúng tên loài và xem độ sâu cụ thể trên bao hạt.","In the Iowa State chart, L means light, D means darkness and L-D means a light covering. Match the species and check packet depth."],
    alt: ["Khay gieo và các đĩa hạt hoa trên bàn ươm","Seed tray and dishes of flower seeds on a bench"],
    tags: ["annual flowers","light for germination"],
    sections: [
      ["Tra đúng hàng","Dạ yến thảo nằm ở nhóm cần sáng. Zinnia elegans nằm ở nhóm cần tối. Nếu gieo chung một khay rồi rắc đất đều khắp, bạn có thể vô tình che mất ánh sáng của dạ yến thảo.","Find the right row","Petunias need light while Zinnia elegans needs darkness. Covering a mixed tray uniformly can accidentally block the light that petunias need."],
      ["Phân biệt nắp và đất","Nắp trong giúp hạn chế mất ẩm nhưng vẫn cho ánh sáng đi qua. Với hạt cần tối, dùng giá thể phủ theo chỉ dẫn của giống. Với hạt cần sáng, ép nhẹ để hạt tiếp xúc bề mặt.","Separate lid from soil","Clear lids reduce moisture loss while admitting light. Cover dark-germinating seeds with mix as directed for the variety. Press light-requiring seeds gently against the surface."],
      ["Đổi cách chăm khi mọc","Ký hiệu mô tả giai đoạn nảy mầm. Khi mầm nhô lên, chuyển cây ra sáng phù hợp và bỏ nắp giữ ẩm. Tách khay theo nhu cầu từ đầu giúp xử lý lứa mọc trước dễ hơn.","Switch at emergence","Codes describe germination. Once seedlings emerge, provide suitable light and remove humidity covers. Starting separate trays makes it easier to handle the first batch to emerge."],
    ],
    steps: [
      ["Đọc","Đối chiếu tên khoa học.","Read","Match botanical names."],
      ["Đánh dấu","Ghi cách phủ ngay trên nhãn.","Mark","Label the covering method."],
      ["Quan sát","Xem mặt khay mỗi ngày.","Observe","Check daily."],
    ],
    faqs: [
      ["L-D là luân phiên sáng tối?","Trong bảng này ký hiệu đó chỉ phủ nhẹ.","Does L-D mean alternating light?","Here it means a light covering."],
      ["Hạt nhỏ đều cần sáng?","Tra theo loài, kích cỡ chỉ giúp chọn cách thao tác.","Do all tiny seeds need light?","Check species. Size helps with handling."],
    ],
    metrics: [
      ["Mã","Codes","3","Bảng Iowa State","Iowa State chart"],
      ["Loài minh họa","Examples","2","Dạ yến thảo và zinnia","Petunia and zinnia"],
    ],
    comparisonTable: {"headersVi":["Mã","Cách gieo","Điểm lưu ý"],"headersEn":["Code","Method","Check"],"rowsVi":[["L","Gieo nổi","Ép nhẹ"],["D","Phủ kín","Xem độ sâu"],["L-D","Phủ mỏng","Sát mặt"]],"rowsEn":[["L","Surface","Press gently"],["D","Cover","Check depth"],["L-D","Light cover","Near surface"]]},
    related: ["gieo-hat-da-yen-thao","uom-hoa-van-tho-tu-hat","gieo-hat-tren-khay-uom"],
    references: [sources[1], sources[2]],
  }),
  guide({
    slug: "gieo-hat-da-yen-thao",
    group: "ky-thuat-nhan-giong",
    title: ["Gieo hạt dạ yến thảo nhỏ như bụi","Sowing dustlike petunia seeds"],
    subtitle: ["Giữ hạt trên mặt mà vẫn đủ ẩm.","Keep seeds moist on the surface."],
    summary: ["Dùng hạt bọc viên hoặc giấy gấp để hạn chế gieo dồn.","Use pellets or folded paper to prevent crowding."],
    answer: ["Dạ yến thảo cần sáng khi nảy mầm. Rải hạt lên giá thể mịn, ép nhẹ và giữ ẩm dưới nắp trong ở nơi sáng tránh nắng chiếu trực tiếp.","Petunias need light to germinate. Sow on fine mix, press lightly and maintain humidity under a clear lid in bright indirect light."],
    alt: ["Mầm dạ yến thảo trên khay giá thể mịn","Petunia seedlings in a tray of fine mix"],
    tags: ["annual flowers","petunia seeds"],
    sections: [
      ["Tách hạt trước khi gieo","Hạt bọc viên dễ cầm và đặt từng vị trí. Với hạt trần, gấp một mảnh giấy sáng màu thành rãnh, đổ ít hạt rồi gõ nhẹ. Tập trên đĩa trước để biết mỗi lần gõ rơi bao nhiêu.","Separate seeds first","Pelleted seeds are easier to place individually. For bare seeds, fold light paper into a channel, add a small pinch and tap. Practice over a dish to see how many fall per tap."],
      ["Ép mà không lấp","Dùng mặt phẳng nhỏ sạch ép cho hạt tiếp xúc giá thể. Nếu dòng tưới dễ cuốn hạt, đặt đáy khay có lỗ vào nước nông. Nhấc ra khi mặt vừa ẩm rồi để ráo.","Press without burying","Use a clean flat surface to press seeds into contact. If overhead water dislodges seeds, stand the perforated tray in shallow water. Lift when moisture reaches the surface and drain."],
      ["Canh lúc mở nắp","Iowa State ghi nhận khoảng 7–10 ngày ở khoảng 24–27°C. Nắng trực tiếp có thể làm khay đậy kín quá nóng. Khi mầm xuất hiện, tháo nắp và giữ cây nơi đủ sáng.","Time lid removal","Iowa State gives about 7–10 days at roughly 24–27°C. Direct sun can overheat a covered tray. Remove the lid at emergence and provide ample light."],
    ],
    steps: [
      ["Chia hạt","Thử gõ trên đĩa khô.","Portion","Test on a dry dish."],
      ["Làm ẩm","Quan sát mặt khay khi hút nước.","Moisten","Watch the surface during bottom watering."],
      ["Mở nắp","Kiểm tra mầm mỗi sáng.","Uncover","Look for sprouts each morning."],
    ],
    faqs: [
      ["Hạt viên có cần lấp?","Lớp bọc giúp thao tác, vẫn gieo nổi.","Bury pellets?","The coating aids handling. Surface sow them too."],
      ["Nắp đọng giọt lớn thì sao?","Nghiêng nắp khi nhấc để giọt khỏi rơi vào khay.","Large drops on the lid?","Tilt it away when lifting to avoid drips."],
    ],
    metrics: [
      ["Ngày nảy mầm","Days to germinate","7–10","Tham khảo","Reference"],
      ["Nhiệt độ (°C)","Temperature (°C)","24–27","Xấp xỉ","Approximate"],
    ],
    comparisonTable: {"headersVi":["Vật liệu","Thao tác","Tránh"],"headersEn":["Material","Action","Avoid"],"rowsVi":[["Hạt trần","Gõ giấy","Đổ dồn"],["Hạt viên","Đặt riêng","Vùi sâu"],["Nắp","Che ẩm","Nắng gắt"]],"rowsEn":[["Bare seeds","Tap paper","Dumping"],["Pellets","Place singly","Burial"],["Lid","Hold humidity","Direct sun"]]},
    related: ["anh-sang-nay-mam-hat-hoa","nhan-don-hoa-giong-theo-mau","tia-cay-con-chung-o"],
    references: [sources[2], sources[1]],
  }),
  guide({
    slug: "trong-nguyen-bau-giay-uom-hoa",
    group: "ky-thuat-nhan-giong",
    title: ["Trồng cả bầu giấy ươm hoa có cần xé đáy?","Should you open the bottom of a plantable seed pot?"],
    subtitle: ["Kiểm tra chất liệu trước khi đưa bầu xuống đất.","Check the material before planting."],
    summary: ["Xử lý vành nhô và đáy bầu để rễ dễ lan ra luống.","Trim exposed rims and open the base for root spread."],
    answer: ["Với bầu sợi tự phân rã trong đất, cắt vành ngang mặt giá thể rồi nhẹ nhàng mở lỗ dưới đáy. Tháo lớp nhựa hoặc vỏ ngoài không phân rã.","For fiber pots that break down in soil, trim the rim to mix level and gently open holes in the base. Remove plastic or persistent outer shells."],
    alt: ["Cây con trong bầu sợi cạnh bay và hố trồng","Seedling in a fiber pot beside a trowel and planting hole"],
    tags: ["annual flowers","fiber pots"],
    sections: [
      ["Đọc nhãn vật liệu","Bầu màu nâu có thể là sợi ép hoặc chỉ là cốc giấy có lớp phủ. Tìm chỉ dẫn cho phép trồng cả bầu trong đất. Nếu chưa rõ, đỡ nguyên khối rễ và tháo vỏ trước khi đặt cây.","Read the material label","A brown container may be pressed fiber or a coated paper cup. Look for explicit in-ground planting instructions. If uncertain, support the root ball and remove the shell before planting."],
      ["Cắt phần nhô","Vành sợi nhô khỏi mặt luống có thể dẫn ẩm từ vùng rễ ra không khí. Dùng kéo cắt phần thừa theo mặt giá thể trong bầu. Đừng chôn sâu thân non chỉ để giấu vành.","Trim the rim","An exposed fiber rim can wick moisture from the root zone. Trim excess material level with the potting mix. Avoid burying tender stems simply to hide the rim."],
      ["Mở đường cho rễ","Nhìn dưới đáy trước khi xé. Nếu rễ đã chui qua, mở ở khoảng trống cạnh rễ. Đỡ đáy khi đặt vào hố đã chuẩn bị, lấp quanh thành và tưới nhẹ để đất tiếp xúc đều.","Make room for roots","Inspect the base before tearing. Where roots protrude, open gaps beside them. Support the bottom while lowering into a prepared hole, backfill around the wall and water gently for soil contact."],
    ],
    steps: [
      ["Xem vỏ","Tháo lớp bọc ngoài.","Inspect","Remove outer wrapping."],
      ["Sửa bầu","Cắt vành và mở đáy.","Prepare","Trim rim and open base."],
      ["Đặt cây","Kiểm tra lại cao độ sau tưới.","Plant","Recheck level after watering."],
    ],
    faqs: [
      ["Có bóc hết bầu sợi?","Bầu trồng trực tiếp có thể giữ thành nếu rễ không bị bó.","Strip all fiber?","Plantable sides can stay if roots are free."],
      ["Rễ ló ra có kéo thẳng?","Đỡ rễ và tránh kéo qua lỗ hẹp.","Pull protruding roots straight?","Support them without tugging through narrow holes."],
    ],
    metrics: [
      ["Vị trí","Areas","2","Vành và đáy","Rim and base"],
      ["Vành nhô (cm)","Exposed rim (cm)","0","Sau trồng","After planting"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Kiểm tra","Xử lý"],"headersEn":["Part","Check","Action"],"rowsVi":[["Vành","Nhô","Cắt"],["Đáy","Kín","Mở lỗ"],["Vỏ nhựa","Còn","Tháo"]],"rowsEn":[["Rim","Exposed","Trim"],["Base","Closed","Open holes"],["Plastic","Present","Remove"]]},
    related: ["gieo-huong-duong-mot-than-phan-nhanh","uom-hoa-van-tho-tu-hat","luyen-cay-con-truoc-khi-trong"],
    references: [sources[3], sources[5]],
  }),
  guide({
    slug: "uom-hoa-van-tho-tu-hat",
    group: "nhan-giong-tung-cay",
    title: ["Ươm hoa vạn thọ từ hạt trên khay lỗ","Starting marigolds from seed in plug trays"],
    subtitle: ["Phủ hạt đều và theo dõi những ô mọc trước.","Cover evenly and monitor the first cells to sprout."],
    summary: ["Từ lúc làm ẩm giá thể đến khi mở nắp cho cây con.","From moistening the mix to uncovering seedlings."],
    answer: ["Phủ kín hạt vạn thọ bằng khoảng 6 mm giá thể mịn. Ở khoảng 21–24°C, hạt có thể mọc trong 5–8 ngày. Kiểm tra hằng ngày để mở nắp khi mầm xuất hiện.","Cover marigold seeds with about 6 mm of fine mix. At roughly 21–24°C emergence can take 5–8 days. Check daily to uncover at emergence."],
    alt: ["Khay cây vạn thọ non trước những bông hoa cam","Marigold seedlings in front of orange blooms"],
    tags: ["annual flowers","Tagetes"],
    sections: [
      ["Làm đều mặt ô","Trộn ẩm giá thể gieo hạt trước khi chia khay. Gạt ngang, chừa chỗ cho lớp phủ. Thử tưới một ô trống để xem mặt có lún mạnh hay nước có đọng lại trước khi gieo cả khay.","Level the cells","Moisten seed starting mix before filling. Level it with room for a covering layer. Water a test cell to check for excessive settling or pooling before sowing the whole tray."],
      ["Che kín hạt dài","Đặt hạt nằm trên mặt ô để dễ kiểm soát độ phủ hai đầu. Rắc lớp mịn rồi phun nhẹ. Sau khi tưới, nhìn nghiêng để tìm đầu hạt bị lộ do dòng nước đẩy lệch giá thể.","Cover long seeds","Lay seeds flat to control coverage at both ends. Sprinkle fine mix and mist gently. Look across the tray afterward for exposed tips where water displaced the mix."],
      ["Theo dõi theo vùng","Đánh dấu hàng mọc đầu tiên. Nếu giữa khay đã xanh mà rìa còn trống, kiểm tra độ ẩm vùng rìa trước khi tưới thêm. Bù ẩm tại chỗ để những ô đã mọc không phải chịu nước dư.","Track by zone","Mark the first row to emerge. If the center is green and edges bare, check edge moisture before adding water. Moisten dry spots locally to spare emerged cells excess water."],
    ],
    steps: [
      ["Gieo","Ghi giống và ngày gieo.","Sow","Record variety and date."],
      ["Phủ","Kiểm tra cả hai đầu hạt.","Cover","Check both seed ends."],
      ["Mở","Đưa khay ra nơi đủ sáng sau mọc.","Uncover","Provide light after emergence."],
    ],
    faqs: [
      ["Hết khoảng chờ vẫn trống?","Kiểm tra nhiệt độ và độ ẩm trước khi gieo bù.","No emergence by the estimate?","Check temperature and moisture before resowing."],
      ["Có gieo nổi như dạ yến thảo?","Vạn thọ cần lớp phủ kín theo hướng dẫn này.","Surface sow like petunias?","This method calls for full coverage."],
    ],
    metrics: [
      ["Lớp phủ (mm)","Cover (mm)","6","Xấp xỉ","Approximate"],
      ["Ngày chờ mọc","Emergence days","5–8","Tham khảo","Reference"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Dấu hiệu","Thao tác"],"headersEn":["Zone","Sign","Action"],"rowsVi":[["Mặt","Lộ hạt","Bù phủ"],["Rìa","Khô","Phun nhẹ"],["Giữa","Mọc","Mở nắp"]],"rowsEn":[["Surface","Exposed seed","Cover"],["Edge","Dry","Mist"],["Center","Emergence","Uncover"]]},
    related: ["anh-sang-nay-mam-hat-hoa","trong-nguyen-bau-giay-uom-hoa","ngat-hoa-tan-chau-van-tho"],
    references: [sources[4], sources[3]],
  }),
  guide({
    slug: "gieo-huong-duong-mot-than-phan-nhanh",
    group: "nhan-giong-tung-cay",
    title: ["Gieo hướng dương đơn thân và phân nhánh khác nhau ra sao?","Starting single-stem and branching sunflowers"],
    subtitle: ["Tách hai nhóm ngay từ khi mở gói hạt.","Separate the types as soon as packets are opened."],
    summary: ["Chọn chỗ gieo, bảo vệ rễ và tránh bấm nhầm ngọn.","Choose a sowing site, protect roots and avoid pinching the wrong plants."],
    answer: ["Ưu tiên gieo thẳng vì hướng dương nhạy với xáo trộn rễ. Giữ nguyên ngọn giống đơn thân. Với giống phân nhánh, có thể bấm trên cặp lá thật thứ hai để khuyến khích cành bên.","Favor direct sowing because sunflowers dislike root disturbance. Leave single stems intact. Branching types can be pinched above the second pair of true leaves to encourage side shoots."],
    alt: ["Cây hướng dương non trong bầu cạnh đĩa hạt sọc","Young sunflowers in nursery bags beside striped seeds"],
    tags: ["annual flowers","sunflowers"],
    sections: [
      ["Đọc mô tả giống","Dòng đơn thân thường cho một hoa chính mỗi cây. Muốn cắt nhiều đợt, chia ngày gieo. Dòng phân nhánh cho nhiều cành trên một cây, nên ghi số cành đạt thay vì lấy số cây để tính số hoa.","Read the description","Single-stem lines typically yield one main bloom per plant. Stagger sowing for repeat harvests. Branching lines carry several stems, so tally usable cuts instead of using plant counts to estimate blooms."],
      ["Chọn đường ra luống","Chuẩn bị chỗ nắng và đất thoát nước. Nếu cần giao cây giống trong bầu, gieo riêng từng cây để tránh phải gỡ rễ đan. Khi trồng, đỡ bầu từ dưới và đặt vào hố đã chuẩn bị.","Plan the move","Choose sun and draining soil. If supplying transplants, sow individually to avoid teasing apart tangled roots. Support the root ball from below and lower it into a prepared hole."],
      ["Dán nhãn trước khi bấm","Ghi rõ nhóm trên cả hai đầu hàng. Với giống phân nhánh, đếm lá thật phía trên lá mầm. Giữ một hàng không bấm để so ngày nở đầu và chiều dài cành trong điều kiện vườn mình.","Label before pinching","Mark the type at both row ends. For branching plants count true leaves above seed leaves. Keep an unpinched row to compare first bloom and stem length under local conditions."],
    ],
    steps: [
      ["Chia lô","Gieo từng giống riêng.","Separate","Sow each variety apart."],
      ["Giữ rễ","Hạn chế chuyển bầu nhiều lần.","Protect roots","Minimize repeated moves."],
      ["Đếm cành","Chỉ tính cành đúng quy cách.","Grade","Count only qualifying stems."],
    ],
    faqs: [
      ["Mất nhãn thì sao?","Hoãn bấm tới khi xác định được giống.","Lost label?","Delay pinching until identification."],
      ["Bấm đơn thân có hậu quả gì?","Hoa có thể kém chất lượng hoặc không hình thành.","What if single stems are pinched?","Blooms may be poor or absent."],
    ],
    metrics: [
      ["Hoa chính","Main bloom","1","Mỗi cây đơn thân","Per single stem"],
      ["Cặp lá thật","True leaf pair","2","Vị trí bấm phía trên cho dòng phân nhánh","Pinch above this on branching types"],
    ],
    comparisonTable: {"headersVi":["Nhóm","Ngọn","Theo dõi"],"headersEn":["Type","Tip","Track"],"rowsVi":[["Đơn thân","Giữ","Ngày nở"],["Phân nhánh","Có thể bấm","Số cành"],["Chưa rõ","Chờ","Tên giống"]],"rowsEn":[["Single","Keep","Bloom date"],["Branching","Optional pinch","Stems"],["Unknown","Wait","Variety"]]},
    related: ["chon-giong-hoa-trong-chau-hay-cat-canh","trong-nguyen-bau-giay-uom-hoa","bam-ngon-hoa-cuc-nham"],
    references: [sources[5], sources[6]],
  }),
  guide({
    slug: "bam-ngon-hoa-cuc-nham",
    group: "cham-soc-cay-giong",
    title: ["Bấm ngọn cúc zinnia ở đốt nào?","Where to pinch a zinnia stem"],
    subtitle: ["Tìm đốt lá khỏe trên giống có khả năng phân cành.","Find a healthy node on a branching variety."],
    summary: ["Chọn vị trí cắt và so cành mới với cây giữ ngọn.","Choose the cut and compare branches with unpinched plants."],
    answer: ["Với zinnia phân cành đang lớn khỏe, cắt ngọn ngay trên đốt có cặp lá khỏe. Tránh phạm chồi nách hoặc chừa đoạn thân trơ quá dài.","On vigorous branching zinnias, cut just above a healthy leaf pair. Avoid damaging axillary buds or leaving a long bare stub."],
    alt: ["Cây zinnia non có lá mọc đối cạnh kéo cắt","Young zinnia with opposite leaves beside snips"],
    tags: ["annual flowers","zinnia pinching"],
    sections: [
      ["Chốt mục tiêu","Nếu muốn nhiều cành để cắt dần, thử bấm một nhóm nhỏ. Nếu khách cần cây có nụ sớm, giữ riêng một nhóm nguyên ngọn để đối chiếu. Đọc đặc điểm phân nhánh của giống trước khi cắt hàng loạt.","Set the goal","For several cuts over time, trial pinching on a small group. If customers need early buds, keep an intact group for comparison. Check the variety’s branching habit before treating the batch."],
      ["Lần theo thân","Từ đỉnh nhìn xuống chỗ hai lá mọc đối. Vạch nhẹ lá để thấy góc giữa lá và thân. Đặt lưỡi kéo sạch ở phía trên điểm đó, giữ lại cặp lá cùng các chồi nhỏ bên dưới.","Follow the stem","Look down from the tip to an opposite pair of leaves. Part them to see the angles with the stem. Position clean snips just above that point and preserve the pair and its tiny buds."],
      ["Đo hiệu quả","Ghi ngày cắt và chụp đốt vừa chọn. Khi ra hoa, so số cành đủ dài và ngày cắt bông đầu giữa hai nhóm cùng lứa. Nhiều chồi ngắn chưa chắc cho nhiều cành bó được.","Measure results","Record the cut date and photograph the node. At flowering compare usable stem counts and first harvest dates in both same-age groups. Numerous short shoots may yield few bouquet stems."],
    ],
    steps: [
      ["Chọn","Lấy cây đang phát triển đều.","Choose","Use actively growing plants."],
      ["Cắt","Chừa cặp lá dưới kéo.","Cut","Leave the leaf pair below the blades."],
      ["So","Đếm cành dùng được.","Compare","Count usable stems."],
    ],
    faqs: [
      ["Cần bấm mọi giống?","Chọn theo khả năng phân cành và mục tiêu bán.","Pinch every variety?","Decide by branching habit and sales goal."],
      ["Có tính chồi là cành bán?","Chờ cành đạt chiều dài và độ cứng cần thiết.","Count buds as saleable stems?","Wait for suitable length and stiffness."],
    ],
    metrics: [
      ["Nhóm so","Groups","2","Bấm và giữ","Pinched and intact"],
      ["Chỉ tiêu","Measures","2","Ngày cắt và số cành","Harvest date and stem count"],
    ],
    comparisonTable: {"headersVi":["Cây","Mục tiêu","Việc làm"],"headersEn":["Plant","Goal","Action"],"rowsVi":[["Phân nhánh","Thêm cành","Bấm thử"],["Cần nụ sớm","So lịch","Giữ ngọn"],["Đang rũ","Hồi sức","Hoãn"]],"rowsEn":[["Branching","More stems","Trial pinch"],["Early buds","Compare dates","Keep tip"],["Wilted","Recovery","Wait"]]},
    related: ["chon-giong-hoa-trong-chau-hay-cat-canh","gieo-huong-duong-mot-than-phan-nhanh","ngat-hoa-tan-chau-van-tho"],
    references: [sources[6], sources[0], sources[5]],
  }),
  guide({
    slug: "ngat-hoa-tan-chau-van-tho",
    group: "cham-soc-cay-giong",
    title: ["Ngắt hoa vạn thọ đã tàn mà vẫn giữ nụ bên","Removing spent marigolds while keeping side buds"],
    subtitle: ["Theo cuống xuống tới lá hoặc nụ khỏe.","Follow the stalk to healthy leaves or buds."],
    summary: ["Dọn chậu trước khi giao và dành riêng hoa để lấy hạt.","Groom pots for pickup and reserve selected blooms for seed."],
    answer: ["Cắt cả đầu hoa tàn ngay trên cụm lá hoặc nụ khỏe kế tiếp. Nếu định thu hạt, đánh dấu những đầu hoa cần giữ trước khi dọn chậu.","Remove the spent head just above the next healthy leaves or buds. Mark heads intended for seed before grooming the pot."],
    alt: ["Chậu vạn thọ vàng có một đầu hoa khô bên cạnh kéo","Golden marigolds with a dried flower head and snips nearby"],
    tags: ["annual flowers","deadheading"],
    sections: [
      ["Chọn đúng đầu hoa","So bông tàn với bông vừa nở trên cùng cây. Khi cánh đã xỉn màu, rũ hoặc bết sau mưa, nhìn xuống đế hoa. Chỉ nhặt cánh rụng vẫn để lại phần có thể hình thành hạt.","Identify spent heads","Compare a fading bloom with a fresh one on the same plant. When petals dull, droop or mat after rain, inspect the base. Picking off loose petals still leaves the seed-forming portion."],
      ["Giữ nhánh có nụ","Đỡ bông cũ rồi lần theo cuống tới điểm có nụ bên. Đặt kéo phía trên chỗ phân nhánh để không cắt luôn nụ. Nếu hai bông chung một nhánh, chỉ bỏ cuống của bông đã tàn.","Save the budded branch","Support the old bloom and trace the stalk to a side bud. Cut above the fork to spare that bud. Where flowers share a branch, remove only the spent flower’s stalk."],
      ["Đổi cách dọn theo mục tiêu","Vạn thọ vẫn nở nếu không ngắt hoa tàn. Dọn hoa cũ giúp chậu sạch trong thời tiết ẩm và khuyến khích ra hoa tiếp. Với chậu để hạt, chừa đầu hoa đã chọn cho tới khi hạt chín.","Match care to purpose","Marigolds can bloom without deadheading. Removing spent flowers keeps pots tidy in humid weather and encourages more blooms. On seed plants leave selected heads until seeds mature."],
    ],
    steps: [
      ["Đánh dấu","Buộc nhãn lỏng cho hoa để hạt.","Mark","Tag seed heads loosely."],
      ["Lần cuống","Xác định nụ cần giữ.","Trace","Find the bud to retain."],
      ["Thu gom","Lấy hoa rụng khỏi tán.","Collect","Remove fallen blooms from foliage."],
    ],
    faqs: [
      ["Hoa ướt có nên để trên chậu?","Thu dọn hoa tàn bết vì dễ hỏng trong ẩm.","Leave wet spent flowers?","Remove matted blooms prone to decay in humidity."],
      ["Có bấm luôn đọt mới?","Giữ đọt khỏe khi mục đích chỉ là dọn hoa.","Pinch new shoots too?","Keep healthy shoots when grooming."],
    ],
    metrics: [
      ["Mục tiêu","Goals","2","Hoa hoặc hạt","Flowers or seed"],
      ["Cuống mỗi lần","Stalk per cut","1","Để tránh cắt nhầm","Avoid mistakes"],
    ],
    comparisonTable: {"headersVi":["Đầu hoa","Mục tiêu","Xử lý"],"headersEn":["Head","Goal","Action"],"rowsVi":[["Tàn","Dọn","Cắt"],["Còn nụ","Nở tiếp","Giữ"],["Có nhãn","Hạt","Chờ"]],"rowsEn":[["Spent","Groom","Cut"],["Bud","Bloom","Keep"],["Tagged","Seed","Wait"]]},
    related: ["uom-hoa-van-tho-tu-hat","bam-ngon-hoa-cuc-nham","nhan-don-hoa-giong-theo-mau"],
    references: [sources[4], sources[7]],
  }),
  guide({
    slug: "tinh-gia-vi-hoa-giong",
    group: "kinh-doanh-cay-giong",
    title: ["Bán hoa giống theo vỉ hay bán lẻ từng cây?","Selling flower seedlings in packs or individually"],
    subtitle: ["Quy đổi về cùng số cây trước khi báo giá.","Compare the same plant count before quoting."],
    summary: ["Tính cả vỉ, nhãn và công xếp khi giảm giá theo số lượng.","Include trays, labels and packing labor in volume discounts."],
    answer: ["Ví dụ giả định, vỉ 6 cây có tổng chi phí 51 nghìn đồng. Bán 57 nghìn còn 6 nghìn mỗi vỉ. Bán lẻ cùng số cây có thể để lại nhiều hơn nếu khách mua hết.","In this example a 6-plant pack costs VND 51 thousand. Selling at 57 thousand leaves 6 thousand per pack. Singles may leave more if all sell."],
    alt: ["Vỉ hoa giống trên quầy cạnh sổ ghi và bút","Flower packs beside a notebook and pencil on a counter"],
    tags: ["annual flowers","pack pricing"],
    sections: [
      ["Chốt chi phí nền","Giả định một lứa có 120 cây đạt, tổng chi phí 960 nghìn đồng gồm hạt, giá thể, công ươm, hao hụt và chi phí chung. Từ đây dùng đơn vị nghìn đồng. Mỗi cây chịu 8, nên 6 cây có giá vốn ban đầu 48.","Establish base cost","Assume 120 saleable plants in one batch cost VND 960 thousand including seed, mix, growing labor, losses and overhead. All following amounts are thousands of VND. Each plant costs 8, so 6 start at 48."],
      ["Cộng chi phí theo cách bán","Giả sử bán lẻ tại vườn dùng bầu sẵn có, giá 10 mỗi cây và không thêm vật tư. Nếu ghép vỉ, cộng 2 cho vỉ và nhãn, 1 cho công xếp. Tổng thành 51. Để giữ khoản dư 12 như bán lẻ phải thu 63.","Add selling costs","Assume nursery singles use existing pots at a price of 10 each with no extra supplies. Packing adds 2 for tray and label and 1 for labor. Total cost reaches 51. Matching the single-sale remainder of 12 requires a price of 63."],
      ["Đọc kết quả theo lứa","Nếu bán đủ 20 vỉ ở mức 57, cả lứa còn 120. So với bán lẻ, hãy ghi thêm thời gian chờ và cây tồn. Ví dụ giả định bán hết, chưa gồm thuế, vận chuyển hay phí sàn. Các mức giá chỉ để tính thử.","Read the batch result","Selling all 20 packs at 57 leaves 120 for the batch. Track waiting time and unsold plants when comparing with singles. This illustrative sellout excludes taxes, delivery and platform fees. Prices are hypothetical."],
    ],
    steps: [
      ["Đếm","Chỉ tính cây đạt chuẩn.","Count","Include only saleable plants."],
      ["Đo công","Ghi thời gian đóng vỉ.","Time","Record packing time."],
      ["So giá","Trừ đủ chi phí từng phương án.","Compare","Deduct each option’s costs."],
    ],
    faqs: [
      ["Vỉ tái sử dụng tính sao?","Phân bổ theo số lượt dùng thực và cộng công vệ sinh.","Reusable tray?","Allocate over actual uses and include cleaning labor."],
      ["Bảng có tính giao hàng?","Chưa, hãy cộng chi phí từng đơn.","Delivery included?","No, add it per order."],
    ],
    metrics: [
      ["Cây mỗi vỉ","Plants per pack","6","Giả định","Assumption"],
      ["Vỉ mỗi lứa","Packs per batch","20","Nếu bán hết","If sold out"],
    ],
    comparisonTable: {"headersVi":["Cách bán","Tổng thu","Còn lại"],"headersEn":["Method","Revenue","Remainder"],"rowsVi":[["Lẻ 6 cây","60","12"],["Vỉ giảm giá","57","6"],["Vỉ giữ mức dư","63","12"]],"rowsEn":[["6 singles","60","12"],["Discount pack","57","6"],["Matched remainder","63","12"]]},
    related: ["chon-giong-hoa-trong-chau-hay-cat-canh","nhan-don-hoa-giong-theo-mau","tinh-gia-thanh-cay-giong"],
    references: [sources[8], sources[9]],
  }),
  guide({
    slug: "nhan-don-hoa-giong-theo-mau",
    group: "kinh-doanh-cay-giong",
    title: ["Nhận đơn hoa giống theo màu khi cây chưa nở","Taking color orders before seedlings bloom"],
    subtitle: ["Tách màu theo nhãn khỏi màu đã thấy trên cây.","Separate labeled colors from observed blooms."],
    summary: ["Kiểm tra thiếu hụt từng màu trước khi hẹn khách lấy hàng.","Check shortages by color before confirming pickup."],
    answer: ["Ghi riêng cây đã thấy màu, cây chỉ có nhãn giống và cây từ gói phối màu. Nếu khách yêu cầu đúng màu đã nở, chỉ xác nhận số cây đã kiểm tra và chưa dành cho đơn khác.","Separate verified blooms, variety labels and mixed seed lots. For orders requiring visible color, confirm only inspected plants still free of other reservations."],
    alt: ["Dạ yến thảo hồng, tím và trắng xếp trong khay giấy","Pink, purple and white petunias in a cardboard tray"],
    tags: ["annual flowers","color reservations"],
    sections: [
      ["Giữ mã từ lúc gieo","Đặt mã cho từng gói hạt, ghi lại khi chuyển từ khay sang chậu. Nếu tách khay, mỗi phần cần có nhãn. Với gói phối màu, giữ trạng thái chưa xác định cho tới khi từng cây nở.","Carry codes forward","Give each seed packet a code and copy it at potting. Label every section when dividing a tray. Keep mixed lots unassigned until individual flowers open."],
      ["Thử một đơn cụ thể","Giả sử khách cần 6 hồng, 4 tím và 2 trắng. Sau khi trừ đơn cũ, vườn có 8 hồng, 3 tím và 5 trắng đã nở. Tổng có 16 cây cho đơn 12 cây nhưng vẫn thiếu 1 tím.","Test an order","Assume a request for 6 pink, 4 purple and 2 white. After existing reservations, 8 pink, 3 purple and 5 white plants are in bloom. There are 16 plants for an order of 12 but a shortage of 1 purple."],
      ["Chốt phần có thể giao","Giữ riêng 11 cây khớp đơn và ghi hạn giữ. Gửi khách lựa chọn chờ thêm hoặc thay màu, chỉ đổi khi khách đồng ý. Khi bàn giao, ghi số thực nhận và trả cây khách không lấy về danh sách còn bán.","Reserve what matches","Set aside 11 matching plants with a reservation deadline. Offer a wait or a color substitution and change only with approval. At pickup record actual quantities and release unused reservations."],
    ],
    steps: [
      ["Phân nhóm","Tách màu đã thấy khỏi màu dự kiến.","Sort","Separate observed and expected colors."],
      ["Trừ đơn","Loại cây đã có người đặt.","Deduct","Exclude reserved stock."],
      ["Đối chiếu","So từng màu với phiếu khách.","Match","Check each color against the order."],
    ],
    faqs: [
      ["Cây chưa hoa có bán được?","Có nếu khách chấp nhận mua theo nhãn và hiểu màu chưa kiểm chứng.","Sell before flowering?","Yes if buyers accept labeled plants with unverified color."],
      ["Gói phối có chia đều màu?","Đừng tính chia đều khi chưa có căn cứ về tỷ lệ.","Assume equal colors in a mix?","Avoid equal allocations without evidence of proportions."],
    ],
    metrics: [
      ["Cây khớp","Matching plants","11","Đơn giả định","Example order"],
      ["Cây thiếu","Shortfall","1","Màu tím","Purple"],
    ],
    comparisonTable: {"headersVi":["Màu","Cần","Còn tự do"],"headersEn":["Color","Needed","Available"],"rowsVi":[["Hồng","6","8"],["Tím","4","3"],["Trắng","2","5"]],"rowsEn":[["Pink","6","8"],["Purple","4","3"],["White","2","5"]]},
    related: ["gieo-hat-da-yen-thao","tinh-gia-vi-hoa-giong","so-theo-doi-lo-cay-giong"],
    references: [sources[0], sources[3], sources[8]],
  }),
];
