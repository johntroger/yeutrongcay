import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "How to Grow Vegetables from Kitchen Scraps: Avocados, Pineapples, Green Onions and More!",
    "source": "Iowa State University Extension",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-grow-vegetables-kitchen-scraps-avocados-pineapples-green-onions-and-more"
  },
  {
    "title": "Ginger",
    "source": "UF/IFAS Gardening Solutions",
    "url": "https://gardeningsolutions.ifas.ufl.edu/plants/edibles/vegetables/ginger/"
  },
  {
    "title": "Lemongrass, Cymbopogon spp.",
    "source": "University of Wisconsin Extension",
    "url": "https://hort.extension.wisc.edu/articles/lemongrass/"
  },
  {
    "title": "Pineapple",
    "source": "UF/IFAS Gardening Solutions",
    "url": "https://gardeningsolutions.ifas.ufl.edu/plants/edibles/fruits/pineapple/"
  },
  {
    "title": "To Pinch or Not To Pinch, That Is the Question.",
    "source": "University of California Agriculture and Natural Resources",
    "url": "https://ucanr.edu/blog/napa-master-gardener-column/article/pinch-or-not-pinch-question",
    "publishedDate": "2018-04-20"
  },
  {
    "title": "How to Grow Basil in Your Garden",
    "source": "Utah State University Extension",
    "url": "https://extension.usu.edu/yardandgarden/research/basil-in-the-garden"
  },
  {
    "title": "Basil",
    "source": "University of Illinois Extension",
    "url": "https://extension.illinois.edu/herbs/basil"
  },
  {
    "title": "Is This a Bulb",
    "source": "UF/IFAS Gardening Solutions",
    "url": "https://gardeningsolutions.ifas.ufl.edu/plants/ornamentals/is-this-a-bulb/"
  },
  {
    "title": "Enterprise Budgeting",
    "source": "University of Maryland Extension",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting"
  },
  {
    "title": "The New Economics of Greenhouse Production",
    "source": "Texas A&M University, Ellison Chair",
    "url": "https://ellisonchair.tamu.edu/files/2013/09/Combined-costing-series.pdf"
  },
  {
    "title": "Growing Sweet Potatoes in a Home Garden",
    "source": "University of Maryland Extension",
    "url": "https://extension.umd.edu/resource/growing-sweet-potatoes-home-garden"
  },
  {
    "title": "Growing Sweet Potatoes at Home",
    "source": "Mississippi State University Extension",
    "url": "https://extension.msstate.edu/publications/growing-sweet-potatoes-home"
  },
  {
    "title": "Don't Pitch It, Plant It!",
    "source": "Smithsonian Gardens",
    "url": "https://gardens.si.edu/learn/educational-resources/garbage-to-gardens/dont-pitch-it-plant-it/"
  },
  {
    "title": "Growing garlic in home gardens",
    "source": "University of Minnesota Extension",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-garlic"
  },
  {
    "title": "Watering Indoor Plants",
    "source": "University of Maryland Extension",
    "url": "https://extension.umd.edu/resource/watering-indoor-plants"
  },
  {
    "title": "Starting Vegetable Seeds Indoors",
    "source": "University of Maryland Extension",
    "url": "https://extension.umd.edu/resource/starting-vegetable-seeds-indoors"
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

export const NURSERY_KITCHEN_GUIDES: ArticleFullContent[] = [
  guide({
    slug: "rau-thua-moc-lai-co-lam-giong",
    group: "bat-dau-vuon-uom",
    title: ["Rau thừa mọc lá mới có dùng làm giống được không?","Can regrowing kitchen scraps become planting stock?"],
    subtitle: ["Xem phần gốc còn lại trước khi dành chỗ trên kệ.","Inspect the base before giving it space on the shelf."],
    summary: ["So gốc hành, đầu cà rốt và lõi xà lách để chọn đúng mục tiêu.","Compare scallions, carrot tops and lettuce hearts by purpose."],
    answer: ["Gốc hành còn rễ có thể chuyển sang chậu. Đầu cà rốt chủ yếu cho lá, còn lõi xà lách có thể nhú lá giữa. Đợt lá đầu chưa chứng minh cây sẽ tái tạo phần đã thu hoạch.","Rooted scallion bases can move to pots. Carrot tops mainly yield foliage and lettuce hearts may push central leaves. The first flush cannot establish that the harvested portion will regrow."],
    alt: ["Gốc hành còn rễ, lõi rau và đầu cà rốt đặt riêng","Rooted scallions, a lettuce base and a carrot top kept apart"],
    tags: ["kitchen garden","vegetable regrowth"],
    sections: [
      ["Tìm phần còn sống","Trải các mẫu trên đĩa riêng. Ở hành, tìm phần trắng liền rễ. Với xà lách, giữ gốc có tâm lá. Một lá rời và một gốc còn điểm sinh trưởng có khả năng khác nhau. Bỏ mẫu nhũn hoặc có mùi lạ khỏi chỗ ươm.","Find viable tissue","Separate samples on dishes. Look for a rooted white base on scallions and a central growing point on lettuce. A loose leaf differs from a base with a growing point. Discard soft or foul-smelling samples."],
      ["Tách mục tiêu quan sát và trồng tiếp","Đặt đầu cà rốt trên đĩa nước nông để theo dõi lá. Nếu cần thu củ cà rốt mới, hãy bắt đầu từ hạt. Với hành, giữ rễ chạm nước rồi chuẩn bị chậu nếu muốn nuôi lâu hơn. Không lấy số lá vừa nhú làm số cây giống sẵn giao.","Separate observation from production","Set carrot tops in shallow water to observe foliage. For a new carrot crop start with seed. Keep scallion roots in water and prepare a pot for longer growth. Do not count emerging leaves as finished plants."],
      ["Ghi ba dấu hiệu","Chụp cùng góc lúc đặt mẫu và mỗi lần thay nước. So lá mới, rễ và độ chắc của gốc. Khi chỉ có lá nhưng phần gốc mềm dần, dừng thử thay vì chuyển cả đĩa sang chậu.","Record three signs","Photograph from the same angle initially and at water changes. Compare leaves, roots and basal firmness. If leaves appear but the base softens, stop rather than potting everything."],
    ],
    steps: [
      ["Chọn","Giữ phần có điểm sinh trưởng.","Select","Keep a growing point."],
      ["Tách","Đặt mỗi loại riêng để dễ kiểm tra.","Separate","Inspect each type separately."],
      ["Đánh giá","Xem cả rễ và gốc trước khi vào chậu.","Assess","Check roots and base before potting."],
    ],
    faqs: [
      ["Đầu cà rốt ra lá là có củ mới?","Không nên kỳ vọng một củ mới từ đầu cắt.","Does foliage mean a new carrot?","Do not expect a new storage root from a cut top."],
      ["Gốc hành còn dùng lâu trong nước?","Nguồn dự trữ sẽ cạn dần.","Can scallions stay in water indefinitely?","Stored reserves eventually run down."],
    ],
    metrics: [
      ["Mẫu so sánh","Samples","3","Ba loại rau","Vegetable types"],
      ["Dấu hiệu","Checks","3","Lá, rễ, gốc","Leaves, roots, base"],
    ],
    comparisonTable: {"headersVi":["Mẫu","Giữ lại","Theo dõi"],"headersEn":["Sample","Keep","Watch"],"rowsVi":[["Hành","Gốc trắng","Rễ"],["Cà rốt","Đầu củ","Lá"],["Xà lách","Lõi","Lá giữa"]],"rowsEn":[["Scallion","White base","Roots"],["Carrot","Top","Leaves"],["Lettuce","Heart","Center leaves"]]},
    related: ["phan-biet-than-re-tep-toi-cu-khoai","uom-ngon-dua-thom","trong-lai-goc-hanh-la"],
    references: [sources[0], sources[12]],
  }),
  guide({
    slug: "phan-biet-than-re-tep-toi-cu-khoai",
    group: "bat-dau-vuon-uom",
    title: ["Gừng, tỏi và khoai tây khác nhau ở đâu khi chọn giống?","Ginger, garlic and potato: which part will sprout?"],
    subtitle: ["Cùng gọi là củ nhưng điểm mọc chồi khác nhau.","Underground storage organs have different growing points."],
    summary: ["Nhận thân rễ, tép và thân củ để tránh cắt bỏ vị trí cần giữ.","Recognize rhizomes, cloves and tubers before cutting."],
    answer: ["Gừng có mắt trên thân rễ nằm ngang. Tỏi được chia thành tép còn đế. Khoai tây có mắt trên thân củ. Xác định chỗ mọc chồi trước khi chia theo kích thước.","Ginger carries buds on a horizontal rhizome. Garlic divides into cloves with intact bases. Potato eyes sit on a stem tuber. Locate growth points before dividing by size."],
    alt: ["Thân rễ gừng, tỏi và khoai tây có mắt mầm","Ginger rhizome, garlic and a potato showing eyes"],
    tags: ["kitchen garden","storage organs"],
    sections: [
      ["Theo đường phân nhánh của gừng","Quan sát các chỗ phình trên nhánh. Đánh dấu mắt còn nguyên rồi mới tính vị trí chia. Miếng lớn nhưng bị gọt mất mắt kém hữu ích cho việc ươm hơn một nhánh có mắt khỏe.","Follow ginger branches","Inspect swellings along each branch. Mark intact buds before planning cuts. A large peeled piece missing buds is less useful for propagation than a branch with sound buds."],
      ["Tìm đáy tép tỏi","Tách từng tép khỏi củ mà vẫn giữ phần đáy. Đầu nhọn hướng lên khi trồng, đáy hướng xuống. Một lát tỏi cắt ngang để nấu ăn không tương đương một tép giống còn nguyên.","Find the clove base","Separate garlic cloves while preserving each base. Plant with the point upward and base downward. A kitchen slice cannot substitute for a complete planting clove."],
      ["Đừng nhầm hai loại khoai","Khoai tây là thân củ có mắt. Phần phình của khoai lang là rễ dự trữ. Để nhân khoai lang tại nhà, có thể nuôi chồi từ củ rồi lấy dây. Không áp cách tìm mắt khoai tây cho mọi loại củ.","Separate two kinds of potato","A potato is a tuber with eyes. Sweet potato enlarges a storage root. At home grow shoots from sweet potato roots and use slips. Potato eye selection does not apply to every storage organ."],
    ],
    steps: [
      ["Bày mẫu","Đặt các loại cạnh nhau khi còn nguyên.","Arrange","Compare intact specimens."],
      ["Tìm mầm","Xác định mắt hoặc đế tép.","Locate","Find buds or clove bases."],
      ["Chia riêng","Chọn thao tác theo từng cơ quan.","Divide","Match handling to the organ."],
    ],
    faqs: [
      ["Gừng có phải rễ thật?","Phần dùng làm giống là thân rễ biến đổi.","Is ginger a root?","The planting portion is a modified stem."],
      ["Tép bị mất đáy nên giữ không?","Ưu tiên tép nguyên vẹn.","Keep baseless cloves?","Favor intact cloves."],
    ],
    metrics: [
      ["Mẫu chính","Main examples","3","So trước khi cắt","Compare before cutting"],
      ["Tép nguyên","Whole clove","1","Một đơn vị trồng","One planting unit"],
    ],
    comparisonTable: {"headersVi":["Mẫu","Cơ quan","Dấu mốc"],"headersEn":["Sample","Organ","Landmark"],"rowsVi":[["Gừng","Thân rễ","Mắt"],["Tỏi","Thân hành","Đế tép"],["Khoai tây","Thân củ","Mắt"]],"rowsEn":[["Ginger","Rhizome","Bud"],["Garlic","Bulb","Clove base"],["Potato","Tuber","Eye"]]},
    related: ["uom-day-khoai-lang-tu-cu","uom-gung-tu-than-re","chon-phuong-phap-nhan-giong"],
    references: [sources[7], sources[13], sources[0]],
  }),
  guide({
    slug: "uom-day-khoai-lang-tu-cu",
    group: "ky-thuat-nhan-giong",
    title: ["Ươm dây khoai lang từ củ và chọn lúc cắt dây giống","Grow sweet potato slips and decide when to cut"],
    subtitle: ["Một củ có thể cho nhiều chồi khác tuổi.","One storage root can bear shoots of different ages."],
    summary: ["Chuẩn bị khay, theo dõi mầm và giữ dây mới cắt không bị héo.","Prepare the bed, track shoots and limit wilting after cutting."],
    answer: ["Đặt củ giống khỏe trong giá thể ấm, thoát nước và giữ ẩm. Sau khi chồi nhú, tăng sáng. Khi dây phát triển đủ dài, cắt phía trên mặt giá thể và chuyển ngay sang nơi trồng đã chuẩn bị.","Bed healthy roots in warm draining mix and maintain moisture. Supply light after emergence. Once shoots are long enough cut above the mix and move promptly to prepared planting space."],
    alt: ["Củ khoai lang mọc nhiều dây lá xanh trong khay","Sweet potato root with several leafy shoots in a tray"],
    tags: ["kitchen garden","sweet potato slips"],
    sections: [
      ["Chuẩn bị trước khi đặt củ","Chọn củ chắc, không có vùng thối và biết nguồn giống. Đại học Maryland mô tả cách bổ dọc củ, úp mặt cắt lên lớp cát thô hoặc giá thể rồi phủ thêm khoảng 5 cm. Dùng khay đủ sâu để có lớp lót và lớp phủ mà nước vẫn thoát.","Prepare the bed","Choose sound roots of known origin without rot. Maryland describes halving lengthwise, placing cut sides down on coarse sand or mix and covering with about 5 cm more. Allow room for both layers and drainage."],
      ["Đếm dây thay vì đếm củ","Khi mầm xuyên mặt, bỏ lớp che giữ ẩm nếu có và đưa ra sáng. Lập hai cột cho chồi mới nhú và dây đủ dài. Cùng một củ có thể có cả hai nhóm. Chồi ngắn tiếp tục dưỡng sau khi cắt dây lớn.","Count shoots rather than roots","Remove any humidity cover at emergence and provide light. Track emerging shoots separately from long slips. A single root can have both. Let shorter shoots develop after cutting larger ones."],
      ["Đo từ mặt khay","Mississippi State dùng mốc ngọn cao khoảng 23–33 cm và cắt cách mặt đất khoảng 2,5 cm trong quy trình của họ. Chuẩn bị sẵn chậu hoặc luống ẩm vì dây mới cắt chưa có bộ rễ riêng. Đây là mốc tham khảo, cần xét cả độ khỏe và thời tiết.","Measure from the bed","Mississippi State uses shoot tips about 23–33 cm high and cuts about 2.5 cm above the bed. Prepare moist pots or beds first because fresh cuttings lack independent roots. Treat measurements as references alongside vigor and weather."],
    ],
    steps: [
      ["Đặt củ","Ghi ngày và giống trên khay.","Bed","Mark date and variety."],
      ["So dây","Đo từng ngọn từ mặt khay.","Compare","Measure each shoot from the surface."],
      ["Cắt và trồng","Giữ dây khỏi nắng trong lúc chuyển.","Cut and plant","Shade slips in transit."],
    ],
    faqs: [
      ["Mọi dây cắt cùng ngày?","Chỉ lấy những dây đủ phát triển.","Cut all together?","Take only developed slips."],
      ["Có thể dưỡng trong chậu?","Có, theo dõi ẩm khi rễ chưa hình thành.","Can slips start in pots?","Yes, monitor moisture while roots form."],
    ],
    metrics: [
      ["Chiều cao mẫu","Example height","23–33 cm","Từ mặt khay","From bed"],
      ["Vị trí cắt","Cut height","≈2.5 cm","Trên mặt khay","Above bed"],
    ],
    comparisonTable: {"headersVi":["Giai đoạn","Dấu hiệu","Việc làm"],"headersEn":["Stage","Sign","Action"],"rowsVi":[["Đặt củ","Chưa nhú","Giữ ấm"],["Nhú chồi","Có lá","Tăng sáng"],["Dây lớn","Đủ dài","Cắt riêng"]],"rowsEn":[["Bedding","Dormant","Keep warm"],["Emergence","Leaves","Add light"],["Developed","Long enough","Cut separately"]]},
    related: ["phan-biet-than-re-tep-toi-cu-khoai","uom-gung-tu-than-re","luyen-cay-con-truoc-khi-trong"],
    references: [sources[10], sources[11]],
  }),
  guide({
    slug: "uom-ngon-dua-thom",
    group: "ky-thuat-nhan-giong",
    title: ["Ươm ngọn dứa từ quả mua về mà không vùi tim lá","Root a pineapple crown without burying the center"],
    subtitle: ["Giữ lõi chắc và bỏ hết phần thịt quả bám quanh.","Keep the firm core and remove fleshy fruit residue."],
    summary: ["Tách chồi ngọn, hong mặt cắt và theo dõi giai đoạn bén rễ trong chậu.","Separate the crown, dry the cut and follow rooting in a pot."],
    answer: ["Chọn ngọn dứa còn tim lá chắc. Gọt sạch thịt quả, bóc vài lá thấp để lộ chân ngọn, hong vài ngày rồi đặt trong giá thể thoát nước đến sát đáy lá.","Choose a firm pineapple crown. Remove fruit flesh and several lower leaves, air dry for a few days and insert in draining medium up to the leaf bases."],
    alt: ["Ngọn dứa trong chậu đất nung bên cạnh quả dứa","Pineapple crown in a clay pot beside a fruit"],
    tags: ["kitchen garden","pineapple crown"],
    sections: [
      ["Phân biệt lõi và thịt quả","Cắt bên dưới cụm lá để còn phần gốc cầm được. Gọt vòng ngoài mềm mọng, giữ phần lõi xơ nối với lá. Bóc dần lá thấp để nhìn thấy các điểm rễ có sẵn. Không gọt sâu đến mức làm mất phần chân này.","Distinguish core from flesh","Cut below the rosette to leave a manageable base. Trim juicy outer tissue while retaining the fibrous core attached to leaves. Peel lower leaves gradually to expose root initials. Avoid shaving away this base."],
      ["Ổn định ngọn trước khi tưới","Theo cách của Iowa State, hong mặt cắt vài ngày rồi đặt vào perlite, vermiculite hoặc cát thô. Chèn nhẹ xung quanh để ngọn không lắc. Nếu ngọn nặng, chọn chậu đáy rộng thay vì vùi sâu cả cụm lá.","Stabilize before watering","Iowa State describes drying for several days then rooting in perlite, vermiculite or coarse sand. Firm gently around the base. For a heavy crown choose a broad pot instead of burying foliage."],
      ["Rễ và quả là hai mốc riêng","Giữ sáng tán xạ và ẩm vừa. Mốc ra rễ tham khảo là 6–8 tuần. Khi rễ phát triển tốt, chuyển vào hỗn hợp thoát nước. Đừng lấy ngày bén rễ để hẹn ngày có quả, nhất là cây trồng trong nhà thiếu sáng.","Rooting differs from fruiting","Keep in bright indirect light and moderate moisture. Rooting may take 6–8 weeks. Transfer to draining mix after strong root development. Rooting cannot predict a fruit date, especially indoors with limited light."],
    ],
    steps: [
      ["Tách","Bỏ thịt và giữ lõi.","Separate","Trim flesh, retain core."],
      ["Hong","Để mặt cắt khô trước khi giâm.","Dry","Air dry the cut first."],
      ["Dưỡng","Kiểm tra độ ẩm trước khi tưới thêm.","Root","Check moisture before watering."],
    ],
    faqs: [
      ["Cần ngâm nước trước không?","Cách này đặt trực tiếp vào giá thể.","Soak first?","This method uses medium directly."],
      ["Ngọn bị nghiêng thì sao?","Chỉnh điểm tựa mà vẫn để tim lá thoáng.","Leaning crown?","Adjust support and keep the center exposed."],
    ],
    metrics: [
      ["Tuần ra rễ","Rooting weeks","6–8","Tham khảo","Estimate"],
      ["Ngọn mỗi chậu","Crowns per pot","1","Dễ theo dõi","For observation"],
    ],
    comparisonTable: {"headersVi":["Phần","Xử lý","Mục đích"],"headersEn":["Part","Action","Purpose"],"rowsVi":[["Thịt","Gọt","Bớt ẩm thừa"],["Lõi","Giữ","Đỡ ngọn"],["Lá thấp","Bóc vài lá","Lộ chân"]],"rowsEn":[["Flesh","Trim","Reduce excess moisture"],["Core","Keep","Support"],["Lower leaves","Peel a few","Expose base"]]},
    related: ["rau-thua-moc-lai-co-lam-giong","uom-gung-tu-than-re","chon-chau-cay-con-trong-nha"],
    references: [sources[0], sources[3]],
  }),
  guide({
    slug: "tach-goc-sa-trong-chau",
    group: "nhan-giong-tung-cay",
    title: ["Tách gốc sả trồng chậu hay ươm từ cây sả mua ở chợ?","Divide lemongrass or root a market stalk?"],
    subtitle: ["Kiểm tra phần đế trước khi chọn cách ươm.","Check the basal plate before choosing a method."],
    summary: ["So nhánh có rễ với cây đã được cắt gọn để bán.","Compare a rooted division with a trimmed kitchen stalk."],
    answer: ["Có bụi sả khỏe thì ưu tiên tách nhánh còn rễ. Nếu chỉ có cây sả mua về, chọn thân chắc và giữ được phần đế. Thân đã cắt mất đế khó ra rễ dù lá vẫn xanh.","Favor rooted divisions from healthy clumps. For store stalks choose firm ones with a retained basal plate. A stalk trimmed above its base may fail despite green leaves."],
    alt: ["Bụi sả và nhánh tách có rễ chùm","Lemongrass clump beside a division with fibrous roots"],
    tags: ["kitchen garden","lemongrass"],
    sections: [
      ["Nhìn từ đáy lên","Đặt các cây sả cùng chiều. So phần đáy nơi bẹ lá tụ lại. Cây chắc, đế nguyên và có rễ cũ đáng để thử trước. Cây chỉ còn đoạn bẹ trắng trơn do bị gọt cao nên xếp riêng. Đừng cắt thêm đáy để mọi cây dài bằng nhau.","Start at the bottom","Align stalks and compare where the leaf sheaths meet. Prioritize firm bases with old roots. Separate stalks trimmed down to smooth white sheaths. Avoid trimming bases just to equalize lengths."],
      ["Khi có bụi mẹ","Chọn nhánh ngoài dễ tiếp cận, gỡ nhẹ đất để thấy rễ đi cùng nhánh. Tách ở chỗ nối và giữ rễ. Đặt ngay vào chậu có lỗ, tưới cho giá thể ôm rễ rồi để ráo. Giữ nhánh ổn định khi di chuyển chậu.","With a mother clump","Choose an accessible outer shoot and ease soil away to trace its roots. Separate at the junction while retaining roots. Pot in a draining container, water to settle and drain. Steady the shoot when moving the pot."],
      ["Khi thân chưa có rễ","Đại học Wisconsin cho biết sả còn đế có thể ra rễ trong nước hoặc giá thể, thường trong 2–3 tuần nếu thành công. Với cốc nước, chỉ cho phần đáy tiếp xúc nước và kiểm tra gốc. Ghi riêng số ra rễ thay vì tính mọi thân đã cắm là cây đạt.","With a rootless stalk","Wisconsin Extension notes that intact bases may root in water or mix, often in 2–3 weeks if successful. In a cup let only the base contact water and inspect it. Count rooted stalks separately from attempted ones."],
    ],
    steps: [
      ["Phân nhóm","Tách nhánh có rễ và thân trần.","Sort","Separate rooted and bare stalks."],
      ["Đặt gốc","Cho nhánh có rễ vào chậu trước.","Place","Pot rooted sections first."],
      ["Đánh giá","Xem rễ mới và độ chắc của đế.","Assess","Check roots and basal firmness."],
    ],
    faqs: [
      ["Lá khô đầu là bỏ?","Xem cả đế và rễ trước khi loại.","Discard dry tips?","Inspect the base and roots first."],
      ["Gốc nhũn có trồng chung?","Tách khỏi nhóm khỏe.","Pot soft bases together?","Keep apart from healthy starts."],
    ],
    metrics: [
      ["Tuần theo dõi","Observation weeks","2–3","Thân còn đế","Intact stalks"],
      ["Nhóm ươm","Starting groups","2","Có và chưa có rễ","With and without roots"],
    ],
    comparisonTable: {"headersVi":["Gốc","Cách làm","Theo dõi"],"headersEn":["Base","Method","Check"],"rowsVi":[["Có rễ","Trồng","Độ vững"],["Đế nguyên","Ươm","Rễ mới"],["Mất đế","Tách","Không hẹn giao"]],"rowsEn":[["Rooted","Pot","Stability"],["Intact plate","Root","New roots"],["Missing plate","Separate","No promises"]]},
    related: ["rau-thua-moc-lai-co-lam-giong","trong-lai-goc-hanh-la","tach-bui-tach-cay-con"],
    references: [sources[2], sources[14]],
  }),
  guide({
    slug: "uom-gung-tu-than-re",
    group: "nhan-giong-tung-cay",
    title: ["Ươm gừng từ thân rễ và xử lý khi mãi chưa thấy mầm","Start ginger from rhizomes and check delayed shoots"],
    subtitle: ["Kiểm tra mắt gừng trước khi chia nhánh.","Inspect buds before dividing ginger."],
    summary: ["Chia theo mắt, hong mặt cắt và kiểm soát nước trong giai đoạn chờ.","Divide by buds, dry cut faces and manage moisture while waiting."],
    answer: ["Chọn thân rễ chắc, mỗi phần có khoảng 2–3 mắt khỏe. Hong vài ngày rồi đặt nằm ngang trong chậu thoát nước. Tưới dè dặt trước khi mọc vì gừng có thể mất 1–2 tháng mới nhú.","Choose firm pieces with about 2–3 healthy buds each. Dry cuts for a few days and lay horizontally in a draining pot. Water sparingly before emergence as shoots may take 1–2 months."],
    alt: ["Gừng nhú chồi xanh trong chậu rộng cạnh thân rễ tươi","Ginger sprout in a broad planter beside a fresh rhizome"],
    tags: ["kitchen garden","ginger rhizome"],
    sections: [
      ["Đừng chia theo số gam trước","Một nhánh có thể tập trung mắt ở một đầu. Đặt cả thân rễ lên bàn, tìm mắt nhô còn nguyên rồi chia sao cho mỗi mảnh có phần mô chắc đi kèm. Gừng mua làm thực phẩm có thể đã qua xử lý hạn chế nảy mầm, khó xác định chỉ bằng mắt.","Count buds before weighing","Buds may cluster toward one end. Examine the entire rhizome and leave firm storage tissue with each bud group. Grocery ginger may have received sprout suppression treatment that appearance cannot confirm."],
      ["Từ mặt cắt đến chậu","Để mặt cắt se trong chỗ thoáng vài ngày. Chọn chậu có chỗ cho thân rễ lan ngang và kiểm tra lỗ thoát. Theo cách ươm chậu của Iowa State, đặt ngang rồi phủ khoảng 5 cm giá thể. Ghi ngày và vị trí từng mảnh để khỏi đào nhầm.","From cut to pot","Let cuts dry in an airy place for a few days. Allow lateral space and check drainage. Iowa State describes laying pieces flat under about 5 cm of mix in containers. Map each piece and date to avoid unnecessary digging."],
      ["Khi mặt chậu vẫn trống","Kiểm tra độ ẩm dưới lớp mặt và nước trong đĩa hứng. Nếu chậu còn nặng ướt, dừng tưới thêm. Nếu giá thể không úng và chưa có dấu hiệu bất thường, tiếp tục theo dõi. Đừng mặc định mọi chậu chậm đều thiếu nước.","When the pot looks empty","Check moisture below the surface and water in the saucer. Pause if still heavy and wet. If the mix drains well and nothing suggests damage, keep watching. Slow emergence alone does not establish drought."],
    ],
    steps: [
      ["Chọn","Đếm mắt còn nguyên.","Choose","Count intact buds."],
      ["Hong","Chờ mặt cắt se.","Dry","Let cuts dry over."],
      ["Đặt","Đặt ngang và đánh dấu.","Plant","Lay flat and mark."],
    ],
    faqs: [
      ["Có cần nhổ lên mỗi tuần?","Không, xem ẩm và ghi ngày trước.","Dig weekly?","No, check moisture and dates first."],
      ["Mầm nhú là thu gừng được chưa?","Đó mới là bắt đầu giai đoạn sinh trưởng trên mặt đất.","Harvest at emergence?","Aboveground growth is only starting."],
    ],
    metrics: [
      ["Mắt mỗi mảnh","Buds per piece","2–3","Mốc tham khảo","Reference"],
      ["Tháng chờ","Months to emergence","1–2","Có thể thay đổi","Variable"],
    ],
    comparisonTable: {"headersVi":["Quan sát","Xem thêm","Làm gì"],"headersEn":["Observation","Check","Action"],"rowsVi":[["Mắt khỏe","Mặt cắt","Hong"],["Chậu ướt","Đĩa","Để ráo"],["Chưa mọc","Ngày đặt","Theo dõi"]],"rowsEn":[["Sound buds","Cuts","Dry"],["Wet pot","Saucer","Drain"],["No shoots","Date","Monitor"]]},
    related: ["phan-biet-than-re-tep-toi-cu-khoai","tach-goc-sa-trong-chau","chon-gia-the-giam-canh-thoat-nuoc"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "bam-ngon-hung-que-cay-giong",
    group: "cham-soc-cay-giong",
    title: ["Bấm ngọn húng quế ở đâu để cây con phân nhánh?","Where to pinch young basil for branching"],
    subtitle: ["Tìm cặp lá và chồi nách trước khi cắt.","Locate paired leaves and axillary buds before cutting."],
    summary: ["Giữ tán gọn cho chậu bán lá và biết lúc nào nên dừng.","Shape basil for leaf sales and know when to stop."],
    answer: ["Khi cây đã bén rễ và ra lá mới, bấm sát phía trên một cặp lá khỏe. Giữ nguyên hai chồi ở nách lá để chúng có cơ hội phát triển thành cành bên.","Once plants are established and producing leaves, pinch just above a healthy leaf pair. Leave both axillary buds intact so they can develop into side shoots."],
    alt: ["Chậu húng quế lá xanh và kéo nhỏ trên bàn","Green basil in a pot with small snips on the bench"],
    tags: ["kitchen garden","basil branching"],
    sections: [
      ["Đọc thân từ trên xuống","Dùng đầu ngón tay tách nhẹ lá ngọn rồi lần xuống điểm hai cuống lá gặp thân. Nhìn vào góc giữa cuống và thân để tìm mầm nhỏ. Nếu chưa thấy rõ, chọn đốt thấp hơn có lá khỏe hoặc đợi cây lớn thêm.","Read the stem from the top","Part the tip leaves gently and follow the stem down to where two leaf stalks meet it. Look for a tiny bud in each angle. If you cannot see them clearly, find a lower healthy pair or wait for more growth."],
      ["Chừa lá nuôi cành","Với cây còn nhỏ, chỉ lấy phần đọt mềm. Cắt ngay trên đốt đã chọn, tránh phạm vào chồi. Đánh dấu chậu và nhìn lại cùng vị trí khi cây ra đợt lá kế tiếp. Hai bên có thể lớn không đều.","Leave foliage behind","On a young plant, take only the tender tip. Cut just above the selected node without nicking the buds. Mark the pot and inspect the same spot during the next flush. The two sides may grow at different rates."],
      ["Tách chậu lấy lá và để hạt","Khi tán đã phủ đều miệng chậu theo mẫu bán, dừng bấm để cành mới lớn. Chỉ ngắt cụm hoa có thể khiến nách lá lại ra hoa. Muốn có lá non liên tục, gieo lứa kế tiếp và dành riêng cây cho ra hoa lấy hạt.","Separate leaf and seed pots","Once the canopy fills the pot to your display standard, let new branches grow. Removing flower clusters alone can lead to more flowers at the leaf axils. For a steady supply of young leaves, sow another batch and set aside separate plants to flower for seed."],
    ],
    steps: [
      ["Chọn cây","Ưu tiên chậu đang tăng trưởng, hoãn cây mới sang chậu còn rũ.","Choose a plant","Pick an actively growing pot and defer wilted transplants."],
      ["Bấm thử","Dùng kéo sạch cắt một ngọn rồi kiểm tra hai nách lá.","Try one tip","Use clean snips and check both leaf axils after the cut."],
      ["So tán","Đặt cạnh chậu cùng lứa chưa bấm để so độ phân cành.","Compare shape","Compare branching against an unpinched pot of the same age."],
    ],
    faqs: [
      ["Có cần bấm hằng tuần?","Xem độ đầy tán và sức cây trước mỗi lần quyết định.","Should I pinch weekly?","Judge canopy fullness and vigor before each cut."],
      ["Chỉ một chồi bật thì sao?","Kiểm tra chồi còn lại và chờ thêm trước khi cắt tiếp.","What if only one bud grows?","Inspect the other bud and wait before cutting again."],
    ],
    metrics: [
      ["Chồi nách","Axillary buds","2","Kiểm tra mỗi đốt chọn","Check at selected node"],
      ["Chậu đối chiếu","Comparison pot","1","Gợi ý theo dõi","Suggested comparison"],
    ],
    comparisonTable: {"headersVi":["Tình trạng","Mục tiêu","Thao tác"],"headersEn":["Condition","Goal","Action"],"rowsVi":[["Cây rũ","Hồi sức","Hoãn bấm"],["Ngọn vượt","Phân cành","Bấm trên đốt"],["Tán đủ rộng","Giữ dáng","Dừng bấm"]],"rowsEn":[["Wilted","Recovery","Wait"],["Tall tip","Branching","Pinch above node"],["Full canopy","Maintain shape","Stop pinching"]]},
    related: ["gia-von-chau-rau-gia-vi","chia-dot-uom-hung-que","giam-canh-hung-chanh"],
    references: [sources[4], sources[6], sources[5]],
  }),
  guide({
    slug: "trong-lai-goc-hanh-la",
    group: "cham-soc-cay-giong",
    title: ["Trồng lại gốc hành lá khi nào nên chuyển sang chậu?","When to move regrowing scallions into a pot"],
    subtitle: ["Dùng chiều dài lá mới để chọn ngày ra chậu.","Use new shoot length to time the move."],
    summary: ["Từ bát nước nông đến chậu thoát nước, theo dõi riêng từng gốc hành.","Follow individual scallion bases from a shallow bowl into a draining pot."],
    answer: ["Cho phần rễ chạm nước ở nơi ấm có nắng, thay nước hằng tuần. Khi lá mới dài khoảng 10–13 cm, chuyển sang chậu nếu muốn nuôi cây lâu hơn.","Keep the roots in shallow water in a warm sunny spot and refresh weekly. Move to a pot when new leaves reach about 10–13 cm for longer growth."],
    alt: ["Gốc hành ra lá trong bát cạnh chậu hành lớn","Scallions sprouting in a bowl beside a pot of taller onions"],
    tags: ["kitchen garden","green onions"],
    sections: [
      ["Chọn phần trắng còn rễ","Khi sơ chế, để riêng phần gốc trắng còn rễ và đáy nguyên vẹn. Xếp đứng trong bát để dễ quan sát tâm lá. Châm vừa ngập rễ, đánh dấu mực nước và kiểm tra lại khi nắng làm nước bốc hơi nhanh.","Keep the rooted white base","When preparing scallions, save the white bases with roots and intact basal plates. Stand them upright in a bowl so the center is visible. Add just enough water to cover roots, mark the level and check again during rapid evaporation in sunny weather."],
      ["Đo phần mọc thêm","Lá mới có thể xuất hiện trong 1–2 tuần. Chụp ngang bát lúc bắt đầu để nhớ chiều cao vết cắt. Nếu cùng bát có gốc đã vươn dài và gốc chỉ nhú xanh, chuyển từng cây theo sức mọc, tránh gom theo ngày.","Measure new growth","New shoots may appear in 1–2 weeks. Take a side photo at the start to record the cut height. If one base has long leaves while another is just showing green, move each as it grows instead of transplanting the entire bowl by date."],
      ["Đổi môi trường nuôi","Nước thường giúp quan sát rễ nhưng nguồn dinh dưỡng sẵn có sẽ cạn dần. Chuẩn bị chậu có lỗ đáy và giá thể đã làm ẩm. Trải rễ vào hốc, giữ tâm lá phía trên mặt, tưới nhẹ và để nước thừa thoát hết.","Switch growing media","Plain water makes roots easy to inspect, but nutrient reserves eventually run down. Prepare a pot with drainage holes and moistened mix. Spread roots into a hole, keep the leaf center above the surface, water gently and allow excess water to drain."],
    ],
    steps: [
      ["Đặt bát","Chọn chỗ ấm có nắng, giữ thân trắng đứng vững.","Position the bowl","Choose a warm sunny place and support the white bases upright."],
      ["Thay nước","Thay mỗi tuần, kiểm tra sớm nếu nước đục.","Refresh water","Change weekly and inspect sooner if cloudy."],
      ["Theo dõi sau trồng","Kiểm tra ẩm giá thể và lá giữa trước lần tưới sau.","Monitor after planting","Check mix moisture and the center leaf before watering again."],
    ],
    faqs: [
      ["Có tính phần trắng khi đo?","Chỉ tính phần lá mới mọc thêm từ vết cắt.","Does the white base count?","Measure only new growth beyond the cut."],
      ["Có thể để mãi trong nước?","Có thể thu lá một thời gian nhưng cây sẽ thiếu dinh dưỡng nếu chỉ dùng nước thường.","Can I keep them in water indefinitely?","You can harvest for a while, but plain water eventually leaves plants short of nutrients."],
    ],
    metrics: [
      ["Tuần chờ lá","Weeks to shoots","1–2","Có thể thay đổi","Timing varies"],
      ["Lá mới (cm)","New shoots (cm)","10–13","Mốc chuyển gần đúng","Approximate transfer guide"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Vị trí","Việc làm"],"headersEn":["Sign","Location","Action"],"rowsVi":[["Rễ lộ","Bát","Châm nước"],["Lá đủ dài","Bát","Ra chậu"],["Đĩa đọng nước","Chậu","Đổ nước thừa"]],"rowsEn":[["Exposed roots","Bowl","Top up"],["Long shoots","Bowl","Pot up"],["Standing water","Pot saucer","Empty saucer"]]},
    related: ["rau-thua-moc-lai-co-lam-giong","tach-goc-sa-trong-chau","chon-chau-cay-con-trong-nha"],
    references: [sources[0], sources[12], sources[14]],
  }),
  guide({
    slug: "gia-von-chau-rau-gia-vi",
    group: "kinh-doanh-cay-giong",
    title: ["Tính giá vốn chậu rau gia vị khi còn hàng tồn","Costing herb pots when some remain unsold"],
    subtitle: ["Chọn đúng mẫu số cho từng quyết định.","Choose the right denominator for each decision."],
    summary: ["So chi phí trên chậu đạt với giá cần thu nếu chỉ bán một phần lô.","Compare cost per saleable pot with the price needed when only part of a batch sells."],
    answer: ["Trong ví dụ giả định, chi phí sản xuất là 15.000 đồng mỗi chậu đạt. Nếu chỉ bán 21 chậu trong kỳ, cần thu 22.000 đồng mỗi chậu để bù cả lô và bao gói.","In this hypothetical batch, production costs VND 15,000 per saleable pot. Selling only 21 this period requires VND 22,000 each to cover the batch and packaging."],
    alt: ["Chậu rau thơm cạnh sổ ghi chi phí và bút chì","Herb pots beside a cost notebook and pencil"],
    tags: ["kitchen garden","herb pot costs"],
    sections: [
      ["Lập phiếu cho một lô","Ví dụ giả định một lứa 30 chậu, đơn vị đồng. Cây giống 90.000, giá thể 60.000, chậu và nhãn 90.000. Tính cả 3 giờ công nhà theo mức 40.000 mỗi giờ và 60.000 phân bổ cho kệ, điện nước. Tổng chi phí sản xuất là 420.000.","Build a batch record","Assume a single batch of 30 pots, in VND. Plants cost 90,000, mix 60,000 and pots with labels 90,000. Include 3 hours of family labor valued at 40,000 per hour and 60,000 allocated for bench space and utilities. Production totals 420,000."],
      ["Đếm chậu đạt trước khi đếm đơn","Cuối lứa có 28 chậu đạt quy cách, nên mỗi chậu gánh 15.000 đồng kể cả hao hụt. Đến ngày chốt chỉ bán 21 chậu, còn 7 chậu. Nếu muốn thu hồi cả lô ngay kỳ này, chia 420.000 cho số đã bán rồi cộng 2.000 tiền gói mỗi chậu bán ra.","Count saleable pots before orders","At grading, 28 pots qualify, carrying 15,000 VND each including losses. By the cutoff, 21 have sold and 7 remain. To recover the whole batch this period, divide 420,000 by units sold and add 2,000 for packaging per sold pot."],
      ["Đọc bảng như một kịch bản","Bảng dùng đồng mỗi chậu và giả định các chậu còn lại chưa tạo doanh thu trong kỳ. Chúng vẫn có thể bán sau. Ghi riêng chi phí giữ cây và khoản thu sau ngày chốt. Ví dụ chưa tính thuế, phí sàn, giao hàng hay lợi nhuận mục tiêu.","Read the scenarios","The table uses VND per pot and assumes remaining inventory generates no revenue this period. It may still sell later. Record subsequent holding costs and sales separately. This illustration excludes taxes, platform fees, delivery and any target profit."],
    ],
    steps: [
      ["Chốt kỳ","Ghi ngày bắt đầu lứa và ngày đối chiếu doanh thu.","Set the period","Record the batch start and sales cutoff dates."],
      ["Phân loại","Tách khoản chi cả lô khỏi khoản chỉ phát sinh khi bán.","Sort costs","Separate batch costs from charges triggered by sales."],
      ["Thử lại","Thay số bán dự kiến bằng số thực và tính lại mức cần thu.","Recalculate","Replace expected sales with actual units and recalculate."],
    ],
    faqs: [
      ["Đây có phải giá thị trường?","Không. Mọi khoản đều là giả định để tập tính.","Are these market prices?","No. All figures are illustrative inputs."],
      ["Chậu tồn có mất hết giá trị?","Không. Mức thu hồi trong kỳ không định giá hàng tồn.","Is unsold stock worthless?","No. Period recovery does not determine inventory value."],
    ],
    metrics: [
      ["Chậu ươm","Pots started","30","Lô giả định","Example batch"],
      ["Chậu đạt","Saleable pots","28","Sau phân loại","After grading"],
    ],
    comparisonTable: {"headersVi":["Chậu bán","Chia chi phí lô","Cộng gói"],"headersEn":["Pots sold","Batch share","With packaging"],"rowsVi":[["21","20.000","22.000"],["24","17.500","19.500"],["28","15.000","17.000"]],"rowsEn":[["21","20,000","22,000"],["24","17,500","19,500"],["28","15,000","17,000"]]},
    related: ["bam-ngon-hung-que-cay-giong","chia-dot-uom-hung-que","chi-phi-cho-ke-uom"],
    references: [sources[8], sources[9]],
  }),
  guide({
    slug: "chia-dot-uom-hung-que",
    group: "kinh-doanh-cay-giong",
    title: ["Chia đợt ươm húng quế để kệ không quá tải","Staggering basil sowings to avoid overcrowded benches"],
    subtitle: ["Tính cả những tuần các lứa nằm chung kệ.","Count the weeks when batches overlap."],
    summary: ["Lập lịch ngược từ ngày bán và thử tình huống khách nhận cây muộn.","Work back from pickup dates and test a late collection."],
    answer: ["Nếu gieo 12 chậu mỗi 2 tuần và nuôi 5 tuần, có lúc phải dành chỗ cho 36 chậu. Đây là lịch giả định để thử sức chứa, cần điều chỉnh theo tốc độ lớn thực tế.","Sowing 12 pots every 2 weeks with a 5-week cycle can require space for 36 pots. This sample capacity plan needs adjusting to actual growth."],
    alt: ["Ba chậu húng quế từ cây mầm đến cây nhiều lá","Three basil pots ranging from seedlings to leafy plants"],
    tags: ["kitchen garden","succession sowing"],
    sections: [
      ["Từ ngày giao tính ngược","Utah State gợi ý gieo cách 2 tuần để cây không đồng loạt ra hoa và nêu khoảng 4–6 tuần để có cây đem trồng. Chậu bán lá có thể cần thêm thời gian. Hãy đo từ lúc gieo tới lúc tán đạt mẫu bán, tính cả thời gian nảy mầm.","Work back from delivery","Utah State suggests sowing every 2 weeks to spread out flowering and gives 4–6 weeks for transplant production. Retail herb pots may take longer. Measure from sowing until the canopy meets your sales standard, including germination in that interval."],
      ["Vẽ lịch theo tuần","Giả sử gieo thẳng mỗi lứa 12 chậu vào đầu tuần 1, 3 và 5. Với chu kỳ giả định 5 tuần, dự kiến giao đầu tuần 6, 8 và 10. Trong tuần 5 cả ba lứa cùng nằm trên kệ, cần 36 vị trí nếu mỗi chậu chiếm một ô.","Draw a weekly schedule","Assume direct sowing into 12 pots per batch at the start of weeks 1, 3 and 5. A sample cycle of 5 weeks gives pickups at the start of weeks 6, 8 and 10. During week 5 all batches overlap, requiring 36 spaces at one slot per pot."],
      ["Thử một lần giao trễ","Nếu định gieo tiếp 12 chậu vào tuần 7 nhưng lứa đầu chưa rời vườn, nhu cầu tăng lên 48 chỗ. Trước khi gieo, kiểm tra số chậu còn giữ và khoảng cách cần cho tán lớn. Giảm lứa mới hoặc lùi ngày nếu thiếu chỗ.","Test a late pickup","If you plan another 12 pots in week 7 while the first batch still awaits pickup, demand climbs to 48 spaces. Before sowing, count held pots and allow for mature canopy spacing. Reduce the new batch or delay sowing if space is tight."],
    ],
    steps: [
      ["Chốt mẫu","Ghi cỡ chậu và độ phủ lá khách cần.","Define the product","Record pot size and requested leaf coverage."],
      ["Đánh dấu kệ","Gắn mã lứa và tuần giao dự kiến cho từng nhóm.","Label the bench","Mark each group with a batch code and pickup week."],
      ["Cập nhật lịch","Ghi tuần thực đạt mẫu và ngày chậu rời kệ.","Update dates","Log when pots meet grade and when they actually leave."],
    ],
    faqs: [
      ["Chậu đạt nhưng chưa giao tính sao?","Vẫn tính chỗ cho đến khi chuyển đi.","Do ready pots awaiting pickup count?","Keep them in the space budget until moved."],
      ["Có cam kết ngày giao theo bảng?","Chỉ xác nhận sau khi đối chiếu sức cây và lịch nhận.","Can I promise these dates?","Confirm only after checking growth and pickup arrangements."],
    ],
    metrics: [
      ["Chậu mỗi lứa","Pots per batch","12","Giả định","Assumption"],
      ["Chỗ cần trên kệ","Bench spaces","36","Khi ba lứa cùng kệ","With three overlapping batches"],
    ],
    comparisonTable: {"headersVi":["Lứa","Tuần gieo","Tuần giao dự kiến"],"headersEn":["Batch","Sowing week","Planned pickup week"],"rowsVi":[["A","1","6"],["B","3","8"],["C","5","10"]],"rowsEn":[["A","1","6"],["B","3","8"],["C","5","10"]]},
    related: ["bam-ngon-hung-que-cay-giong","gia-von-chau-rau-gia-vi","tinh-so-hat-can-mua"],
    references: [sources[5], sources[8], sources[15]],
  }),
];
