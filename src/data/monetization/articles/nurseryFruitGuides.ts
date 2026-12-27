import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "Tropical and Subtropical Fruit Propagation (HS1349, revised June 2026)",
    "source": "UF/IFAS Extension",
    "url": "https://edis.ifas.ufl.edu/publication/HS1349/pdf"
  },
  {
    "title": "How to Propagate Shrubs by Layering",
    "source": "Iowa State University Extension and Outreach",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-shrubs-layering"
  },
  {
    "title": "Mango Growing in the Florida Home Landscape",
    "source": "UF/IFAS Extension",
    "url": "https://edis.ifas.ufl.edu/publication/MG216/pdf"
  },
  {
    "title": "Lychee Growing in the Florida Home Landscape",
    "source": "UF/IFAS Extension",
    "url": "https://ask.ifas.ufl.edu/publication/MG051.pdf"
  },
  {
    "title": "Remove tree suckers early to protect growth",
    "source": "Kansas State University Extension",
    "url": "https://extension.k-state.edu/news-and-publications/news/stories/2026/05/horticulture-tree-sucker-growth.html",
    "publishedDate": "2026-05-07"
  },
  {
    "title": "Planting and transplanting trees and shrubs",
    "source": "University of Minnesota Extension",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/planting-and-transplanting-trees-and-shrubs"
  },
  {
    "title": "Enterprise Budgeting",
    "source": "University of Maryland Extension",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting"
  },
  {
    "title": "Growing apples in the home garden",
    "source": "University of Minnesota Extension",
    "url": "https://extension.umn.edu/fruit/growing-apples"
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

export const NURSERY_FRUIT_GUIDES: ArticleFullContent[] = [
  guide({
    slug: "chon-goc-ghep-cay-an-qua",
    group: "bat-dau-vuon-uom",
    title: ["Chọn gốc ghép cây ăn quả từ rễ đến vị trí đặt cành","Choosing fruit rootstocks from the roots up"],
    subtitle: ["Cây cao nhất lô chưa chắc ghép thuận tay nhất.","The tallest seedling may be awkward to graft."],
    summary: ["Kiểm tra nguồn giống, bầu rễ và đoạn thân sẽ ghép trước khi lấy cành từ cây mẹ.","Check identity, the root ball and the grafting site before collecting scions."],
    answer: ["Chọn tổ hợp gốc và giống đã có căn cứ tương hợp. Trong lô phù hợp, ưu tiên cây khỏe, bầu rễ không quấn dày và thân có đoạn thẳng gần bằng đường kính cành ghép.","Start with a documented compatible combination. Within that lot favor healthy plants without dense circling roots and a straight section close to the scion diameter."],
    alt: ["Hai cây gốc ghép non trong bầu đen","Two young rootstocks in black nursery pots"],
    tags: ["fruit propagation","rootstock"],
    sections: [
      ["Chọn tổ hợp rồi mới chọn cây","Gốc cung cấp bộ rễ, cành ghép tạo phần tán mang giống mong muốn. Gốc có thể ảnh hưởng đến kích thước cây, như ở táo. Không suy từ một gốc táo lùn rằng mọi cây ăn quả trồng trong bầu nhỏ sẽ lùn. Khi mua gốc, hỏi rõ nguồn hạt, giống định ghép và kinh nghiệm tại điều kiện đất tương tự.","Choose the pairing first","The stock supplies roots and the scion forms the desired canopy. Rootstocks can affect size, as in apples. A dwarfing apple stock does not imply that a small bag will dwarf every fruit tree. Ask about seed origin, intended cultivar and experience in comparable soil."],
      ["Xem phần nằm trong bầu","Một cây có lá xanh vẫn có thể đã ở bầu quá lâu. Đỡ đáy và nhẹ nhàng kiểm tra bầu mẫu nếu có thể. Phân biệt vài đầu rễ ở lỗ thoát với cả lớp rễ lớn chạy vòng thành chậu. Tách cây cần xử lý rễ khỏi nhóm ghép trong ngày để tránh hai lần gây xáo trộn cùng lúc.","Look inside the pot","A leafy plant may have waited too long. Support the base and gently inspect a sample plug where possible. A few tips through drain holes differ from thick roots circling the wall. Set aside plants needing root work to avoid combining two disturbances."],
      ["Đo đúng nơi sẽ nối","Hai thân bằng nhau ở sát đất có thể rất khác nhau ở phía trên. Đặt cành mẫu cạnh đoạn thân trơn, tránh vị trí phân nhánh. Trong hướng dẫn cây nhiệt đới của UF/IFAS, cỡ bút chì là mốc dễ hình dung khi tập ghép nêm hay ghép bên. Mục tiêu thực sự là cho hai lớp sinh gỗ tiếp xúc.","Measure at the join","Stems matching at soil level may differ higher up. Hold a sample beside a smooth section away from forks. UF/IFAS uses pencil thickness as a practical reference for tropical cleft and veneer grafts. The aim is contact between cambial layers."],
    ],
    steps: [
      ["Lọc nguồn","Ghi tên gốc, giống ghép dự kiến và mã lô.","Verify origin","Record stock, intended cultivar and lot."],
      ["Kiểm bầu","Loại khỏi ca ghép các cây lung lay hoặc rễ quấn dày.","Inspect roots","Hold back unstable or severely root-bound plants."],
      ["Ghép cặp","Xếp theo cỡ tại điểm nối rồi mới thu cành.","Pair","Sort by diameter at the join before collecting wood."],
    ],
    faqs: [
      ["Có chọn theo chiều cao?","Chiều cao không cho biết độ khớp tại vết ghép.","Select by height?","Height cannot predict fit at the join."],
      ["Cùng cỡ là ghép được?","Vẫn phải xác minh tính tương hợp của hai giống.","Does equal size guarantee success?","Compatibility still needs verification."],
    ],
    metrics: [
      ["Thành phần","Partners","2","Gốc và cành","Stock and scion"],
      ["Điểm đo","Measurement site","1","Ngay nơi nối","At the intended join"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Quan sát","Quyết định"],"headersEn":["Site","Observation","Decision"],"rowsVi":[["Rễ","Quấn dày","Tách dưỡng"],["Thân","Thẳng và khỏe","Đo cỡ"],["Nhãn","Thiếu nguồn","Xác minh"]],"rowsEn":[["Roots","Dense coils","Hold"],["Stem","Straight and healthy","Measure"],["Label","Origin missing","Verify"]]},
    related: ["chon-canh-ghep-mat-ngu","ghep-nem-cay-an-qua","chon-phuong-phap-nhan-giong"],
    references: [sources[0], sources[5], sources[7]],
  }),
  guide({
    slug: "chon-canh-ghep-mat-ngu",
    group: "bat-dau-vuon-uom",
    title: ["Chọn cành ghép có mắt căng và giữ đúng chiều từ lúc cắt","Select scions with swelling buds and keep their orientation"],
    subtitle: ["Chuẩn bị nhãn trước khi cầm kéo.","Prepare labels before picking up the shears."],
    summary: ["Chọn đoạn cành phù hợp, tránh lẫn giống và giảm mất nước khi chuyển sang bàn ghép.","Choose suitable wood, keep cultivars separate and limit drying on the way to the bench."],
    answer: ["Với cách ghép nêm và ghép bên cho cây nhiệt đới, chọn cành khỏe có mắt căng chưa bung. Ghi rõ đầu gốc, cho cành vào túi ngay và chỉ mở từng lô khi đã sẵn sàng ghép.","For tropical cleft and veneer grafting select healthy wood with swollen unopened buds. Mark the basal end, bag promptly and open each lot only when ready."],
    alt: ["Cành có mắt chưa bung đặt trên khăn cạnh kéo cắt","Scions with closed buds on cloth beside pruning shears"],
    tags: ["fruit propagation","scion wood"],
    sections: [
      ["Đọc mắt thay vì nhìn màu vỏ","Nhìn nghiêng để phân biệt mắt đang căng với đợt lá non đã xòe. Chọn đoạn có mô nguyên vẹn, không dập và không khô đầu. Nếu chỉ có đọt quá mềm, lùi buổi ghép dễ hơn cố tạo mặt cắt phẳng trên mô dễ bẹp.","Read buds rather than bark color","Look from the side to distinguish swelling buds from an open flush. Choose intact wood without bruises or dry tips. If only soft shoots are available, postponing is easier than trying to plane fragile tissue."],
      ["Cắt theo lô nhỏ","UF/IFAS gợi ý đoạn dài khoảng 8–10 cm, cỡ bút chì trong quy trình này. Đó là chiều dài đoạn cành, không phải chiều dài vết vát. Chuẩn bị túi theo từng cây mẹ, đánh dấu phía gốc trên nhãn và xếp các đoạn cùng chiều. Giữ túi tránh nắng khi di chuyển.","Collect small lots","UF/IFAS suggests roughly 8–10 cm of pencil-thick wood for this method. That describes the scion, not the bevel. Prepare a bag per mother tree, mark the basal direction on its label and align the pieces. Keep bags out of direct sun in transit."],
      ["Bàn ghép chỉ mở một giống","Làm xong một túi, kiểm tra số cành còn lại rồi đối chiếu nhãn trước khi mở túi kế. Nếu rơi nhãn và không thể xác minh bằng sổ, tách riêng cả nhóm. Khi cắt bỏ lá để giảm mất nước, tránh làm tổn thương mắt ở nách lá.","Open one cultivar at a time","Finish a bag, count unused pieces and match labels before opening the next. If identity cannot be recovered from records, isolate the group. When removing leaves to reduce water loss, protect the buds in the leaf axils."],
    ],
    steps: [
      ["Đặt túi","Ghi mã cây mẹ và ngày lấy cành.","Prepare bags","Enter mother tree ID and collection date."],
      ["Chọn đoạn","So đường kính với gốc và xem từng mắt.","Select wood","Match diameter and check individual buds."],
      ["Bàn giao","Giữ cùng chiều và kiểm tra độ căng trước khi vát.","Transfer","Maintain orientation and check firmness before beveling."],
    ],
    faqs: [
      ["Mắt đã bung có dùng được?","Với cách này ưu tiên mắt chưa mở để dễ thao tác.","Use open buds?","For this method unopened buds are easier to handle."],
      ["Có một hạn bảo quản chung?","Không. Thu sát giờ ghép nếu chưa có quy trình riêng cho giống.","Universal storage limit?","No. Collect near grafting time without a cultivar-specific protocol."],
    ],
    metrics: [
      ["Cành tham khảo","Example scion","8–10 cm","Chiều dài toàn đoạn","Full length"],
      ["Giống đang mở","Open cultivar lots","1","Mỗi lượt","At a time"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Rủi ro","Xử lý"],"headersEn":["Sign","Risk","Action"],"rowsVi":[["Đọt mềm","Dập mô","Chờ"],["Mắt căng","Dễ va chạm","Bảo vệ"],["Mất nhãn","Lẫn giống","Tách riêng"]],"rowsEn":[["Soft tip","Bruising","Wait"],["Swollen bud","Impact","Protect"],["Lost tag","Mix-up","Isolate"]]},
    related: ["chon-goc-ghep-cay-an-qua","ghep-xoai-ben-than","chon-cham-cay-me-lay-hom"],
    references: [sources[0], sources[2]],
  }),
  guide({
    slug: "ghep-nem-cay-an-qua",
    group: "ky-thuat-nhan-giong",
    title: ["Ghép nêm cây ăn quả non sao cho hai mặt cắt áp sát","Cleft grafting young fruit trees for a close fit"],
    subtitle: ["Thử trên cành bỏ trước khi ghép cây có giá trị.","Practice on prunings before working on valuable plants."],
    summary: ["Tạo nêm, kiểm tra tầng sinh gỗ và quấn mối ghép mà không đẩy lệch cành.","Shape a wedge, align the cambium and wrap without shifting the scion."],
    answer: ["Với gốc non cùng cỡ cành ghép, tạo khe ở giữa gốc rồi đặt phần nêm vào sao cho lớp ngay dưới vỏ hai bên tiếp xúc. Cố định ngay và dưỡng nơi râm, ẩm, tránh gió.","On a young stock matching the scion, make a central split and fit the wedge so the layers just beneath the bark touch. Secure promptly and protect in humid shade out of the wind."],
    alt: ["Cành ghép thẳng đứng trên gốc quấn băng","An upright scion on a wrapped stock"],
    tags: ["fruit propagation","cleft graft"],
    sections: [
      ["Vì sao giữa lõi chưa chắc đúng?","Tầng sinh gỗ nằm giữa vỏ và gỗ. Nếu vỏ hai cành dày khác nhau, nhìn từ ngoài thấy mép vỏ bằng nhau chưa đủ. Quan sát mặt cắt để nhận vị trí tiếp giáp. Với người mới, đổi sang cặp cùng cỡ thường dễ hơn cố chèn nêm nhỏ vào gốc lớn.","Why centering can mislead","Cambium lies between bark and wood. With different bark thicknesses, flush outer surfaces can mislead. Inspect the cut ends to locate the boundary. Beginners can often switch to matching material instead of fitting a small wedge into a large stock."],
      ["Tạo khe theo nêm","Quy trình UF/IFAS cho gốc cỡ bút chì dùng khe sâu khoảng 13 mm. Trên cành tập, vát hai mặt phẳng hội tụ về chân nêm. Nếu nêm chạm đáy mà vai vẫn hở, sửa lại độ khớp thay vì siết băng để ép kín. Cố định vật liệu trên mặt làm việc chắc, giữ tay khỏi đường dao.","Match split and wedge","UF/IFAS uses a split about 13 mm deep for pencil-sized material. Practice two flat faces converging toward the base. If the wedge bottoms out with a gap at the shoulder, correct the fit instead of tightening tape. Stabilize the work on a firm surface and keep hands clear of the blade path."],
      ["Quấn mà không xoay","Giữ cành đúng chiều, cố định điểm nối bằng băng ghép rồi nhìn lại từ hai phía. Nếu cành xoay theo vòng băng, dừng và đặt lại. Chuyển vào chỗ có mái che. Mắt nhú là lúc cần xem băng có cản lá, chưa phải tín hiệu để thử bẻ mối nối.","Wrap without twisting","Maintain orientation, secure with grafting tape and inspect from both sides. If the tape rotates the scion, pause and reseat it. Move under shelter. Emerging buds call for checking clearance, not flexing the join."],
    ],
    steps: [
      ["Tập vát","Dùng cành bỏ có cùng cỡ để thử độ phẳng.","Practice","Try flat cuts on discarded wood of similar size."],
      ["Đặt nêm","Áp hai mặt, kiểm tra đường tiếp xúc sát vỏ.","Fit","Seat the faces and inspect contact near the bark."],
      ["Giữ yên","Quấn cố định, ghi ngày và tránh gió.","Stabilize","Wrap, date and protect from wind."],
    ],
    faqs: [
      ["Mặt vát bị xơ?","Tạo mặt mới nếu còn đủ chiều dài, đổi cành nếu không.","Ragged face?","Recut if length permits, otherwise replace."],
      ["Tháo băng khi thấy lá?","Chờ mối nối chắc và kiểm tra băng có siết hay không.","Unwrap at first leaf?","Wait for a firm union and monitor constriction."],
    ],
    metrics: [
      ["Khe mẫu","Example split","≈13 mm","Gốc non cỡ bút chì","Pencil-sized stock"],
      ["Mặt nêm","Wedge faces","2","Phẳng và khít","Flat and close"],
    ],
    comparisonTable: {"headersVi":["Lỗi","Dấu hiệu","Cách sửa"],"headersEn":["Fault","Sign","Correction"],"rowsVi":[["Vát cong","Hở giữa","Vát lại"],["Lệch","Mép không khớp","Đặt lại"],["Xoay","Mắt đổi hướng","Giữ khi quấn"]],"rowsEn":[["Curved bevel","Middle gap","Recut"],["Offset","Missed contact","Reseat"],["Twist","Bud rotates","Steady while wrapping"]]},
    related: ["chon-canh-ghep-mat-ngu","ghep-xoai-ben-than","choi-duoi-moi-ghep"],
    references: [sources[0], sources[2]],
  }),
  guide({
    slug: "bo-bau-chiet-canh",
    group: "ky-thuat-nhan-giong",
    title: ["Bó bầu chiết cành sao cho rêu đủ ẩm và dễ xem rễ","Wrap an air layer to retain moisture and reveal roots"],
    subtitle: ["Một mép rêu hở có thể làm cả bầu mất ẩm.","An exposed moss edge can wick moisture away."],
    summary: ["Chọn vị trí khoanh vỏ, bọc rêu kín và kiểm tra bầu mà không kéo đứt rễ non.","Choose a girdling site, enclose damp moss and inspect without tearing tender roots."],
    answer: ["Với cây thân gỗ phù hợp, khoanh bỏ vỏ và lớp mô mềm còn sót, ôm rêu ẩm quanh vùng khoanh rồi buộc kín hai đầu. Đợi rễ lan trong rêu trước khi cắt.","On suitable woody plants remove a bark ring and residual soft cambium, surround with moist moss and close both ends. Wait for roots to spread through the moss before cutting."],
    alt: ["Bầu rêu bọc màng trong trên cành còn gắn với cây","Moss enclosed in clear film on an attached branch"],
    tags: ["fruit propagation","air layering"],
    sections: [
      ["Giữ cành sống trong lúc tạo rễ","Khác với giâm cành, phần ngọn vẫn gắn trên cây mẹ. Khoanh vỏ làm gián đoạn đường vận chuyển đường xuống dưới. Rễ thường xuất hiện gần mép trên vùng khoanh, về phía ngọn. Nếu bầu tụt xuống thấp, nơi cần ẩm nhất lại nằm ngoài rêu.","Keep the shoot attached","Unlike a cutting, the tip remains on the parent. Girdling interrupts downward sugar movement. Roots generally emerge near the upper edge toward the tip. A slipping wrap can leave this critical edge outside the moss."],
      ["Bọc từ mép trên xuống","Chọn đoạn khỏe trong tầm với, không thao tác trên cao khi thiếu điểm tựa. Với phương pháp khoanh vòng, bóc dải vỏ và gạt nhẹ mô mềm còn lại để hạn chế liền vỏ. Tránh khoét sâu vào gỗ. Vắt rêu sphagnum ẩm cho hết nước tự chảy rồi bao cả vùng khoanh.","Cover the upper edge first","Choose a healthy section within easy reach and avoid unsupported overhead work. For ring layering, remove the strip and gently clear residual cambium to limit bridging. Avoid gouging wood. Squeeze wet sphagnum until it stops dripping and cover the entire ring."],
      ["Kiểm tra không tháo cả bầu","Gấp các sợi rêu vào trong trước khi buộc. Nếu rêu khô, mở đầu trên vừa đủ để bổ sung nước rồi đóng lại. Hơi nước bám màng không cho biết rễ đã dài đến đâu. Xem nhiều mặt của bầu, nhất là phía hướng về ngọn, thay vì kéo thử.","Inspect without unwrapping","Tuck loose strands inside before tying. If dry, open the top just enough to moisten and reseal. Condensation cannot show root development. Inspect several sides, particularly toward the tip, without tugging."],
    ],
    steps: [
      ["Chọn cành","Xác minh loài phù hợp và chọn cành chịu được sức nặng bầu.","Select","Verify suitability and choose a branch supporting the wrap."],
      ["Bọc kín","Ôm rêu quanh vết khoanh và buộc cả hai đầu màng.","Enclose","Fit moss over the ring and secure both ends."],
      ["Theo dõi","Ghi ngày, độ ẩm và vùng rễ nhìn thấy.","Track","Record date, moisture and visible root coverage."],
    ],
    faqs: [
      ["Lá vẫn xanh nghĩa là có rễ?","Cành vẫn nhận nước từ cây mẹ nên cần nhìn rễ.","Do green leaves prove rooting?","The parent still supplies water, so inspect roots."],
      ["Bao lâu cắt?","Có thể từ nhiều tuần đến vài tháng tùy loài, quyết định theo rễ.","When to cut?","Weeks to months depending on species. Judge by roots."],
    ],
    metrics: [
      ["Đầu buộc","Closures","2","Trên và dưới","Top and bottom"],
      ["Vùng ưu tiên","Priority zone","1","Mép hướng ngọn","Tipward edge"],
    ],
    comparisonTable: {"headersVi":["Quan sát","Kiểm tra","Xử lý"],"headersEn":["Observation","Check","Action"],"rowsVi":[["Rêu lòi","Mép buộc","Gấp vào"],["Bầu trượt","Mép trên","Đặt lại"],["Ít rễ","Các mặt khác","Chờ"]],"rowsEn":[["Stray moss","Seal","Tuck in"],["Slipping","Upper edge","Reposition"],["Few roots","Other sides","Wait"]]},
    related: ["chiet-canh-vai","duong-canh-chiet-sau-khi-cat","chiet-canh-oi-le-bonsai-ban-cong"],
    references: [sources[1], sources[0]],
  }),
  guide({
    slug: "ghep-xoai-ben-than",
    group: "nhan-giong-tung-cay",
    title: ["Ghép xoài bên thân và chọn lúc hạ ngọn gốc ghép","Veneer grafting mango and timing the final cutback"],
    subtitle: ["Giữ lại ngọn gốc trong lúc đặt cành ở bên thân.","Retain the stock top while fitting a scion to its side."],
    summary: ["Tạo mặt ghép dọc thân xoài, đặt chân cành vào vạt đỡ và theo dõi trước khi bỏ phần ngọn cũ.","Prepare a side face on mango, seat the scion in the flap and monitor before removing the old top."],
    answer: ["Chọn gốc xoài đang sinh trưởng khỏe và cành giống có mắt căng. Tạo hai mặt phẳng tương ứng, đặt chân cành vào vạt vỏ rồi quấn cố định. Chỉ hạ sát phần ngọn cũ sau khi mối ghép chắc.","Choose vigorous mango stock and a scion with swelling buds. Match flat faces, seat the base in the bark flap and wrap securely. Cut the old top back to the graft only after a firm union forms."],
    alt: ["Xoài ghép non trong chậu với đợt lá màu đồng","Young grafted mango in a pot with a bronze flush"],
    tags: ["fruit propagation","mango"],
    sections: [
      ["Vì sao ghép ở bên?","Với ghép nêm, người làm thường cắt bỏ ngọn gốc trước khi đặt cành. Ghép bên cho phép giữ một phần ngọn trong lúc hai mặt liền nhau. UF/IFAS mô tả cả hai cách trên xoài. Ở vườn nhỏ, chọn một gốc có đoạn thân thẳng, đủ chỗ quấn băng và dễ quan sát từ phía bên.","Why work on the side?","Cleft grafting generally removes the stock top before insertion. A veneer graft retains part of it while the faces unite. UF/IFAS describes both for mango. Choose straight stock with room for wrapping and a clear side view."],
      ["Làm vạt giữ chân cành","Trên gốc, tạo mặt phẳng nông dọc thân, chừa vạt nhỏ ở đáy. Trên cành giống, tạo mặt áp có chiều dài và bề rộng tương ứng. Vát ngắn chân cành khoảng 45° để tựa vào vạt. Thử trên cành bỏ trước, cố định vật liệu và giữ tay ngoài hướng cắt. Khi đặt đúng, cành không phải uốn cong để chạm mặt gốc.","Make a supporting flap","Prepare a shallow flat face down the stock, leaving a short flap at its base. Match the length and width on the scion. Bevel its foot at about 45° to sit in the flap. Practice on spare wood, stabilize it and keep hands outside the cut path. The scion should fit without bending."],
      ["Hạ ngọn theo hai nhịp","Sau khi cố định, tỉa bớt ngọn gốc để khuyến khích mắt ghép phát triển. Dưỡng nơi râm, ẩm và kín gió. Khi cành đã gắn chắc và có thể tháo băng, cắt phần gốc còn nhô phía trên về gần chỗ ghép mà không chạm cành mới. Nếu chỉ thấy lá phía gốc, kiểm tra lại nguồn chồi trước khi cắt.","Cut back in stages","Once secured, trim the stock top to encourage the scion buds. Protect in humid shade. When the join is firm and tape can come off, cut the remaining stock above the union back near the join without nicking the scion. If only stock leaves appear, trace the shoots before cutting."],
    ],
    steps: [
      ["Chuẩn bị","Đánh dấu giống và so cỡ gốc với cành.","Prepare","Label the cultivar and match diameters."],
      ["Áp mặt","Đặt vào vạt, giữ tiếp xúc dưới vỏ và quấn.","Join","Seat in the flap, maintain cambial contact and wrap."],
      ["Kiểm ngọn","Ghi chồi thuộc phần nào trước khi hạ ngọn lần cuối.","Review","Record shoot origin before final cutback."],
    ],
    faqs: [
      ["Ghép xoài theo tháng nào?","Ưu tiên thời tiết ấm và gốc khỏe. Không áp nguyên lịch Florida cho mọi vùng.","Which month?","Favor warmth and vigorous stock. Local conditions differ from Florida."],
      ["Cành trượt khi quấn?","Kiểm tra vạt đỡ và độ phẳng trước khi đặt lại.","Scion sliding?","Check the flap and flatness before reseating."],
    ],
    metrics: [
      ["Vát chân","Foot bevel","≈45°","Góc tham khảo","Reference angle"],
      ["Mặt tiếp xúc","Mating faces","2","Cùng chiều dài và rộng","Matching length and width"],
    ],
    comparisonTable: {"headersVi":["Thời điểm","Ngọn gốc","Cành giống"],"headersEn":["Stage","Stock top","Scion"],"rowsVi":[["Đặt cành","Còn ngọn","Tựa vào vạt"],["Sau quấn","Tỉa bớt","Theo dõi mắt"],["Liền chắc","Hạ sát","Bảo vệ chồi"]],"rowsEn":[["Insertion","Retained","Seated"],["Wrapped","Trimmed","Watch buds"],["Firm union","Cut back","Protect shoot"]]},
    related: ["chon-goc-ghep-cay-an-qua","ghep-nem-cay-an-qua","choi-duoi-moi-ghep"],
    references: [sources[0], sources[2]],
  }),
  guide({
    slug: "chiet-canh-vai",
    group: "nhan-giong-tung-cay",
    title: ["Chiết cành vải và nhận biết lúc bầu đã đủ rễ","Air layering lychee and judging root coverage"],
    subtitle: ["Cành còn xanh nhờ cây mẹ có thể chưa sẵn sàng tách.","A green branch can still rely on its parent."],
    summary: ["Chọn cành vải trong tầm với, theo dõi rễ qua màng và chuẩn bị nơi dưỡng trước khi cắt.","Choose an accessible lychee branch, inspect roots through film and prepare shelter before cutting."],
    answer: ["Với vải, chọn cây mẹ đã xác định giống và cành khỏe. Bó rêu ẩm quanh chỗ khoanh rồi chờ rễ lan qua khối rêu. Chuẩn bị chậu và chỗ dưỡng trước khi cắt ngay dưới bầu.","For lychee choose a known mother tree and a healthy branch. Enclose the ring in damp moss and wait for roots throughout the moss. Prepare a pot and shelter before cutting just below the ball."],
    alt: ["Cành vải mang bầu chiết bọc màng giữa tán lá","A wrapped air layer among lychee leaves"],
    tags: ["fruit propagation","lychee"],
    sections: [
      ["Bắt đầu từ cây mẹ","Gieo hạt từ quả vải ngon không bảo đảm cây sau giữ nguyên đặc điểm mong muốn. Chiết lấy chính cành của cây đã chọn. Ghi mã cây mẹ và vị trí cành trước khi bó. Nếu chỉ biết tên giống qua lời kể, giữ thông tin đó ở dạng ghi chú, chưa dùng làm nhãn khẳng định khi giao.","Start with the mother tree","Seed from a fine lychee cannot guarantee the same traits. Layering uses a branch of the selected tree itself. Record the tree and branch position before wrapping. Treat an unverified cultivar name as a note rather than a confirmed sales label."],
      ["Chọn lúc có thể theo dõi","UF/IFAS liệt kê chiết vải trong các tháng ấm. Với vườn tại Việt Nam, chọn đợt cây khỏe và có người kiểm bầu thường xuyên. Tránh cành yếu phải gánh bầu nặng. Khoanh và bọc đoạn trong tầm với, buộc hai đầu để rêu nằm đúng vùng tạo rễ.","Choose a manageable window","UF/IFAS lists warm months for lychee layering. In Vietnam choose healthy growth and a period with regular supervision. Avoid burdening weak branches. Girdle and wrap within easy reach, securing both ends to keep moss over the rooting zone."],
      ["Đọc bầu từ nhiều phía","Một rễ trắng áp sát màng rất dễ thấy, phần còn lại có thể vẫn là rêu trống. Xem cả phía khuất bằng gương nhỏ hoặc ảnh chụp, không xoay cành. Khi rễ đã lan quanh khối rêu, đỡ bầu, cắt phía dưới và giữ khối nguyên khi tháo màng. Chưa đưa cây vừa cắt ra nắng gắt.","Inspect more than one side","A single white root against the film stands out while the rest may still be bare moss. Use a mirror or photo for the far side without twisting the branch. Once roots spread through the ball, support it, cut below and preserve the mass while unwrapping. Keep the new plant out of harsh sun."],
    ],
    steps: [
      ["Đánh dấu","Ghi cây mẹ và ngày bó trên nhãn chịu ẩm.","Tag","Put tree ID and wrapping date on a moisture-resistant tag."],
      ["Chụp so sánh","Ghi ảnh cùng hướng mỗi lần kiểm.","Compare","Photograph from consistent directions."],
      ["Chuẩn bị tách","Đặt chậu thoát nước và giá thể cạnh nơi dưỡng.","Prepare separation","Set a draining pot and mix by the sheltered area."],
    ],
    faqs: [
      ["Có thể chiết vải thay ghép?","Chiết là phương pháp phổ biến với vải theo UF/IFAS.","Can layering replace grafting?","UF/IFAS describes layering as common for lychee."],
      ["Lấy ngày bó để hẹn ngày bán?","Chỉ hẹn sau khi đánh giá rễ và sức hồi trong chậu.","Promise delivery by wrapping date?","Assess roots and recovery in the pot first."],
    ],
    metrics: [
      ["Cây mẹ","Mother tree","1","Ghi riêng mỗi nguồn","Record each source"],
      ["Góc quan sát","Viewing angles","≥2","Gợi ý theo dõi","Suggested check"],
    ],
    comparisonTable: {"headersVi":["Qua màng","Ý nghĩa","Quyết định"],"headersEn":["Through film","Meaning","Decision"],"rowsVi":[["Chỉ có hơi nước","Chưa rõ rễ","Xem thêm"],["Một rễ dài","Phân bố hẹp","Chờ"],["Rễ khắp bầu","Có thể tách","Chuẩn bị chậu"]],"rowsEn":[["Condensation only","Roots unclear","Inspect"],["One long root","Limited spread","Wait"],["Roots throughout","Separation possible","Prepare pot"]]},
    related: ["bo-bau-chiet-canh","duong-canh-chiet-sau-khi-cat","chiet-canh-oi-le-bonsai-ban-cong"],
    references: [sources[3], sources[0], sources[1]],
  }),
  guide({
    slug: "choi-duoi-moi-ghep",
    group: "cham-soc-cay-giong",
    title: ["Chồi mọc dưới mối ghép có nên giữ lại?","Should you keep shoots below the graft union?"],
    subtitle: ["Lần từ ngọn về gốc trước khi cắt.","Trace the shoot back before cutting."],
    summary: ["Nhận diện chồi gốc, tránh cắt nhầm cành giống và kiểm tra băng ghép khi lá mới xuất hiện.","Identify rootstock shoots, protect the scion and check wrapping as leaves emerge."],
    answer: ["Trên cây ghép một giống, chồi xuất phát dưới điểm nối thuộc gốc ghép. Khi đã xác định đúng, loại chồi cạnh tranh từ nơi phát sinh. Nếu chỉ gốc bật chồi, kiểm tra riêng tình trạng cành giống.","On a single-cultivar graft, shoots arising below the join belong to the stock. Once confirmed, remove competing shoots at their origin. If only the stock sprouts, inspect the scion separately."],
    alt: ["Chồi nhỏ mọc từ thân bên dưới dải băng ghép trắng","A small shoot arising from the trunk below white grafting tape"],
    tags: ["fruit propagation","rootstock suckers"],
    sections: [
      ["Đừng đếm lá thay cho đếm cây ghép sống","Một bầu có tán xanh vẫn có thể chỉ đang nuôi chồi gốc. Tìm vết nối theo ảnh lúc ghép, rồi lần từng chồi tới nơi bám vào thân. Lá chồi non có thể khác lá trưởng thành nên hình lá chỉ là gợi ý phụ. Nếu băng che mất vị trí phát sinh, đánh dấu để kiểm lại.","Leaves alone cannot confirm a take","A green pot may carry only rootstock growth. Locate the join using a grafting photo and trace each shoot to its attachment. Juvenile leaves may differ from mature ones, making shape a secondary clue. If wrapping obscures the origin, flag it for review."],
      ["Loại chồi mà không làm rung mối nối","Chồi gốc cạnh tranh với cành giống. Đỡ thân phía dưới và cắt sạch sát điểm phát sinh bằng dụng cụ phù hợp, tránh làm phạm thân chính. Không giật chồi đã hóa gỗ. Với chồi từ rễ, xác định đường đi trước khi cắt. Tránh phun thuốc diệt cỏ lên chồi còn nối với cây.","Remove competition without rocking the join","Stock shoots compete with the scion. Support the stem below and cut cleanly near the shoot origin with suitable tools, avoiding trunk injury. Never wrench woody shoots. Trace root suckers before removal. Avoid herbicide on shoots still connected to the tree."],
      ["Phân biệt chồi gốc với ngọn nuôi","Khi ghép bên, một phần ngọn cũ có thể được giữ chủ động trong giai đoạn đầu. Đừng cắt toàn bộ phần xanh chỉ vì nó thuộc gốc. Kiểm tra theo phương pháp ghép, xem băng có chặn mắt và theo dõi sự phát triển của cành giống. Nếu cành khô, tách khỏi lô bán đúng giống.","Distinguish suckers from a retained top","Veneer grafting may deliberately retain part of the original top early on. Avoid removing all stock foliage automatically. Review the method, check tape clearance and monitor scion growth. If the scion dries, remove the plant from cultivar sales."],
    ],
    steps: [
      ["Định vị","Xác định điểm nối theo ảnh hoặc nhãn.","Locate","Find the join from photos or tags."],
      ["Phân loại","Đánh dấu chồi gốc và chồi trên cành giống.","Classify","Mark stock and scion shoots."],
      ["Kiểm lại","Ghi nơi tái mọc và xem băng có siết thân.","Recheck","Log regrowth and check tape pressure."],
    ],
    faqs: [
      ["Mọc lại có nghĩa cây bị bệnh?","Không nhất thiết. Một số gốc thường bật chồi, cũng cần xem cây có bị tổn thương.","Does regrowth mean disease?","Not necessarily. Some stocks sucker readily. Check for injury too."],
      ["Giữ chồi gốc thay giống được không?","Không giao chồi gốc dưới tên giống ghép đã mất.","Can a sucker replace the cultivar?","Never sell a stock shoot as the lost scion cultivar."],
    ],
    metrics: [
      ["Mốc nhận diện","Landmark","1","Điểm nối","Union"],
      ["Nguồn chồi","Shoot origins","2","Gốc và cành","Stock and scion"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Nguồn","Việc làm"],"headersEn":["Position","Origin","Action"],"rowsVi":[["Dưới mối nối","Gốc","Loại chồi cạnh tranh"],["Trên cành giống","Cành ghép","Bảo vệ"],["Sau băng","Chưa rõ","Xác minh"]],"rowsEn":[["Below join","Stock","Remove competition"],["On scion","Cultivar","Protect"],["Behind tape","Unknown","Verify"]]},
    related: ["ghep-nem-cay-an-qua","ghep-xoai-ben-than","dong-goi-giao-cay-an-qua"],
    references: [sources[4], sources[0]],
  }),
  guide({
    slug: "duong-canh-chiet-sau-khi-cat",
    group: "cham-soc-cay-giong",
    title: ["Dưỡng cành chiết sau khi cắt để bầu không lung lay","Stabilize and care for a newly detached air layer"],
    subtitle: ["Chuẩn bị chậu trước khi tách khỏi cây mẹ.","Set up the pot before detaching the layer."],
    summary: ["Giữ nguyên rễ non khi tháo bọc, cố định bầu và điều chỉnh ánh sáng theo khả năng hồi phục.","Preserve roots during unwrapping, stabilize the ball and adjust light as the plant recovers."],
    answer: ["Chỉ tách khi rễ đã lan trong bầu. Cắt dưới khối rễ, tháo hết dây và màng nhưng giữ rêu quanh rễ. Đặt vào giá thể thoát nước, tưới và dưỡng ở nơi tránh gió mạnh, nắng gắt.","Detach only once roots spread through the ball. Cut below it, remove all ties and film but retain moss around roots. Pot in draining mix, water and protect from strong winds and intense sun."],
    alt: ["Cành mới vào chậu được đỡ bằng cọc tre dưới lưới che","A newly potted branch supported by a bamboo stake under shade netting"],
    tags: ["fruit propagation","layer aftercare"],
    sections: [
      ["Dọn sẵn đường từ cây đến chậu","Trước khi cắt, thử đặt chậu tại chỗ dưỡng và kiểm tra nước thoát ra được. Chuẩn bị hốc vừa khối rễ, cọc và dây mềm. Nếu cần cọc, bố trí sát thành trước khi lấp để không đâm xuyên phần rêu. Chọn lúc có thể chuyển thẳng vào chậu thay vì để cành chờ ngoài nắng.","Prepare the route to the pot","Set the pot in shelter and test drainage before cutting. Prepare a pocket for the root mass, a stake and soft ties. Position any stake near the wall before filling to avoid piercing moss. Choose a time when the branch can go directly into the pot."],
      ["Giữ bầu thay vì xách cành","Đỡ phía dưới trong lúc tháo màng. Nếu rễ áp vào nếp gấp, tách màng từng đoạn nhỏ thay vì kéo một lượt. Phủ giá thể quanh khối rễ, ép nhẹ để lấp khoảng trống và tưới cho lắng. Dây đỡ chỉ cần hạn chế lắc, không được thít vỏ.","Support the ball, not the branch","Cradle the base while unwrapping. If roots cling to folds, peel away small sections instead of pulling all at once. Fill around the roots, press lightly to close gaps and water to settle. Use a loose tie to limit rocking without constricting bark."],
      ["Khi lá rũ mà chậu vẫn ướt","Cành vừa mất nguồn nước từ cây mẹ. Kiểm tra nắng, gió và lỗ thoát trước khi thêm nước. So ẩm cạnh bầu rêu với phần giá thể ngoài mà không chọc vào rễ. Khi cây ổn định và rễ đã phát triển trong chậu, tăng sáng dần. Đừng nhổ lên để kiểm tra mỗi ngày.","When leaves droop in wet mix","The branch has lost its parent water supply. Check sun, wind and drainage before watering again. Compare moisture beside the moss with the outer mix without probing roots. Increase light gradually after stabilization and root growth into the pot. Avoid daily uprooting."],
    ],
    steps: [
      ["Chuẩn bị","Chọn chậu có lỗ thoát và chỗ râm sáng.","Prepare","Choose drainage and bright shade."],
      ["Vào chậu","Tháo toàn bộ màng và giữ rễ trong rêu.","Pot","Remove film completely and retain roots in moss."],
      ["Theo dõi","Kiểm tra độ chắc, độ ẩm và lá mới.","Monitor","Check stability, moisture and new foliage."],
    ],
    faqs: [
      ["Có gỡ sạch rêu không?","Tránh kéo rêu đã đan vào rễ non.","Remove all moss?","Avoid pulling moss tangled with tender roots."],
      ["Có trồng thẳng ra sân?","Với bầu yếu, dưỡng trong chậu có che trước để dễ theo dõi.","Plant straight outside?","Use a sheltered pot first for a fragile root ball."],
    ],
    metrics: [
      ["Vùng xem ẩm","Moisture zones","2","Cạnh bầu và ngoài chậu","Beside ball and outer mix"],
      ["Màng còn lại","Film remaining","0","Tháo hết khi trồng","Remove at potting"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Kiểm tra","Ứng xử"],"headersEn":["Sign","Check","Response"],"rowsVi":[["Thân lắc","Cọc","Chỉnh dây"],["Lá rũ","Ẩm và gió","Che tạm"],["Cây ổn","Rễ mới","Tăng sáng dần"]],"rowsEn":[["Rocking","Stake","Adjust tie"],["Droop","Moisture and wind","Shelter"],["Stable","New roots","Increase light gradually"]]},
    related: ["bo-bau-chiet-canh","chiet-canh-vai","luyen-cay-con-truoc-khi-trong"],
    references: [sources[1], sources[0]],
  }),
  guide({
    slug: "tinh-chi-phi-cay-ghep",
    group: "kinh-doanh-cay-giong",
    title: ["Một cây ghép đạt tốn bao nhiêu khi có cây phải ghép lại?","What does a finished graft cost when some plants need reworking?"],
    subtitle: ["Giữ nguyên mã gốc qua từng lần ghép.","Keep the same stock ID across repeat attempts."],
    summary: ["Tính riêng số gốc, số lần thao tác và số cây đủ điều kiện giao để tránh đếm trùng.","Separate rootstocks, operations and dispatchable plants to avoid double counting."],
    answer: ["Cộng chi phí gốc, cành giống, vật tư, công và phần chi phí chung của lô, kể cả lần làm lại. Chia cho số cây đạt duy nhất tại ngày chốt. Ghi riêng cây còn dưỡng và doanh thu thực nhận.","Add stock, scions, supplies, labor and allocated overhead including rework. Divide by unique finished plants at cutoff. Track held plants and actual revenue separately."],
    alt: ["Cây giống gắn thẻ màu cạnh sổ theo dõi và bút chì","Color-tagged nursery plants beside a record book and pencil"],
    tags: ["fruit propagation","graft costing"],
    sections: [
      ["Một gốc có thể có hai lần thao tác","Ví dụ giả định trong một đợt theo dõi 12 tuần, bắt đầu với 40 gốc. Lần đầu có 28 cây đạt. Chọn 8 gốc còn đủ sức để ghép lại, thêm 4 cây đạt. Sổ ghi 48 lần ghép nhưng chỉ có 40 mã cây, trong đó 32 cây đạt và 8 cây còn lại chưa đạt hoặc bị loại. Thời gian này chỉ là kỳ tính mẫu, không phải lịch liền ghép.","One stock can take two attempts","In a hypothetical 12-week tracking period start with 40 stocks. Initially 28 qualify. Rework 8 suitable stocks and gain 4 more finished plants. The log shows 48 operations but only 40 plant IDs, with 32 finished and 8 held or rejected. This period is an accounting example, not a healing timetable."],
      ["Gom đủ chi phí bằng VND","Giả định 40 gốc × 8 000 = 320 000, 48 cành × 2 500 = 120 000, băng và nhãn 60 000, công 5 giờ × 40 000 = 200 000, nước, chỗ dưỡng và hao mòn dụng cụ phân bổ 100 000. Tổng 800 000 bao gồm công làm lại. Chưa tính đóng gói, giao hàng, thuế hay vốn vay. Đây là số minh họa, không phải báo giá thị trường.","Build a budget in VND","Assume 40 stocks × 8 000 = 320 000, 48 scions × 2 500 = 120 000, tape and labels 60 000, labor 5 hours × 40 000 = 200 000, and allocated water, space and tool wear 100 000. Total 800 000 includes rework labor. Packaging, delivery, tax and financing are excluded. These are illustrative inputs, not market quotes."],
      ["Đọc đúng mẫu số","Đợt mẫu phân bổ hết chi phí cho cây đạt, chưa ghi giá trị thu hồi của cây giữ lại. Với 32 cây, giá thành là 25 000 VND mỗi cây. Nếu mới bán 25 cây, cần thu bình quân 32 000 VND mỗi cây đã bán để bù khoản đã tính trong kỳ. Còn 7 cây đạt tồn kho. Khi bán tiếp, không cộng lại chi phí lứa lần nữa.","Choose the denominator","The example allocates all costs to finished plants with no recovery value for held stock. Across 32 finished plants the cost is 25 000 VND each. With only 25 sold, average receipts of 32 000 VND per sale would cover the listed period costs. There are 7 finished plants left. Do not count the same batch costs again when they sell."],
    ],
    steps: [
      ["Mở sổ","Tạo mã gốc cố định và dòng riêng cho từng thao tác.","Open records","Keep one stock ID and a row per operation."],
      ["Chốt trạng thái","Đếm mỗi cây đúng một lần theo kết quả cuối kỳ.","Close status","Count each plant once by final status."],
      ["Thử độ nhạy","Giữ tổng chi phí cố định và thay số cây đạt trong bảng mẫu.","Check sensitivity","Hold total cost fixed and vary output as in the table."],
    ],
    faqs: [
      ["Có tính công nhà?","Có, ghi giờ thực tế và đơn giá giả định riêng.","Include owner time?","Yes, record actual time and an explicit assumed rate."],
      ["Không cây nào đạt thì chia sao?","Ghi chi phí lô thất bại, không tính đơn giá khi mẫu số bằng 0.","What if none qualify?","Record a failed batch expense. Unit cost is undefined at 0 output."],
    ],
    metrics: [
      ["Lần thao tác","Operations","48","Gồm ghép lại","Includes rework"],
      ["Cây đạt","Finished plants","32","Mã duy nhất trong ví dụ","Unique IDs in the example"],
    ],
    comparisonTable: {"headersVi":["Cây đạt giả định","Chi phí lô VND","VND mỗi cây đạt"],"headersEn":["Assumed finished plants","Batch cost VND","VND per finished plant"],"rowsVi":[["25","800 000","32 000"],["32","800 000","25 000"],["40","800 000","20 000"]],"rowsEn":[["25","800 000","32 000"],["32","800 000","25 000"],["40","800 000","20 000"]]},
    related: ["dong-goi-giao-cay-an-qua","tinh-gia-thanh-cay-giong","so-theo-doi-lo-cay-giong"],
    references: [sources[6], sources[0]],
  }),
  guide({
    slug: "dong-goi-giao-cay-an-qua",
    group: "kinh-doanh-cay-giong",
    title: ["Đóng gói và giao cây ăn quả trong chậu mà không tì lên mối ghép","Pack and deliver potted fruit trees without loading the graft"],
    subtitle: ["Thử xếp một thùng trước khi nhận cả chuyến.","Trial one crate before loading the full order."],
    summary: ["Cố định chậu, bảo vệ tán và bàn giao đúng giống cho chuyến giao gần trong ngày.","Secure pots, protect foliage and verify cultivars for local same-day deliveries."],
    answer: ["Xếp chậu đứng, chèn khoảng trống quanh thành chậu rồi cố định thùng. Để mối ghép và ngọn cây tránh điểm tì. Che gió và nắng khi vận chuyển, kiểm lại nhãn và tình trạng bầu cùng người nhận.","Stand pots upright, fill gaps around pot walls and secure the crate. Keep pressure off grafts and tips. Shield foliage from wind and sun and check labels and root balls with the recipient."],
    alt: ["Cây giống đặt đứng trong thùng gỗ có vách ngăn","Upright nursery plants in a divided wooden crate"],
    tags: ["fruit propagation","plant transport"],
    sections: [
      ["Đo cả ngọn lẫn đáy","Một thùng vừa đủ đáy chậu vẫn có thể làm các ngọn cọ nhau. Xếp thử cây cao nhất cạnh cây có tán rộng nhất, kiểm tra mép thùng và vị trí dây. Cây vừa ghép chưa liền chắc nên ở lại khu dưỡng. Hướng dẫn này dành cho chuyến ngắn có người trực tiếp bàn giao.","Measure canopy and base","A crate fitting pot bases can still allow tips to rub. Trial the tallest tree beside the widest canopy and check rim and strap positions. Keep unsettled grafts in protected care. This guide covers short trips with a direct handover."],
      ["Chặn chuyển động từ dưới","Lấy một chậu ra thử bằng cách đỡ đáy và thành, không nhấc bằng thân cây. Dùng vách ngăn để giới hạn dịch chuyển ngang. Kiểm tra bầu đủ ẩm và để nước dư thoát trước khi đóng. Đặt thùng trên nền phẳng, cố định thùng với phương tiện và tránh để dây ép lên cành.","Control movement at the base","Lift a test pot by its base and sides, never the trunk. Use dividers to limit lateral movement. Check moisture and drain excess water before packing. Keep crates level and secure them to the vehicle without running straps across branches."],
      ["Đối soát khi giao","Ví dụ đơn gồm 6 cây xoài ghép và 4 cây vải chiết. Dùng hai dòng phiếu riêng, ghi giống, phương pháp, số lượng và tình trạng. Nếu một cây xoài bị xô bầu, ghi riêng 5 cây nhận bình thường và 1 cây chờ thống nhất xử lý. Không gộp cây chiết vào số cây ghép khi đối chiếu.","Reconcile at delivery","Suppose an order contains 6 grafted mangoes and 4 layered lychees. Use separate lines with cultivar, method, quantity and condition. If one mango shifts in its pot, record 5 accepted normally and 1 pending resolution. Keep layers separate from grafts in the tally."],
    ],
    steps: [
      ["Trước khi xếp","Chụp nhãn và kiểm tra gốc, bầu, mối nối.","Before loading","Photograph labels and check stems, balls and joins."],
      ["Trước khi đi","Kiểm tra thùng đã cố định và tán tránh nắng gió.","Before departure","Verify restraints and shelter from sun and wind."],
      ["Khi giao","Đỡ từng chậu, đối chiếu từng dòng và ghi ngoại lệ.","At handover","Support pots, verify each line and note exceptions."],
    ],
    faqs: [
      ["Có buộc dây qua mối ghép?","Không. Giữ thùng và chậu để tránh tạo đòn bẩy lên mối nối.","Strap over the graft?","No. Restrain crates and pots to keep leverage off the join."],
      ["Gửi kín nhiều ngày được không?","Quy trình này chưa đánh giá vận chuyển kín dài ngày.","Suitable for sealed multi-day shipping?","This process does not assess prolonged enclosed transit."],
    ],
    metrics: [
      ["Cây trong đơn","Order size","10","Ví dụ giao gần","Local example"],
      ["Dòng hàng","Order lines","2","Tách theo phương pháp","Separated by method"],
    ],
    comparisonTable: {"headersVi":["Dòng phiếu mẫu","Nhận bình thường","Chờ xử lý"],"headersEn":["Sample line","Accepted normally","Pending"],"rowsVi":[["Xoài ghép","5","1"],["Vải chiết","4","0"],["Tổng","9","1"]],"rowsEn":[["Grafted mango","5","1"],["Layered lychee","4","0"],["Total","9","1"]]},
    related: ["tinh-chi-phi-cay-ghep","phan-loai-cay-giong-truoc-khi-ban","ban-lo-cay-giong-dau-tien"],
    references: [sources[5], sources[0]],
  }),
];
