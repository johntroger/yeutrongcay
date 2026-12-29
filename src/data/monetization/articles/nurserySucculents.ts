import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "How to Propagate Succulents",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/how-propagate-succulents",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Growing Succulents Indoors",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/growing-succulents-indoors",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Common Problems and Issues of Succulents",
    "url": "https://yardandgarden.extension.iastate.edu/how-to/common-problems-and-issues-succulents",
    "source": "Iowa State University Extension"
  },
  {
    "title": "Jade Plant, Crassula ovata",
    "url": "https://hort.extension.wisc.edu/articles/jade-plant-crassula-ovata/",
    "source": "University of Wisconsin Extension"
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

export const NURSERY_SUCCULENTS: ArticleFullContent[] = [
  guide({
    slug: "chon-sen-da-de-nhan-giong",
    group: "bat-dau-vuon-uom",
    title: ["Chọn sen đá và cây mọng nước dễ nhân giống","Choosing succulents for easy propagation"],
    subtitle: ["Nhìn cách cây mọc trước khi mua cây mẹ.","Read the growth habit before buying stock plants."],
    summary: ["So bụi có cây con, thân phân cành và hoa thị đơn để chọn cách lấy giống.","Compare clumps, branched stems and single rosettes before taking material."],
    answer: ["Muốn có cây riêng sớm, tìm bụi có cây con đã mang rễ. Ngọc bích phân nhánh cho hom thân. Với sen đá chỉ có một hoa thị, hãy xác định loài trước khi ngắt lá.","For a head start, look for a clump with rooted offsets. Branched jade provides stem cuttings. Identify a solitary rosette before removing leaves."],
    alt: ["Ba chậu cây mọng nước với dáng lá và thân khác nhau","Three potted succulents with contrasting leaf and stem shapes"],
    tags: ["succulents","propagation choices"],
    sections: [
      ["Tìm tâm lá riêng","Nhìn từ trên xuống để đếm các tâm lá, sau đó nhìn ngang sát mặt chậu. Ở nha đam hoặc Haworthia, một cụm nhỏ sát gốc có thể là cây con. Chỉ tính vào số cây tách được khi kiểm tra thấy rễ đi cùng cụm đó.","Look for separate centers","Count leaf centers from above, then look across the soil surface. A small cluster beside an aloe or Haworthia may be an offset. Count it as ready to divide only after confirming that roots belong to that cluster."],
      ["Dự tính dáng cây mẹ","Với ngọc bích, dùng mắt lần theo từng cành tới chỗ phân nhánh. Che thử cành định lấy bằng tay. Nếu bỏ cành đó khiến tán lệch hẳn về một bên, chọn cành nhỏ hơn hoặc nuôi thêm.","Preview the mother plant","On jade, follow each branch back to a fork. Hide the proposed cutting behind your hand. If its removal would leave a badly lopsided canopy, select a smaller branch or allow more growth."],
      ["Đừng mua theo số lá","Một hoa thị dày lá trông như có rất nhiều hom. Khả năng tạo cây từ lá tùy loài và phần gốc lá lấy được. Nếu cần giữ nguyên dáng trưng bày, ưu tiên cây đã có chồi bên để khỏi cắt mất ngọn chính.","Avoid counting every leaf as a plant","A dense rosette appears to offer many cuttings. Success depends on the species and whether the leaf base comes away intact. For a display plant, choose one with side shoots so the central crown can stay in place."],
    ],
    steps: [
      ["Ghi tên","Xin tên cây và chụp toàn bụi.","Identify","Record the name and photograph the clump."],
      ["Chọn vật liệu","Đánh dấu cây con, cành hoặc lá dự kiến lấy.","Choose material","Mark the intended offset, branch or leaf."],
      ["Thử ít","Lấy một mẫu trước khi nhân cả lô.","Trial first","Try one sample before scaling up."],
    ],
    faqs: [
      ["Cây nhiều ngọn có tách ngay được không?","Các ngọn có thể cùng chung thân. Kiểm tra phần nối trước.","Can every multiheaded plant be divided?","Heads may share a stem. Check the junction first."],
      ["Cây đơn có phải bỏ qua?","Vẫn có thể lấy hom nếu loài phù hợp và chấp nhận đổi dáng.","Skip single plants?","Cuttings remain an option if the species suits it and a change of shape is acceptable."],
    ],
    metrics: [
      ["Góc nhìn","Views","2","Trên và ngang","Top and side"],
      ["Mẫu thử","Trial sample","1","Gợi ý ban đầu","Suggested start"],
    ],
    comparisonTable: {"headersVi":["Dáng","Kiểm tra","Cách thử"],"headersEn":["Habit","Check","Trial"],"rowsVi":[["Bụi","Rễ riêng","Tách con"],["Phân cành","Đốt khỏe","Giâm thân"],["Hoa thị đơn","Loài","Giâm lá nếu hợp"]],"rowsEn":[["Clump","Own roots","Divide"],["Branching","Healthy nodes","Stem cutting"],["Single rosette","Species","Leaf if suitable"]]},
    related: ["giam-la-sen-da-nguyen-goc","cat-ngon-sen-da-vuon-dai","tach-cay-con-nha-dam"],
    references: [sources[0], sources[3]],
  }),
  guide({
    slug: "chon-chau-nong-sen-da",
    group: "bat-dau-vuon-uom",
    title: ["Chọn chậu nông cho sen đá vừa ra rễ","Choosing a shallow pot for newly rooted succulents"],
    subtitle: ["Thử độ vừa của rễ trước khi đổ giá thể.","Check root fit before adding mix."],
    summary: ["Chọn độ sâu, vật liệu và đường thoát nước cho chậu ươm nhỏ.","Match depth, material and drainage to a small nursery plant."],
    answer: ["Chậu nông hợp với bộ rễ gọn nếu rễ nằm tự nhiên và đáy thoát nước. Khi phải gập rễ mới đặt vừa, hãy tăng độ sâu. Dùng chậu trang trí kín đáy làm vỏ ngoài.","A shallow pot suits compact roots when they fit naturally and water can drain. Choose more depth if roots must fold to fit. Use sealed decorative pots as outer covers."],
    alt: ["Chậu đất nung nông bên cây sen đá nhỏ","Shallow terracotta pot beside a small succulent"],
    tags: ["succulents","shallow planters"],
    sections: [
      ["Ướm cả chiều sâu","Giữ cây ở độ cao dự kiến trong chậu rỗng, chừa khoảng dưới rễ cho giá thể. Hai chậu cùng đường kính miệng có thể khác hẳn nhau ở đáy. Quan sát xem phần thuôn có ép rễ dồn vào giữa không.","Test the depth","Hold the plant at its intended height in an empty pot with space for mix beneath the roots. Two pots with identical rims can have very different bases. Check whether tapered walls squeeze roots into the center."],
      ["So tốc độ khô","Chậu nhỏ chứa ít giá thể nên thường khô nhanh. Đất nung không tráng men cũng mất ẩm qua thành. Nếu kệ sát cửa lộng gió, thử vài chậu trước khi đổi cả lô để xem có kịp kiểm tra nước hay không.","Compare drying rates","Small containers hold less mix and often dry quickly. Unglazed clay also loses moisture through its walls. On a breezy windowsill, trial a few pots before changing the batch to see whether you can check moisture often enough."],
      ["Thử đường nước ra","Đổ nước vào chậu trống để xem lỗ đáy có bị mặt kệ bịt kín. Lót sỏi trong bình kín vẫn giữ nước trong bình. Nếu dùng hai lớp chậu, nhấc lõi ra khi tưới và chỉ đặt lại sau khi ráo.","Trace the exit","Pour water into the empty pot to check whether the bench blocks the outlet. Gravel in a sealed vessel still traps water inside. With nested pots, lift out the liner for watering and replace it after drainage stops."],
    ],
    steps: [
      ["Đặt thử","Giữ rễ duỗi theo dáng tự nhiên.","Test fit","Let roots hang naturally."],
      ["Kiểm tra đáy","Quan sát dòng nước trên đúng mặt kệ.","Check the base","Watch drainage on the actual shelf."],
      ["Ghi nhận","So ngày khô giữa các vật liệu cùng cỡ.","Record","Compare drying times for equal sizes in different materials."],
    ],
    faqs: [
      ["Chậu càng nông càng tốt?","Chỉ khi đủ chỗ cho rễ và cây đứng vững.","Is shallower always better?","Only if roots fit and the plant stays stable."],
      ["Có cần bỏ vỏ chậu đẹp?","Có thể giữ nếu lấy lõi ra được và đổ hết nước đọng.","Discard the decorative pot?","Keep it if you can remove the liner and empty trapped water."],
    ],
    metrics: [
      ["Kích thước","Dimensions","2","Độ sâu và chiều rộng","Depth and width"],
      ["Lớp chậu","Pot layers","2","Khi dùng vỏ trang trí","With decorative cover"],
    ],
    comparisonTable: {"headersVi":["Tình huống","Rủi ro","Điều chỉnh"],"headersEn":["Situation","Risk","Adjustment"],"rowsVi":[["Rễ gập","Chật","Tăng độ sâu"],["Đáy kín","Đọng nước","Dùng lõi"],["Thành xốp","Khô nhanh","Kiểm tra sớm"]],"rowsEn":[["Bent roots","Crowding","Go deeper"],["Sealed base","Pooling","Use liner"],["Porous wall","Rapid drying","Check sooner"]]},
    related: ["chon-sen-da-de-nhan-giong","tuoi-sen-da-sau-ra-re","tinh-dien-tich-ke-sen-da"],
    references: [sources[1], sources[2]],
  }),
  guide({
    slug: "giam-la-sen-da-nguyen-goc",
    group: "ky-thuat-nhan-giong",
    title: ["Giâm lá sen đá sao cho còn nguyên gốc lá?","How to take succulent leaves with the base intact"],
    subtitle: ["Điểm cần nhìn nằm ở đầu từng tiếp xúc với thân.","Inspect the end that joined the stem."],
    summary: ["Tách lá, đặt lên giá thể và theo dõi riêng rễ với chồi.","Detach a leaf, position it on mix and track roots and shoots separately."],
    answer: ["Chọn loài phù hợp như Graptopetalum, lấy trọn lá tới điểm nối với thân. Đặt nằm trên giá thể thoát nước, để gốc lá vừa chạm mặt hơi ẩm và lộ ra ngoài.","Choose a suitable genus such as Graptopetalum. Remove the whole leaf at its attachment. Lay it on draining mix with the base exposed and just touching the slightly damp surface."],
    alt: ["Lá mọng đặt trên đất với rễ và hoa thị non ở gốc lá","Succulent leaves on mix with fine roots and a young rosette at a leaf base"],
    tags: ["succulents","leaf cuttings"],
    sections: [
      ["Nhìn lại thân mẹ","Đỡ thân bằng một tay, nhẹ nhàng lay lá khỏe ở sát chân lá. Nếu phần thịt bị đứt giữa chừng và còn một mẩu trên thân, tách riêng lá đó. Mô có thể sinh chồi nằm ngay vùng tiếp giáp.","Check the parent stem","Support the stem and gently rock a healthy leaf near its base. If the blade tears and leaves a piece on the stem, set it aside. Tissue capable of producing shoots is found at the attachment."],
      ["Giữ gốc trong tầm nhìn","Dàn phẳng mặt khay rồi đặt từng lá cách nhau để dễ thấy đầu gốc. Nếu một lá cong làm chân lá treo cao, vun ít giá thể ngay dưới điểm nối. Tránh vùi kín phần cần quan sát.","Keep the base visible","Level the tray and space leaves so each base is visible. If a curved leaf lifts its base off the surface, mound a little mix immediately beneath the junction. Leave the attachment uncovered."],
      ["Tách hai mốc ghi chép","Phun nhẹ khi mặt bắt đầu khô, tránh để sũng. Sau vài tuần có thể thấy rễ mảnh hoặc chồi nhỏ. Ghi ngày thấy từng dấu hiệu, giữ lá mới có rễ trong nhóm theo dõi thay vì tính ngay thành cây đủ bán.","Record two milestones","Mist lightly as the surface begins to dry and avoid saturation. Fine roots or a tiny shoot may appear after several weeks. Date each observation and keep rooted leaves under review until they develop into plants suitable for sale."],
    ],
    steps: [
      ["Chọn lá","So phần gốc với vết để lại trên thân.","Select","Compare the base with the scar on the stem."],
      ["Xếp khay","Quay đầu gốc cùng hướng để dễ kiểm tra.","Arrange","Point bases the same way for inspection."],
      ["Ghi kết quả","Đánh dấu ngày ra rễ và ngày thấy chồi.","Log","Date rooting and shoot emergence."],
    ],
    faqs: [
      ["Lá to bị gãy có dùng được?","Với nhóm này, ưu tiên lá nguyên dù nhỏ hơn.","Use a large broken leaf?","For this group favor a smaller intact leaf."],
      ["Có ngâm lá trong cốc nước?","Cách này dùng mặt giá thể hơi ẩm, thoáng.","Should I soak the leaf?","This method uses a slightly damp, airy surface."],
    ],
    metrics: [
      ["Lá mỗi vị trí","Leaves per spot","1","Để dễ quan sát","For visibility"],
      ["Mốc theo dõi","Milestones","2","Rễ và chồi","Roots and shoots"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Kiểm tra","Thao tác"],"headersEn":["Sign","Check","Action"],"rowsVi":[["Gốc treo","Khoảng hở","Vun nhẹ"],["Mặt bóng nước","Độ ẩm","Ngừng phun"],["Có rễ","Chồi","Theo dõi"]],"rowsEn":[["Raised base","Gap","Support"],["Glistening surface","Moisture","Pause misting"],["Rooted","Shoot","Monitor"]]},
    related: ["chon-sen-da-de-nhan-giong","cat-ngon-sen-da-vuon-dai","tuoi-sen-da-sau-ra-re"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "cat-ngon-sen-da-vuon-dai",
    group: "ky-thuat-nhan-giong",
    title: ["Cắt ngọn sen đá vươn dài để giâm lại","Rooting the top of a stretched succulent"],
    subtitle: ["Giữ hoa thị làm hom và theo dõi phần thân còn lại.","Root the rosette and monitor the remaining stalk."],
    summary: ["Chọn vị trí cắt cho Echeveria, để khô vết cắt và sửa chỗ đặt cây.","Choose a cut on Echeveria, let it heal and correct the lighting."],
    answer: ["Với Echeveria khỏe nhưng vươn dài, cắt hoa thị kèm khoảng 2,5–5 cm thân. Để mặt cắt khô se vài ngày trước khi cắm vào giá thể thoát nước.","For a healthy but stretched Echeveria, take the rosette with about 2.5–5 cm of stem. Let the cut dry and seal for several days before inserting into draining mix."],
    alt: ["Sen đá thân dài cạnh ngọn đã cắt và kéo","Long-stemmed succulent beside a detached top and snips"],
    tags: ["succulents","rosette cuttings"],
    sections: [
      ["Sửa chỗ ươm trước","Nhìn khoảng cách giữa các lá mới và hướng cây nghiêng. Nếu góc cũ thiếu sáng, chuẩn bị nơi sáng tán xạ hơn trước khi cắt. Giâm lại rồi trả cây về đúng góc tối dễ lặp lại dáng cũ.","Improve the site first","Look at spacing between recent leaves and the direction of lean. If the old corner is dim, prepare brighter indirect light before cutting. A rooted top returned to the same dark corner can stretch again."],
      ["Chừa đoạn cầm hom","Dùng kéo sắc sạch cắt ngang phần thân chắc. Gỡ lá thấp nếu chúng chạm giá thể. Đặt ngọn tựa trên miệng cốc rỗng sao cho mặt cắt thoáng khí, kiểm tra vết đã khô trước khi trồng.","Leave a handle","Use clean sharp snips across firm stem tissue. Remove low leaves that would touch the mix. Rest the top on an empty cup with the cut exposed to air and check that the wound has dried before planting."],
      ["Giữ lại chậu gốc","Đánh cùng mã cho ngọn và gốc. Trên thân cũ có thể xuất hiện nhiều hoa thị bên trong những tháng tới. Khi chúng phát triển, chọn giữ thành cụm hoặc lấy tiếp làm hom nếu đủ thân để thao tác.","Save the original pot","Give the top and stump the same batch code. Several side rosettes may develop on the old stem over the following months. Leave them as a cluster or take more cuttings once there is enough stem to handle."],
    ],
    steps: [
      ["Đo","Tính từ dưới hoa thị xuống thân khỏe.","Measure","Work down from the rosette along sound stem."],
      ["Hong","Giữ vết cắt thoáng và khô.","Dry","Keep the wound dry and exposed to air."],
      ["Cắm","Đặt thân vào giá thể, giữ lá trên mặt.","Insert","Set the stem into mix with leaves above it."],
    ],
    faqs: [
      ["Có phải cắt mọi cây vươn?","Có thể tăng sáng từ từ và quan sát lá mới trước.","Must every stretched plant be cut?","Try gradually improving light and watching new leaves first."],
      ["Gốc có chắc ra nhiều ngọn?","Không. Theo dõi chồi thực tế rồi mới tính số hom.","Will the stump always branch?","No. Count cuttings only after shoots develop."],
    ],
    metrics: [
      ["Thân kèm ngọn (cm)","Attached stem (cm)","2.5–5","Khoảng tham khảo","Approximate range"],
      ["Phần theo dõi","Parts to track","2","Ngọn và gốc","Top and stump"],
    ],
    comparisonTable: {"headersVi":["Phần cây","Điểm xem","Quyết định"],"headersEn":["Part","Check","Decision"],"rowsVi":[["Ngọn","Thân chắc","Lấy hom"],["Vết cắt","Còn ướt","Hong tiếp"],["Gốc","Chồi bên","Giữ cụm"]],"rowsEn":[["Top","Firm stem","Take cutting"],["Cut","Moist","Dry longer"],["Stump","Side shoots","Keep cluster"]]},
    related: ["giam-la-sen-da-nguyen-goc","giam-canh-ngoc-bich","sen-da-thieu-sang-hay-chay-nang"],
    references: [sources[0], sources[2]],
  }),
  guide({
    slug: "giam-canh-ngoc-bich",
    group: "nhan-giong-tung-cay",
    title: ["Giâm cành ngọc bích từ nhánh tỉa","Starting a jade plant from a pruned branch"],
    subtitle: ["Tận dụng cành khỏe khi sửa tán.","Save healthy stems during pruning."],
    summary: ["Chọn cành vừa tay, hong gốc và giữ hom đứng mà không chôn lá.","Select a manageable branch, dry the base and support it without burying leaves."],
    answer: ["Cành ngọc bích có lá dày nên dễ nghiêng khi mới cắm. Chọn nhánh gọn, để vết cắt se vài ngày rồi cắm vào giá thể khá khô và thoát nước tốt.","Thick leaves can tip a fresh jade cutting over. Choose a compact branch, let the cut seal for several days and insert into fairly dry, well-drained mix."],
    alt: ["Chậu ngọc bích với hai cành giâm lá bầu dục","Potted jade with two oval-leaved cuttings"],
    tags: ["succulents","Crassula ovata"],
    sections: [
      ["Chọn nhánh nhẹ đầu","Khi tỉa Crassula ovata, cắt về gần nhánh bên để giữ dáng cây mẹ. Trong phần vừa tỉa, chọn đoạn thân chắc có tán cân. Một chùm lá nặng lệch bên dễ kéo bật gốc hom khi di chuyển khay.","Choose a balanced tip","Prune Crassula ovata back to a side branch to shape the parent. From the trimmings, choose a firm stem with balanced foliage. A heavy one-sided crown can lever a cutting loose when trays move."],
      ["Chừa chân cành","Gỡ các lá thấp nằm trong đoạn sẽ cắm. Đặt hom trên khay khô, để các vết mới thoáng khí. Kiểm tra cả vết gỡ lá lẫn đáy cành trước khi đưa vào chậu.","Clear the base","Remove leaves along the section that will enter the mix. Rest the cutting on a dry tray with wounds exposed. Check both leaf scars and the bottom cut before potting."],
      ["Đỡ thay vì lèn","Tạo lỗ trước rồi đặt cành vào để khỏi cọ xước gốc. Nếu cành chao, dùng que tựa tạm. Đợi hom bám rễ rồi mới chuyển sang chế độ tưới đẫm và chờ khô của cây đã ổn định.","Support without packing","Make a pilot hole to avoid scraping the base. Use a temporary stake if the stem wobbles. Wait for rooting before adopting the thorough watering and drying cycle of an established plant."],
    ],
    steps: [
      ["Tỉa","Giữ cành khỏe, bỏ đoạn mềm nhũn.","Prune","Save firm stems and reject mushy tissue."],
      ["Hong","Xếp hom rời nhau trên khay.","Dry","Space cuttings apart on a tray."],
      ["Thử độ vững","Dịch nhẹ chậu, tránh kéo hom.","Check stability","Shift the pot gently without pulling the stem."],
    ],
    faqs: [
      ["Có thể dùng lá rời?","Ngọc bích cũng giâm được từ lá nguyên.","Can I use loose leaves?","Jade also grows from intact leaf cuttings."],
      ["Có cần cắm sâu khi lệch?","Dùng điểm tựa trước để giữ lá khỏi mặt đất.","Bury a leaning stem deeper?","Try a support first to keep leaves off the mix."],
    ],
    metrics: [
      ["Vùng kiểm tra","Check areas","2","Gốc và sẹo lá","Base and leaf scars"],
      ["Hom mỗi chậu","Cuttings per pot","1","Gợi ý theo dõi","Suggested trial"],
    ],
    comparisonTable: {"headersVi":["Quan sát","Nguyên nhân có thể","Cách làm"],"headersEn":["Observation","Possible cause","Action"],"rowsVi":[["Lá chạm đất","Chân ngắn","Gỡ lá thấp"],["Cành nghiêng","Nặng ngọn","Chống tạm"],["Gốc ướt","Mới cắt","Hong thêm"]],"rowsEn":[["Leaves on mix","Short base","Clear lower leaves"],["Leaning","Top heavy","Stake"],["Wet base","Fresh cut","Air longer"]]},
    related: ["chon-sen-da-de-nhan-giong","cat-ngon-sen-da-vuon-dai","tuoi-sen-da-sau-ra-re"],
    references: [sources[3], sources[0]],
  }),
  guide({
    slug: "tach-cay-con-nha-dam",
    group: "nhan-giong-tung-cay",
    title: ["Tách cây con nha đam sao cho giữ được rễ","Separating aloe pups with roots intact"],
    subtitle: ["Lần theo rễ trước khi cắt phần nối.","Trace roots before cutting the connection."],
    summary: ["Phân biệt chồi còn phụ thuộc cây mẹ với cây con có thể ra chậu.","Distinguish a dependent shoot from a pup ready for its own pot."],
    answer: ["Nhấc cả bầu, tìm rễ mọc từ gốc cây con. Gỡ nhẹ hoặc cắt phần nối bằng dụng cụ sạch, giữ rễ đi cùng cây con rồi trồng vào chậu thoát nước.","Lift the root ball and find roots emerging from the pup. Ease the pup away or cut the link with clean tools, keeping its roots attached. Pot into a draining container."],
    alt: ["Bụi nha đam trong chậu và cây con có rễ bên cạnh","A potted aloe clump beside a rooted pup"],
    tags: ["succulents","Aloe vera"],
    sections: [
      ["Nhìn dưới mặt đất","Hai cây con cùng chiều cao có thể mang lượng rễ khác nhau. Đỡ bầu khi nghiêng chậu, gạt dần giá thể quanh khe giữa cây mẹ và con. Lần theo rễ tới gốc để tránh nhầm rễ mẹ chạy ngang.","Look below the surface","Equal-height pups can have different root systems. Support the root ball as you tilt the pot and gently clear mix from the gap. Trace each root to its origin to avoid mistaking a crossing parent root for a pup root."],
      ["Gỡ từ ngoài vào","Bắt đầu bằng cây ở rìa dễ tiếp cận. Nếu rễ quấn nhau, gỡ phần đầu tự do trước. Khi nhìn rõ đoạn nối còn giữ hai cây, cắt đúng đoạn đó thay vì giật lá lên.","Work from the edge","Start with an accessible outer pup. If roots intertwine, free the loose ends first. When you can see the bridge still holding the plants together, cut that link rather than pulling upward on leaves."],
      ["Theo dõi cây mới tách","Chọn chậu vừa rễ, lấp nhẹ quanh gốc, để tâm lá trên mặt. Với cây tách còn rễ nguyên, tưới nhẹ rồi để ráo. Quan sát lá giữa trong vài tuần để nhận biết cây bắt đầu tự lớn.","Watch the new division","Fit the pot to the roots, fill gently and keep the crown exposed. Water a division with intact roots lightly and let it drain. Watch the central leaves over the next few weeks for independent growth."],
    ],
    steps: [
      ["Chọn","Ưu tiên cây ngoài rìa có rễ riêng.","Select","Favor a rooted outer pup."],
      ["Tách","Giữ gốc cây con khi gỡ rễ.","Separate","Support the base while untangling roots."],
      ["Trồng","Đặt rễ xuôi, giữ tâm lá thoáng.","Pot","Guide roots down and keep the center clear."],
    ],
    faqs: [
      ["Chưa thấy rễ riêng thì sao?","Giữ chồi trên mẹ để chờ thêm.","No roots of its own?","Leave the pup attached for longer."],
      ["Có cần tách hết bụi?","Chỉ lấy cây đã sẵn sàng và dễ gỡ.","Divide the whole clump?","Take only ready, accessible pups."],
    ],
    metrics: [
      ["Điểm kiểm tra","Checkpoints","2","Rễ và phần nối","Roots and link"],
      ["Cây mỗi chậu","Pups per pot","1","Để theo dõi riêng","For individual checks"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Quyết định","Lưu ý"],"headersEn":["Sign","Decision","Note"],"rowsVi":[["Rễ riêng","Tách","Đỡ gốc"],["Rễ đan","Gỡ","Từ đầu rễ"],["Chưa rõ gốc","Chờ","Không kéo"]],"rowsEn":[["Own roots","Divide","Support base"],["Tangled","Untangle","Free ends first"],["Hidden base","Wait","Avoid pulling"]]},
    related: ["chon-sen-da-de-nhan-giong","chon-chau-nong-sen-da","tuoi-sen-da-sau-ra-re"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "tuoi-sen-da-sau-ra-re",
    group: "cham-soc-cay-giong",
    title: ["Tưới sen đá đã bén rễ khi nào và bao nhiêu?","When and how much to water established succulents"],
    subtitle: ["Theo dõi độ khô của bầu thay cho lịch cố định.","Track root ball dryness to time watering."],
    summary: ["Dùng sức nặng chậu và đường nước thoát để kiểm tra một lần tưới.","Use pot weight and drainage to check each watering."],
    answer: ["Với sen đá hoa thị đã ổn định rễ, đợi bầu khô rồi tưới ướt đều và để ráo hoàn toàn. Đổ hết nước trong đĩa. Lá đang giâm cần cách chăm khác.","For established rosette succulents, let the mix dry, then wet it evenly and drain fully. Empty the saucer. Leaf cuttings need different care."],
    alt: ["Vòi bình tưới hướng sát mép chậu sen đá","Watering spout near the edge of a succulent pot"],
    tags: ["succulents","watering cycles"],
    sections: [
      ["Tạo mốc bằng chính chậu đó","Nhấc chậu sau khi tưới và để ráo. Lần sau, khi giá thể đã khô cả phía dưới, nhấc lại để nhớ độ nhẹ. Tránh so chậu nhựa với chậu đất nung vì riêng vỏ chậu đã khác cân nặng.","Use the same pot as a reference","Lift the pot after watering and draining. Lift it again when the lower mix has dried to learn the lighter feel. Comparing plastic with clay is misleading because container weights differ."],
      ["Kiểm tra giữa bầu","Nếu nước lập tức trượt dọc thành, thử kiểm tra phần giữa sau khi ráo. Khi lõi còn khô, tưới chậm quanh mặt giá thể cho nước thấm đều. Đợi nước chảy hết trước khi đặt lại vào vỏ chậu.","Check the center","If water immediately runs down the wall, check the center after drainage. When the core remains dry, apply water slowly around the surface for even penetration. Wait for runoff to stop before replacing the outer pot."],
      ["Khi lá nhăn mà đất ướt","Rễ bị tổn thương do ẩm kéo dài cũng có thể làm lá nhăn. Tạm ngừng tưới, kiểm tra lỗ đáy và rễ. Tách chậu có gốc mềm để đánh giá riêng, tránh tưới cả khay theo một cây.","Wrinkles in wet mix","Roots damaged by prolonged wetness can also leave foliage shriveled. Pause watering and inspect drainage and roots. Set pots with soft bases aside for individual assessment instead of watering the whole tray for one plant."],
    ],
    steps: [
      ["Nhấc chậu","Đối chiếu với lúc đã khô.","Lift","Compare with the dry reference."],
      ["Tưới đều","Làm ướt toàn bầu khi đã khô.","Water evenly","Wet the whole root ball once dry."],
      ["Để ráo","Kiểm tra cả đĩa và chậu ngoài.","Drain","Check saucer and outer pot."],
    ],
    faqs: [
      ["Có dùng chung lượng nước?","Cỡ bầu và giá thể quyết định lượng cần để thấm đều.","Use a fixed volume?","Root ball size and mix affect the volume needed."],
      ["Chỉ phun mặt được không?","Phun mặt dễ để phần rễ sâu vẫn khô.","Is misting enough?","Surface mist can leave deeper roots dry."],
    ],
    metrics: [
      ["Mốc cân tay","Weight references","2","Khô và sau ráo","Dry and drained"],
      ["Nước đọng","Standing water","0","Sau khi đổ đĩa","After emptying saucer"],
    ],
    comparisonTable: {"headersVi":["Bầu","Lá","Việc làm"],"headersEn":["Mix","Leaves","Action"],"rowsVi":[["Khô","Hơi nhăn","Tưới đều"],["Ẩm","Căng","Chờ"],["Ướt lâu","Nhăn","Kiểm tra rễ"]],"rowsEn":[["Dry","Slightly wrinkled","Water evenly"],["Damp","Firm","Wait"],["Persistently wet","Wrinkled","Inspect roots"]]},
    related: ["chon-chau-nong-sen-da","tach-cay-con-nha-dam","sen-da-thieu-sang-hay-chay-nang"],
    references: [sources[1], sources[2]],
  }),
  guide({
    slug: "sen-da-thieu-sang-hay-chay-nang",
    group: "cham-soc-cay-giong",
    title: ["Sen đá thiếu sáng hay bị cháy nắng?","Low light or sunscald on succulents?"],
    subtitle: ["Đọc hình dáng lá mới cùng lịch chuyển chậu.","Read new growth alongside recent changes in location."],
    summary: ["Phân biệt thân vươn nhạt màu với mảng nâu xuất hiện sau khi tăng nắng.","Distinguish pale stretched growth from tan patches after stronger exposure."],
    answer: ["Lá mới thưa, nhạt và thân dài dần thường gợi ý thiếu sáng. Mảng nâu khô sau khi đưa cây từ trong nhà ra nắng gắt gợi ý cháy nắng. Kiểm tra cả thời điểm và vị trí tổn thương.","Pale, widely spaced new leaves on lengthening stems suggest low light. Dry tan patches after a sudden move into strong sun suggest sunscald. Check both timing and injury location."],
    alt: ["Cây mọng nước thân vươn cạnh hoa thị gọn bên cửa sổ","Stretched succulent beside a compact rosette at a window"],
    tags: ["succulents","sunscald"],
    sections: [
      ["Chụp ngang cùng một cây","Khoảng lá tự nhiên khác nhau giữa các loài. So ảnh cũ với phần ngọn hiện tại của cùng cây. Ở Echeveria, lá có thể xòe phẳng và nhạt màu dần khi góc đặt quá tối.","Compare side views of one plant","Natural spacing varies by species. Compare an older photo with the current tip of the same plant. In a dim spot, Echeveria leaves can gradually flatten outward and lose color."],
      ["Nhớ lần đổi chỗ","Ngày chuyển từ kệ trong nhà ra ban công rất đáng ghi lại. Xem mặt hứng nắng chiều có xuất hiện mảng vàng nâu khô không. Nếu vết mềm ướt hoặc tiếp tục lan ở nơi râm, cần kiểm tra nguyên nhân khác.","Recall the move","Record the day a plant leaves the indoor shelf for the balcony. Look for dry tan patches on the side facing afternoon sun. Soft wet lesions or spreading damage in shade call for further investigation."],
      ["Đánh giá bằng lá mọc sau","Chuyển cây thiếu sáng tới nơi sáng tán xạ hơn theo từng bước. Với cây nghi cháy, che nắng chiều trực tiếp. Mô đã cháy chết không xanh trở lại, nên đánh dấu mép vết trên ảnh để theo dõi phần mới.","Judge subsequent growth","Move dim-grown plants gradually into brighter indirect light. Shield suspected burns from direct afternoon sun. Dead scorched tissue cannot turn green again, so mark patch boundaries on a photo to monitor new damage."],
    ],
    steps: [
      ["Ghi hướng","Đánh dấu phía quay ra cửa.","Note orientation","Mark the window side."],
      ["So ảnh","Nhìn khoảng lá và rìa mảng nâu.","Compare photos","Check leaf gaps and patch edges."],
      ["Điều chỉnh","Thay đổi ánh sáng từ từ.","Adjust","Change exposure gradually."],
    ],
    faqs: [
      ["Thân cũ có ngắn lại?","Phần đã vươn có thể vẫn dài dù lá mới gọn hơn.","Will old stems shorten?","Stretched portions may stay long despite compact new growth."],
      ["Lá đáy khô là cháy nắng?","Lá già phía dưới cũng khô tự nhiên.","Are dry bottom leaves sunburned?","Older lower leaves can dry naturally."],
    ],
    metrics: [
      ["Góc ảnh","Photo angles","2","Trên và ngang","Top and side"],
      ["Cây đối chiếu","Reference plant","1","Theo dõi cùng cây","Track the same plant"],
    ],
    comparisonTable: {"headersVi":["Biểu hiện","Bối cảnh","Ưu tiên"],"headersEn":["Sign","Context","Priority"],"rowsVi":[["Thân dài","Góc tối","Tăng sáng dần"],["Mảng khô","Nắng mới","Che chiều"],["Vết mềm","Đất ướt","Kiểm tra thêm"]],"rowsEn":[["Long stem","Dim corner","Brighten gradually"],["Dry patch","New exposure","Afternoon shade"],["Soft lesion","Wet mix","Investigate"]]},
    related: ["chon-chau-nong-sen-da","cat-ngon-sen-da-vuon-dai","tuoi-sen-da-sau-ra-re"],
    references: [sources[2], sources[1]],
  }),
  guide({
    slug: "gia-theo-co-chau-sen-da",
    group: "kinh-doanh-cay-giong",
    title: ["Đổi cỡ chậu sen đá nên tăng giá bao nhiêu?","How much more should a larger succulent pot cost?"],
    subtitle: ["Tách tiền vỏ chậu khỏi công sang chậu và chỗ nuôi thêm.","Separate container cost from labor and extra bench use."],
    summary: ["So hai phương án bán cùng một cây và tính phần chênh cần thu.","Compare two ways to sell the same plant and calculate the required premium."],
    answer: ["Ví dụ giả định, đổi chậu làm chi phí mỗi cây tăng 12 nghìn đồng. Muốn giữ nguyên số tiền còn lại mỗi cây, giá bán cần tăng tương ứng nếu các phí khác không đổi.","In this example, upgrading adds VND 12 thousand per plant. Raise the price by that amount to preserve the same cash margin if other charges stay constant."],
    alt: ["Hai cỡ chậu sen đá cạnh sổ và bút chì","Two succulent pot sizes beside a notebook and pencil"],
    tags: ["succulents","pot size pricing"],
    sections: [
      ["Đặt cùng điểm xuất phát","Giả sử một lứa có 20 cây cùng hạng, bán hết tại vườn. Mọi số tiền dưới đây tính bằng nghìn đồng. Mỗi cây trong chậu nhỏ tốn 18 gồm cây giống, chậu, giá thể, công và chi phí chung. Giá giả định 25 còn lại 7.","Set a common baseline","Assume a batch of 20 uniform plants sold out at the nursery. All amounts below are in thousands of VND. Each small pot costs 18 including plant, pot, mix, labor and overhead. A hypothetical price of 25 leaves 7."],
      ["Tính phần phát sinh","Giữ nguyên chi phí đã trả cho chậu nhỏ và giả sử chưa thu hồi được vỏ cũ. Thêm chậu mới 6, giá thể 2, công 3 và phần kệ tăng thêm trong tuần chờ bán 1. Tổng mới 30 mỗi cây. Nếu dùng lại vỏ cũ, ghi khoản tiết kiệm thực tế riêng.","Price the change","Keep the original pot cost and assume no recovery from used containers. Add 6 for the new pot, 2 for mix, 3 for labor and 1 for extra bench use during the holding week. Total cost becomes 30 per plant. Record actual reuse savings separately."],
      ["So hai mức chào","Nếu chỉ tăng giá bằng tiền chậu mới, giá 31 còn lại 1. Muốn giữ khoản 7, cần thu 37. Đổi cả lứa cần tính thêm 240 chi phí. Ví dụ chưa gồm thuế, giao hàng, phí sàn hoặc cây tồn và không phản ánh báo giá thị trường.","Compare two quotes","Adding only the pot price gives a selling price of 31 and leaves 1. Retaining 7 requires 37. Upgrading the entire batch adds 240 in costs. The example excludes taxes, delivery, platform fees and unsold stock and uses no market quotes."],
    ],
    steps: [
      ["Lập phiếu","Ghi chi phí đã có của từng cây.","List costs","Record costs already incurred per plant."],
      ["Ghi công","Bấm giờ sang chậu cả lứa rồi chia đều.","Time labor","Time the whole batch and divide by units."],
      ["Thử bán","Ghi số bán từng cỡ trước khi đổi hết.","Test demand","Track sales by size before converting all stock."],
    ],
    faqs: [
      ["Cùng tiền còn lại là cùng tỷ lệ lãi?","Không. Giá bán lớn hơn làm tỷ lệ trên doanh thu giảm nếu số tiền giữ nguyên.","Same margin amount means same rate?","No. The same amount divided by a higher price gives a lower rate."],
      ["Nếu khách tự mang chậu?","Bỏ tiền mua chậu mới, vẫn tính công và vật tư.","Customer supplies a pot?","Omit the new pot purchase but count labor and supplies."],
    ],
    metrics: [
      ["Chi phí tăng","Added cost","12","Nghìn đồng mỗi cây","Thousand VND per plant"],
      ["Số cây","Plants","20","Lứa giả định","Example batch"],
    ],
    comparisonTable: {"headersVi":["Phương án","Giá bán","Còn lại"],"headersEn":["Option","Price","Remainder"],"rowsVi":[["Chậu nhỏ","25","7"],["Chỉ cộng vỏ","31","1"],["Cộng đủ","37","7"]],"rowsEn":[["Small pot","25","7"],["Pot only","31","1"],["Full increment","37","7"]]},
    related: ["chon-chau-nong-sen-da","tinh-dien-tich-ke-sen-da","gia-von-chau-rau-gia-vi"],
    references: [sources[4], sources[5]],
  }),
  guide({
    slug: "tinh-dien-tich-ke-sen-da",
    group: "kinh-doanh-cay-giong",
    title: ["Kệ ươm sen đá đặt vừa bao nhiêu chậu?","How many succulent pots will fit on a bench?"],
    subtitle: ["Đo cả tán lá và chỗ trống cần cho thao tác.","Measure foliage spread and working clearance."],
    summary: ["Tính theo hàng và cột, sau đó kiểm tra tuần cần giãn chậu.","Count rows and columns, then check the week when spacing changes."],
    answer: ["Ví dụ kệ hữu dụng 120 × 60 cm xếp ô vuông cạnh 10 cm được 72 chậu. Khi tăng cạnh ô lên 15 cm chỉ còn 32 chỗ. Đây là giả định bố trí, cần đo lại theo tán thực.","A usable 120 × 60 cm bench holds 72 pots in 10 cm square cells. Increasing cell width to 15 cm leaves 32 spaces. These layout assumptions should be checked against actual canopy spread."],
    alt: ["Các hàng sen đá trên kệ gỗ cạnh thước dây","Rows of succulents on a wooden bench with a tape measure"],
    tags: ["succulents","bench spacing"],
    sections: [
      ["Đo phần thực dùng","Trừ mép chắn, cột và dải dành cho thao tác trước khi đo hình chữ nhật còn lại. Với chậu tròn, lấy kích thước lớn nhất giữa tán, đĩa và miệng chậu rồi cộng khoảng trống để nhấc cây. Dùng số đó làm cạnh ô thử.","Measure usable space","Exclude rails, posts and working strips before measuring the remaining rectangle. For round pots take the widest of canopy, saucer and rim, then allow finger clearance. Use the result as a trial square width."],
      ["Làm tròn xuống từng chiều","Với ô 14 cm trên kệ trên, chiều dài chỉ đủ 8 ô và chiều sâu đủ 4 ô. Nhân lại được 32. Chia thẳng diện tích kệ cho diện tích ô có thể đếm thừa vì các dải hẹp còn lại nằm ở hai mép khác nhau.","Round down each axis","With 14 cm cells on this bench, only 8 fit along the length and 4 across the depth. Multiplying gives 32. Dividing total area by cell area can overcount because leftover strips lie along different edges."],
      ["Lập lịch giãn chậu","Giả sử 48 cây chiếm ô 10 cm trong 2 tuần rồi chuyển sang ô 15 cm trong 3 tuần. Giai đoạn sau thiếu 16 chỗ. Nếu giữ đủ cây, diện tích ô cộng theo thời gian là 4,2 mét vuông tuần. Kiểm tra cả sức chứa từng tuần trước khi nhận đơn.","Schedule wider spacing","Assume 48 plants use 10 cm cells for 2 weeks and then 15 cm cells for 3 weeks. The later stage is short by 16 spaces. Keeping all plants requires 4.2 square meter-weeks of cell area in total. Check capacity each week before taking orders."],
    ],
    steps: [
      ["Đo","Ghi chiều dài và chiều sâu hữu dụng.","Measure","Record usable length and depth."],
      ["Xếp thử","Nhấc chậu giữa mà không chạm tán bên.","Test","Lift a central pot without brushing adjacent foliage."],
      ["Đặt chỗ","Dành kệ phụ trước tuần giãn cây.","Reserve","Secure extra space before widening gaps."],
    ],
    faqs: [
      ["Sao ô rộng hơn mà số chậu không đổi?","Số hàng và cột nguyên có thể vẫn giữ nguyên.","Why can wider cells give the same count?","Whole row and column counts can stay unchanged."],
      ["Có áp dụng cho xếp so le?","Bảng dùng lưới vuông. Xếp so le cần thử riêng từng hàng.","Does this cover staggered rows?","The table uses a square grid. Test offset rows separately."],
    ],
    metrics: [
      ["Chỗ thiếu","Missing spaces","16","Giai đoạn giãn chậu","Wider spacing stage"],
      ["Tuần theo dõi","Weeks tracked","5","Cả hai giai đoạn","Both stages"],
    ],
    comparisonTable: {"headersVi":["Cạnh ô (cm)","Cột × hàng","Chậu"],"headersEn":["Cell (cm)","Columns × rows","Pots"],"rowsVi":[["10","12 × 6","72"],["14","8 × 4","32"],["15","8 × 4","32"]],"rowsEn":[["10","12 × 6","72"],["14","8 × 4","32"],["15","8 × 4","32"]]},
    related: ["chon-chau-nong-sen-da","gia-theo-co-chau-sen-da","chi-phi-cho-ke-uom"],
    references: [sources[5], sources[4]],
  }),
];
