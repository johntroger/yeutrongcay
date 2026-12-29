import { ArticleFullContent, ArticleReference, ComparisonTable } from '../types';

type Pair = [string, string];
type BilingualBlock = [string, string, string, string];
type Group = 'bat-dau-vuon-uom' | 'ky-thuat-nhan-giong' | 'nhan-giong-tung-cay' | 'cham-soc-cay-giong' | 'kinh-doanh-cay-giong';
const sources: ArticleReference[] = [
  {
    "title": "How to grow strawberries",
    "url": "https://www.rhs.org.uk/fruit/strawberries/grow-your-own",
    "source": "Royal Horticultural Society"
  },
  {
    "title": "How strawberry plants grow",
    "url": "https://extension.umn.edu/agriculture/specialty-crops/commercial-fruit-production/strawberry-farming/how-strawberry-plants-grow",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Growing strawberries in the home garden",
    "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/growing-strawberries-in-the-home-garden",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "Southern Regional Strawberry Plasticulture Production Guide",
    "url": "https://content.ces.ncsu.edu/southern-regional-strawberry-plasticulture-production-guide",
    "source": "NC State Extension"
  },
  {
    "title": "Day-neutral strawberries",
    "url": "https://extension.umn.edu/agriculture/specialty-crops/commercial-fruit-production/strawberry-farming/day-neutral-strawberries",
    "source": "University of Minnesota Extension"
  },
  {
    "title": "The New Economics of Greenhouse Production",
    "url": "https://ellisonchair.tamu.edu/files/2013/09/Combined-costing-series.pdf",
    "source": "Texas A&M University, Ellison Chair"
  },
  {
    "title": "Enterprise Budgeting",
    "url": "https://www.extension.umd.edu/resource/enterprise-budgeting",
    "source": "University of Maryland Extension",
    "publishedDate": "2021-03-30"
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

export const NURSERY_STRAWBERRIES: ArticleFullContent[] = [
  guide({
    slug: "phan-biet-ngo-va-cuong-hoa-dau-tay",
    group: "bat-dau-vuon-uom",
    title: ["Phân biệt ngó dâu tây với cuống hoa","Telling strawberry runners from flower stalks"],
    subtitle: ["Lần từ gốc đến đầu ngọn trước khi cắt.","Trace each stem before cutting."],
    summary: ["Nhìn đốt, cụm lá và nụ để chọn đúng phần làm giống.","Use nodes, leaves and buds to identify propagation material."],
    answer: ["Ngó là thân bò có thể tạo cây con ở đốt. Cuống hoa mang nụ, hoa hoặc quả non. Khi đầu ngọn chưa rõ hình dạng, giữ lại để quan sát thêm.","A runner is a creeping stem that can form plantlets at nodes. Flower stalks carry buds, flowers or young fruit. Wait if the tip is still indistinct."],
    alt: ["Dâu tây có hoa trắng và ngó bò ngang mang cây con","White strawberry flowers and a horizontal runner bearing a plantlet"],
    tags: ["strawberry","stolons"],
    sections: [
      ["Bắt đầu ở tâm bụi","Vạch nhẹ các lá già để nhìn phần thân ngắn sát mặt đất. Từ đây có thể mọc cả lá, ngó và cụm hoa. Lần từng cuống riêng tới tận đầu, nhất là khi hai chậu mọc xen nhau.","Start at the crown","Part older leaves to see the short stem near the soil. Leaves, runners and flowers can all emerge here. Follow each stalk to its tip, especially where adjacent pots overlap."],
      ["Tìm một tâm lá mới","Ngó thường vượt khỏi mép chậu. Tại đốt có thể thấy cụm lá nhỏ và sau đó là rễ khi tiếp xúc giá thể. Cuống lá dài cũng có thể rủ xuống nhưng kết thúc ở một lá kép.","Look for another growing point","A runner often crosses the rim. A node may carry a tiny leaf cluster and later roots on contact with mix. A drooping leaf stalk ends in a single compound leaf."],
      ["Đánh dấu đúng cây mẹ","Nếu muốn lấy giống, đặt chậu nhỏ dưới đốt có cây con rồi ghi mã cây mẹ. Đừng dùng màu đỏ của thân làm tiêu chí duy nhất. Chụp lại đầu ngọn còn nghi ngờ và so với lần kiểm tra sau.","Mark the parent","For propagation place a small pot beneath the plantlet node and record the parent code. Stem redness alone is unreliable. Photograph uncertain tips for comparison at the next check."],
    ],
    steps: [
      ["Lần thân","Tìm nơi xuất phát.","Trace","Find the origin."],
      ["Xem đầu","Phân biệt nụ với lá non.","Inspect","Distinguish buds from leaves."],
      ["Ghi mã","Đánh dấu chậu nhận cây.","Label","Mark the receiving pot."],
    ],
    faqs: [
      ["Ngó chưa rễ có cắt?","Giữ nối với mẹ khi ghim chậu.","Cut an unrooted runner?","Leave it attached while layering."],
      ["Giống nào cũng có ngó?","Một số giống dâu núi không ra ngó.","Do all varieties run?","Some alpine varieties do not."],
    ],
    metrics: [
      ["Điểm nhìn","Checks","2","Gốc và đầu","Origin and tip"],
      ["Mã mẹ","Parent code","1","Mỗi chậu con","Per daughter pot"],
    ],
    comparisonTable: {"headersVi":["Đầu ngọn","Bộ phận","Xử lý"],"headersEn":["Tip","Part","Action"],"rowsVi":[["Cây con","Ngó","Ghim"],["Nụ","Cuống hoa","Giữ dấu"],["Lá kép","Cuống lá","Để lại"]],"rowsEn":[["Plantlet","Runner","Pin"],["Bud","Flower stalk","Mark"],["Compound leaf","Petiole","Leave"]]},
    related: ["ghim-ngo-dau-tay-vao-chau","khi-nao-cat-ngo-dau-tay","ngat-hoa-dau-tay-cay-moi-trong"],
    references: [sources[1], sources[0]],
  }),
  guide({
    slug: "dau-tay-re-tran-hay-cay-bau",
    group: "bat-dau-vuon-uom",
    title: ["Mua dâu tây rễ trần hay cây có bầu?","Bare-root strawberries or rooted plugs?"],
    subtitle: ["Chọn theo cách nhận cây và khả năng trồng ngay.","Match the stock to your planting arrangements."],
    summary: ["So cách kiểm tra rễ, cổ cây và độ sâu khi xuống giống.","Compare roots, crown inspection and planting depth."],
    answer: ["Cây bầu dễ giữ nguyên khối rễ khi trồng ít chậu. Cây rễ trần thuận tiện để xem từng bộ rễ nhưng cần chuẩn bị sẵn luống và xác định đúng vị trí cổ cây.","Plugs keep roots together for small pot plantings. Bare roots are easy to inspect individually but call for a prepared bed and careful crown placement."],
    alt: ["Dâu tây rễ trần cạnh cây có bầu rễ liền khối","Bare-root strawberry beside an intact rooted plug"],
    tags: ["strawberry","plug plants"],
    sections: [
      ["Hỏi trạng thái cây","Rễ trần mô tả cách giao cây. Có lô đang ngủ nghỉ trông nhỏ và nâu, có lô mới nhổ vẫn mang lá. Hỏi người bán thuộc nhóm nào trước khi dùng màu lá để đánh giá cả kiện.","Ask about growth stage","Bare root describes the supply format. Dormant plants can look small and brown while fresh digs may retain leaves. Ask which type is arriving before grading a shipment by foliage."],
      ["Kiểm tra bầu mẫu","Nhờ người bán nhấc thử một cây bằng cách đỡ từ đáy ô. Rễ nên đan giữ giá thể thành khối, tâm cây lộ rõ. Nếu bầu rã ngay, hỏi cây đã được nuôi trong khay bao lâu.","Inspect a sample plug","Ask the seller to ease one plant out from below. Roots should hold the mix together with the growing point visible. If the plug crumbles, ask how long it has been in the tray."],
      ["Chuẩn bị nơi nhận","Với cây đang lớn trong bầu, giữ độ sâu cũ khi chuyển. Với rễ trần, tìm đoạn thân ngắn giữa rễ và cuống lá rồi canh phần giữa ngang mặt đất. Tách hai nhóm khi hướng dẫn người trồng.","Prepare the site","Keep growing plugs at their former depth. On bare roots find the short crown between roots and leaf stalks and align its middle with the soil. Brief planting crews separately for each type."],
    ],
    steps: [
      ["Hỏi","Xác nhận giống và dạng cây.","Ask","Confirm variety and stock type."],
      ["Xem","So vài cây ở nhiều vị trí.","Inspect","Sample different positions."],
      ["Chọn","Căn theo chỗ trồng đã sẵn sàng.","Choose","Match prepared space."],
    ],
    faqs: [
      ["Cây bầu có cần gỡ sạch đất?","Giữ bầu khỏe nguyên khối.","Wash mix off plugs?","Keep sound plugs intact."],
      ["Rễ trần luôn ngủ nghỉ?","Cây mới nhổ có thể vẫn đang lớn.","Always dormant?","Fresh digs may be growing."],
    ],
    metrics: [
      ["Dạng cây","Formats","2","Bầu và rễ trần","Plug and bare root"],
      ["Cây mẫu","Sample plant","1","Tối thiểu để xem bầu","Minimum for checking a plug"],
    ],
    comparisonTable: {"headersVi":["Dạng","Xem","Mốc trồng"],"headersEn":["Type","Check","Depth guide"],"rowsVi":[["Bầu","Khối rễ","Mặt bầu"],["Rễ trần","Cổ","Giữa cổ"],["Chưa rõ","Nhãn","Hỏi lại"]],"rowsEn":[["Plug","Root ball","Plug surface"],["Bare","Crown","Midpoint"],["Unclear","Label","Ask"]]},
    related: ["gieo-hat-dau-tay-nui","trong-dau-tay-re-tran","tuoi-dau-tay-chau-nho"],
    references: [sources[2], sources[3]],
  }),
  guide({
    slug: "ghim-ngo-dau-tay-vao-chau",
    group: "ky-thuat-nhan-giong",
    title: ["Ghim ngó dâu tây vào chậu khi còn nối cây mẹ","Rooting a strawberry runner in a neighboring pot"],
    subtitle: ["Đưa chậu tới dưới cây con để ngó không bị kéo căng.","Bring the pot to the plantlet to avoid tension."],
    summary: ["Cố định đốt mang lá, giữ ẩm và chừa tâm cây thoáng.","Anchor the leafy node, maintain moisture and leave the crown clear."],
    answer: ["Đặt chậu giá thể cạnh cây mẹ. Ghim nhẹ đoạn ngó sát cây con bằng dây uốn chữ U để gốc chạm mặt ẩm. Giữ dây nối với mẹ tới khi cây con ra rễ.","Set a pot of mix beside the parent. Use a U-shaped wire to secure the runner beside the plantlet so its base touches moist mix. Keep it connected until rooted."],
    alt: ["Ngó dâu tây từ cây mẹ sang chậu nhỏ bên cạnh","Strawberry runner reaching a smaller pot beside its parent"],
    tags: ["strawberry","runner layering"],
    sections: [
      ["Canh cao độ","Đặt chậu nhận ở nơi ngó tự vươn tới. Nếu chậu mẹ cao hơn nhiều, kê chậu con trên mặt đỡ vững. Thử buông tay xem đốt có bật khỏi mặt giá thể hay bị thành chậu gập lại.","Align the pots","Position the pot within natural reach. Raise a lower receiving pot on a stable support. Release the runner and see whether it springs off the surface or kinks against the rim."],
      ["Đặt ghim","RHS gợi ý đoạn dây dài khoảng 15 cm uốn thành chữ U. Cho hai chân ghim xuống hai bên ngó, tránh xuyên thân. Ấn vừa đủ để đốt chạm giá thể, không ép lên lá non.","Place the peg","RHS suggests bending about 15 cm of wire into a U. Insert the legs on either side without piercing the stem. Press just enough for contact, keeping young leaves free."],
      ["Xem lại sau tưới","Giữ giá thể hơi ẩm và kiểm tra điểm chạm sau khi nước làm mặt chậu lún. Bù ít giá thể dưới gốc nếu xuất hiện khe hở. Ghi ngày ghim để phân biệt các đợt trên cùng cây mẹ.","Recheck after watering","Keep mix slightly moist and check contact after settling. Fill gaps beneath the base with a little mix. Date each peg to distinguish batches on the same parent."],
    ],
    steps: [
      ["Kê chậu","Để ngó hơi chùng.","Position","Allow slight slack."],
      ["Ghim","Tránh tâm lá.","Pin","Spare the crown."],
      ["Xem lại","Kiểm tra sau tưới.","Recheck","Inspect after watering."],
    ],
    faqs: [
      ["Có lấp kín đốt?","Giữ tâm lá trên mặt.","Bury the node?","Keep the growing point exposed."],
      ["Ngó ngắn thì sao?","Kê chậu gần hơn hoặc chờ dài thêm.","Runner too short?","Move closer or wait."],
    ],
    metrics: [
      ["Dây (cm)","Wire (cm)","15","Trước khi uốn","Before bending"],
      ["Cây mỗi chậu","Plant per pot","1","Gợi ý","Suggested"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Nguyên nhân","Sửa"],"headersEn":["Sign","Cause","Fix"],"rowsVi":[["Căng","Xa","Kê gần"],["Bật lên","Hở","Bù đất"],["Lún","Ghim sâu","Nới"]],"rowsEn":[["Taut","Distance","Move closer"],["Lifted","Gap","Fill"],["Sunken","Deep peg","Loosen"]]},
    related: ["phan-biet-ngo-va-cuong-hoa-dau-tay","khi-nao-cat-ngo-dau-tay","tuoi-dau-tay-chau-nho"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "khi-nao-cat-ngo-dau-tay",
    group: "ky-thuat-nhan-giong",
    title: ["Khi nào cắt ngó để tách cây dâu tây con?","When to cut a strawberry runner free"],
    subtitle: ["Kiểm tra rễ trước khi dùng kéo.","Check roots before reaching for snips."],
    summary: ["Phân biệt lá đang xanh nhờ mẹ với bầu đã có rễ riêng.","Distinguish green leaves from an independently rooted plug."],
    answer: ["Chờ cây con có rễ riêng bám vào giá thể rồi mới cắt ngó nối với mẹ. Lá xanh hoặc số ngày từ lúc ghim chưa đủ để quyết định.","Wait until the plantlet has roots anchored in its own mix before cutting the connection. Green leaves or elapsed days alone are insufficient."],
    alt: ["Chậu dâu tây con cạnh kéo và ngó nối với mẹ","Potted strawberry plantlet with snips and a connecting runner"],
    tags: ["strawberry","daughter plants"],
    sections: [
      ["Loại trừ lực giữ của ghim","Đỡ gốc, nhấc ghim nhẹ và quan sát xem đốt có bật lên không. Nếu cây vẫn nằm yên, tìm thêm bằng chứng như rễ ở thành bầu. Một dây ghim chắc có thể khiến cây chưa rễ trông rất vững.","Discount the peg","Support the base and gently lift the peg. Watch whether the node rises. Even if it stays put, look for roots along the plug. A firm peg can make an unrooted plant look secure."],
      ["Tìm rễ mà không nhổ","Nhìn lỗ thoát nước hoặc thành cốc trong nếu có. Với bầu dễ trượt, đỡ đáy và hé nhẹ để xem rễ ôm giá thể. Nếu đất rời và chưa rõ rễ, đặt lại ngay và ghim tiếp.","Inspect without pulling","Check drainage holes or a transparent cup wall. If the plug slides easily, support its base and expose an edge to check root binding. Replace loose mix immediately and pin again if uncertain."],
      ["Cắt rồi theo dõi riêng","Lần theo ngó từ cây con về mẹ để tránh cắt nhầm cuống lá. Cắt phần nối bằng kéo sạch, ghi ngày và để chậu ở chỗ quen thuộc. Kiểm tra độ ẩm và độ căng lá trước khi chuyển đi.","Cut and monitor","Trace the runner toward the parent to avoid cutting a leaf stalk. Sever with clean snips, date the pot and keep it in its familiar location. Check moisture and leaf firmness before moving it."],
    ],
    steps: [
      ["Nới ghim","Đỡ gốc khi tháo.","Loosen","Support the base."],
      ["Xem rễ","Tránh kéo lá.","Inspect","Avoid pulling leaves."],
      ["Ghi ngày","Tách ngày ghim và cắt.","Record","Separate pinning and cutting dates."],
    ],
    faqs: [
      ["Rễ chưa ra đáy là chưa được?","Rễ có thể nằm bên trong bầu. Kiểm tra thêm ở thành.","No roots below?","Roots may be inside. Check the sides too."],
      ["Cắt xong giao ngay?","Nên xem cây tự giữ sức sau tách trước.","Ship immediately?","First check independent growth."],
    ],
    metrics: [
      ["Ngày cần ghi","Dates","2","Ghim và cắt","Pinning and separation"],
      ["Bầu mỗi lần","Plug per check","1","Kiểm tra riêng","Individual inspection"],
    ],
    comparisonTable: {"headersVi":["Bầu","Rễ","Xử lý"],"headersEn":["Plug","Roots","Action"],"rowsVi":[["Rời","Chưa rõ","Ghim lại"],["Chắc","Bám","Tách"],["Đã tách","Đang ổn định","Theo dõi"]],"rowsEn":[["Loose","Unclear","Repin"],["Firm","Anchored","Separate"],["Detached","Settling","Monitor"]]},
    related: ["ghim-ngo-dau-tay-vao-chau","tuoi-dau-tay-chau-nho","du-tinh-so-cay-dau-tay-giao-khach"],
    references: [sources[0], sources[3]],
  }),
  guide({
    slug: "gieo-hat-dau-tay-nui",
    group: "nhan-giong-tung-cay",
    title: ["Gieo hạt dâu tây núi khi giống ít ra ngó","Starting alpine strawberries from seed"],
    subtitle: ["Dành chỗ cho cả những hạt mọc muộn.","Leave space for late seedlings."],
    summary: ["Gieo thưa, phủ cát mỏng và tách cây theo từng đợt.","Sow thinly, cover lightly with grit and transplant in waves."],
    answer: ["Một số giống dâu tây núi không ra ngó. Với hạt giống phù hợp, gieo thưa trên giá thể ươm, phủ mỏng cát làm vườn đã rửa và giữ khoảng 18°C theo hướng dẫn RHS.","Some alpine strawberries produce no runners. Sow suitable seeds thinly on seed mix, cover lightly with washed horticultural sand and aim for about 18°C following RHS guidance."],
    alt: ["Khay dâu tây núi non cạnh những quả đỏ nhỏ","Alpine strawberry seedlings beside small red berries"],
    tags: ["strawberry","Fragaria vesca"],
    sections: [
      ["Đọc tên trên gói","Tìm nhóm dâu núi Fragaria vesca và thông tin về khả năng ra ngó. Nếu mục tiêu là giữ đặc điểm của một cây mẹ dâu vườn có ngó, hãy cân nhắc lấy cây con từ ngó thay vì gieo hạt lấy từ quả.","Read the packet","Look for alpine Fragaria vesca and notes on runner habit. To preserve a particular runner-producing garden strawberry, consider rooting its plantlets instead of sowing seeds collected from fruit."],
      ["Chia khay thành dải","Làm ẩm giá thể mịn thoát nước, san phẳng rồi rải thưa từng dải. Phủ cát thật nhẹ, tránh đổ thành đống. Ghi ngày gieo và nhiệt độ đo tại khay để có cơ sở so giữa các lần thử.","Divide the tray","Moisten fine draining mix, level it and sow sparse strips. Sprinkle a light sand cover without heaps. Record the date and temperature at the tray to compare trials."],
      ["Tách theo sức cây","Dâu núi có thể nảy mầm chậm và không đều. Khi cây đầu đủ lớn để nhấc, dùng que nâng phần đất dưới rễ ra chậu riêng. Đánh dấu dải đã lấy để tránh xới nơi hạt khác còn nằm.","Move in stages","Alpine seeds can germinate slowly and unevenly. Once early seedlings are manageable, lift the mix beneath their roots with a dibber into separate pots. Mark cleared strips to avoid disturbing remaining seeds."],
    ],
    steps: [
      ["Chọn hạt","Xem tên giống.","Choose","Check variety."],
      ["Phủ","Rắc cát đều tay.","Cover","Scatter sand evenly."],
      ["Ghi nhận","Đếm cây mới mỗi đợt.","Log","Count each new flush."],
    ],
    faqs: [
      ["Dùng cát xây dựng?","RHS chỉ dẫn dùng cát làm vườn đã rửa.","Builder’s sand?","RHS specifies washed horticultural sand."],
      ["Có bỏ khay khi vài cây đã mọc?","Giữ lại nếu còn hạt đang chờ.","Discard after first sprouts?","Retain areas awaiting emergence."],
    ],
    metrics: [
      ["Nhiệt độ (°C)","Temperature (°C)","18","Tham khảo RHS","RHS guide"],
      ["Giống mỗi khay","Variety per tray","1","Đề xuất","Suggested"],
    ],
    comparisonTable: {"headersVi":["Giai đoạn","Dấu hiệu","Việc làm"],"headersEn":["Stage","Sign","Action"],"rowsVi":[["Gieo","Hạt dồn","Rải thưa"],["Mọc","Không đều","Đánh dấu"],["Tách","Cây đủ lớn","Nâng bầu"]],"rowsEn":[["Sowing","Crowded","Spread"],["Emergence","Uneven","Mark"],["Moving","Manageable","Lift roots"]]},
    related: ["phan-biet-ngo-va-cuong-hoa-dau-tay","dau-tay-re-tran-hay-cay-bau","khay-uom-moc-khong-deu"],
    references: [sources[0], sources[1]],
  }),
  guide({
    slug: "trong-dau-tay-re-tran",
    group: "nhan-giong-tung-cay",
    title: ["Trồng dâu tây rễ trần sâu bao nhiêu?","How deep should bare-root strawberries go?"],
    subtitle: ["Dùng cổ cây làm mốc thay cho độ sâu cố định.","Use the crown to set planting depth."],
    summary: ["Đặt rễ vào hố và kiểm tra lại sau lần tưới đầu.","Position roots and check the level after watering."],
    answer: ["Canh phần giữa cổ cây ngang mặt đất. Rễ được phủ kín, điểm sinh trưởng vẫn nhìn thấy. Điều chỉnh hố theo chiều dài rễ từng cây.","Align the crown midpoint with the soil surface. Cover roots fully and keep the growing point visible. Adjust the hole to each root system."],
    alt: ["Dâu tây rễ trần và bay bên hố trồng","Bare-root strawberry and trowel beside a planting hole"],
    tags: ["strawberry","bare roots"],
    sections: [
      ["Nhận ra cổ cây","Tìm đoạn thân ngắn dày nằm giữa cụm rễ và các cuống lá. Với cây đang ngủ nghỉ, nhìn chồi nhỏ ở đầu trên. Đặt ngang một que qua miệng hố để hình dung mặt đất khi đã lấp.","Find the crown","Locate the short thick stem between roots and leaf stalks. Look for a small upper bud on dormant plants. Bridge the hole with a stick to represent the final soil line."],
      ["Sửa hố trước khi lấp","Giữ phần giữa cổ ngang que, thả rễ xuống. Nếu đầu rễ bị đẩy ngược lên, đào thêm chỗ bên dưới. Lấp dần quanh rễ trong khi giữ cây ở cao độ đã chọn, tránh kéo ngọn lên sau khi nén đất.","Adjust before filling","Hold the crown midpoint at stick level and lower the roots. If tips turn upward, deepen the hole. Backfill gradually while maintaining height to avoid pulling the plant through firmed soil."],
      ["Nhìn lại sau tưới","Đất lún có thể để lộ rễ, còn đất trôi vào giữa bụi có thể vùi chồi. Bù đất quanh rễ hoặc gạt đất khỏi tâm. Nếu cả cây tụt quá sâu, nhẹ nhàng nâng lại cả vùng rễ.","Recheck after watering","Settling can expose roots while displaced soil can cover buds. Add soil around roots or clear the center. If the whole plant sinks too deep, gently lift and reset the root zone."],
    ],
    steps: [
      ["Ướm","Dùng que ngang miệng hố.","Gauge","Bridge the hole."],
      ["Lấp","Giữ cổ đúng vị trí.","Fill","Keep crown in place."],
      ["Tưới","Kiểm tra lại mặt đất.","Water","Inspect the soil line."],
    ],
    faqs: [
      ["Trồng nông có sao?","Cổ quá cao dễ mất nước.","Too shallow?","High crowns can dry out."],
      ["Trồng sâu hơn để đứng vững?","Chôn sâu có thể cản lá mới mọc.","Plant deeper for support?","Burial can block new growth."],
    ],
    metrics: [
      ["Mốc nhìn","Landmarks","3","Rễ, cổ, chồi","Roots, crown, bud"],
      ["Lần kiểm","Checks","2","Trước và sau tưới","Before and after watering"],
    ],
    comparisonTable: {"headersVi":["Mốc","Cần thấy","Sửa"],"headersEn":["Part","Target","Fix"],"rowsVi":[["Rễ","Kín","Bù đất"],["Cổ","Ngang mặt","Đặt lại"],["Chồi","Lộ","Gạt đất"]],"rowsEn":[["Roots","Covered","Add soil"],["Crown","Level","Reset"],["Bud","Visible","Clear"]]},
    related: ["dau-tay-re-tran-hay-cay-bau","tuoi-dau-tay-chau-nho","ngat-hoa-dau-tay-cay-moi-trong"],
    references: [sources[2], sources[3]],
  }),
  guide({
    slug: "tuoi-dau-tay-chau-nho",
    group: "cham-soc-cay-giong",
    title: ["Tưới dâu tây chậu nhỏ mà không làm ướt tâm","Watering small strawberry pots without soaking crowns"],
    subtitle: ["Kiểm tra từng chậu trước khi tưới cả kệ.","Check individual pots before watering a shelf."],
    summary: ["Chọn giờ tưới, hướng vòi và cách kiểm tra bầu sau tưới.","Choose timing, aim the spout and check the root ball afterward."],
    answer: ["Ưu tiên buổi sáng, đưa vòi xuống dưới tán và tưới trực tiếp vào giá thể quanh gốc. Kiểm tra riêng chậu treo và chậu mép kệ vì chúng có thể khô nhanh.","Water preferably in the morning, aiming beneath foliage at the mix around the plant. Check hanging and edge pots separately as they may dry quickly."],
    alt: ["Vòi tưới hướng vào giá thể quanh cây dâu tây nhỏ","Spout aimed at the mix around a young strawberry"],
    tags: ["strawberry","container watering"],
    sections: [
      ["Đặt chậu đối chiếu","Chọn một chậu sát mép nắng và một chậu trong bóng tán cùng cỡ. Nhấc từng chậu lúc đã ráo rồi kiểm tra lại trước lần tưới kế. Kết hợp sức nặng với độ ẩm ngay dưới mặt giá thể.","Choose reference pots","Select equal pots at a sunny edge and beneath foliage. Lift each after drainage and again before watering. Pair the weight check with a feel of the mix just below the surface."],
      ["Đưa nước vào bầu","Vạch lá để thấy khoảng trống giữa cổ cây và thành chậu. Dùng dòng nhẹ, đổi điểm tưới quanh bầu. Nếu nước chảy sát thành ra đáy ngay, dừng một lát rồi kiểm tra phần giữa trước khi tưới tiếp.","Direct water to roots","Part leaves to see the gap between crown and pot wall. Move a gentle stream around the root ball. If water escapes immediately along the wall, pause and check the middle before continuing."],
      ["Điều chỉnh theo chỗ đặt","Nếu chậu mép thường khô trước, tách thành nhóm kiểm tra riêng. Với chậu con đang ghim ngó, giữ mặt tiếp xúc hơi ẩm. Không suy độ ẩm chậu con từ chậu mẹ lớn bên cạnh.","Group by location","If edge pots dry first, check them separately. Keep the contact surface slightly moist for pinned runners. A large parent pot cannot indicate moisture in the smaller daughter pot."],
    ],
    steps: [
      ["Sờ","Kiểm tra dưới mặt.","Feel","Check below the surface."],
      ["Tưới","Hướng vòi tránh tâm.","Water","Aim away from the crown."],
      ["Để ráo","Đổ nước đọng.","Drain","Empty standing water."],
    ],
    faqs: [
      ["Lá lỡ bị ướt?","Để tán thoáng cho mau khô.","Leaves splashed?","Allow airflow for drying."],
      ["Ngày nào cũng tưới?","Kiểm tra thường xuyên, điều chỉnh theo độ ẩm.","Water daily?","Check regularly and respond to moisture."],
    ],
    metrics: [
      ["Chậu mẫu","Sample pots","2","Mép và trong","Edge and interior"],
      ["Nước đọng","Standing water","0","Sau khi để ráo","After drainage"],
    ],
    comparisonTable: {"headersVi":["Vị trí","Xem","Xử lý"],"headersEn":["Location","Check","Action"],"rowsVi":[["Mép","Khô","Tưới riêng"],["Trong","Còn ẩm","Chờ"],["Đĩa","Đọng","Đổ"]],"rowsEn":[["Edge","Dry","Water separately"],["Interior","Damp","Wait"],["Saucer","Pooling","Empty"]]},
    related: ["ghim-ngo-dau-tay-vao-chau","khi-nao-cat-ngo-dau-tay","trong-dau-tay-re-tran"],
    references: [sources[0], sources[2]],
  }),
  guide({
    slug: "ngat-hoa-dau-tay-cay-moi-trong",
    group: "cham-soc-cay-giong",
    title: ["Dâu tây mới trồng có nên ngắt hoa đầu?","Should you remove the first strawberry flowers?"],
    subtitle: ["Xem nhóm giống và sức lá trước khi quyết định.","Check the variety type and leaf growth first."],
    summary: ["Dùng mốc của dâu trung tính ngày đúng phạm vi.","Apply day-neutral guidance to the right plants."],
    answer: ["Ngắt hoa sớm có thể giúp cây mới trồng tập trung phát triển lá và rễ. Với dâu trung tính ngày, Đại học Minnesota gợi ý 4–6 tuần đầu và theo dõi mốc 5–6 lá đã mở.","Early flower removal can favor leaf and root growth. For day-neutral plants, Minnesota Extension suggests the first 4–6 weeks and watching for 5–6 expanded leaves."],
    alt: ["Hoa trắng và nụ trên cây dâu tây non cạnh kéo","White flowers and buds on a young strawberry beside snips"],
    tags: ["strawberry","blossom removal"],
    sections: [
      ["Hỏi giống trước khi đặt lịch","Dâu trung tính ngày có thể tiếp tục ra hoa trong điều kiện thích hợp. Giống cho một vụ tập trung có nhịp khác. Nếu chỉ biết tên thương mại, hỏi nơi bán về nhóm ra hoa trước khi áp dụng lịch ngắt kéo dài.","Identify flowering habit","Day-neutral strawberries can continue flowering in suitable conditions. Concentrated seasonal bearers follow another pattern. If you only know a trade name, ask the supplier before scheduling prolonged removal."],
      ["Đếm lá đúng cách","Lần từng cuống lá từ cổ cây. Một lá kép có nhiều lá chét nhưng chỉ tính một lá. Bỏ qua lá giữa còn cuộn khi đối chiếu mốc lá đã mở. Ghi cùng ngày trồng để theo dõi sức tăng trưởng.","Count leaves correctly","Trace each petiole from the crown. A compound leaf has several leaflets but counts as one leaf. Skip rolled central leaves when counting expanded leaves. Record the planting date alongside the count."],
      ["Giữ lại hoa đúng lúc","Khi cây trung tính ngày đã có đủ lá mở và tăng trưởng tốt, để đợt hoa tiếp phát triển. Nếu đã tới mốc tuần mà cây vẫn yếu, kiểm tra bầu và điều kiện trồng. Mốc Minnesota cần đối chiếu với giống và thời tiết tại vườn.","Resume flowering","Once a day-neutral plant has enough expanded leaves and vigorous growth, allow subsequent flowers to develop. If still weak at the time marker, inspect roots and growing conditions. Adapt Minnesota guidance to local cultivars and weather."],
    ],
    steps: [
      ["Ghi ngày","Tính từ ngày trồng.","Date","Count from planting."],
      ["Đếm","Theo từng cuống lá.","Count","Follow individual petioles."],
      ["Ngắt","Chỉ lấy nụ hoa đã nhận rõ.","Remove","Take only identified flower buds."],
    ],
    faqs: [
      ["Có ngắt lá cùng hoa?","Giữ lá khỏe để cây phát triển.","Remove leaves too?","Retain healthy foliage."],
      ["Áp dụng mọi giống?","Các con số trên dành cho nhóm trung tính ngày.","All varieties?","These figures concern day-neutral plants."],
    ],
    metrics: [
      ["Tuần đầu","Initial weeks","4–6","Dâu trung tính ngày","Day-neutral"],
      ["Lá mở","Expanded leaves","5–6","Mốc tham khảo","Reference"],
    ],
    comparisonTable: {"headersVi":["Dấu hiệu","Kiểm tra","Quyết định"],"headersEn":["Sign","Check","Decision"],"rowsVi":[["Mới trồng","Nhóm giống","Lập lịch"],["Lá cuộn","Chưa mở","Chưa tính"],["Đủ lá","Sức cây","Cân nhắc giữ hoa"]],"rowsEn":[["New","Type","Plan"],["Rolled","Unexpanded","Exclude"],["Enough leaves","Vigor","Consider flowering"]]},
    related: ["phan-biet-ngo-va-cuong-hoa-dau-tay","dau-tay-re-tran-hay-cay-bau","trong-dau-tay-re-tran"],
    references: [sources[4], sources[2]],
  }),
  guide({
    slug: "chi-phi-uom-ngo-dau-tay",
    group: "kinh-doanh-cay-giong",
    title: ["Tính chi phí một cây dâu tây ươm từ ngó","Costing a strawberry plant raised from a runner"],
    subtitle: ["Tính cả phần cây mẹ và thời gian chiếm kệ.","Include parent stock and bench time."],
    summary: ["Phân bổ chi phí từ lúc ghim đến khi cây con đủ chuẩn.","Allocate costs from pinning through grading."],
    answer: ["Ví dụ một lô ghim 60 cây, tổng chi phí 600 nghìn đồng. Nếu 48 cây đạt thì mỗi cây chịu 12,5 nghìn đồng. Đây là số giả định để tự tính lại.","Assume 60 plantlets cost VND 600 thousand in total. With 48 qualifying plants, each costs VND 12.5 thousand. Replace these illustrative inputs with your records."],
    alt: ["Chậu dâu tây mẹ và cây con cạnh sổ ghi chi phí","Parent and daughter strawberries beside a cost notebook"],
    tags: ["strawberry","propagation costs"],
    sections: [
      ["Khoanh chi phí một lô","Giả định kỳ theo dõi 4 tuần, mọi khoản tính bằng nghìn đồng. Phần nuôi cây mẹ phân cho lô là 120, chậu và giá thể 180, công 5 giờ nhân 40 thành 200, kệ và nước 100. Tổng là 600.","Define the batch","Assume a 4-week accounting period in thousands of VND. Parent upkeep allocated to the batch is 120, pots and mix 180, labor 5 hours at 40 totals 200, and bench space plus water 100. Total cost is 600."],
      ["Tránh tính trùng cây mẹ","Nếu một nhóm cây mẹ phục vụ nhiều lô, chia chi phí kỳ đó theo số ngó từng lô nhận rồi ghi rõ cách chia. Với kệ dùng chung, nhân diện tích từng lô với số tuần sử dụng để so phần chiếm chỗ.","Avoid double counting","If several batches share parent plants, divide period costs by each batch’s share of runners and document the rule. For shared benches multiply each batch’s area by weeks used to compare occupancy."],
      ["Chia cho số cây đạt","Chia cho 60 chỉ ra chi phí mỗi vị trí ghim. Lúc chốt có 48 cây đạt và 12 cây chưa đạt, nên mức gánh trên cây đạt cao hơn. Bảng giả định cùng chi phí lô, chưa tính giao hàng, thuế, phí bán hay chi phí nuôi tiếp.","Divide by graded output","Dividing by 60 gives cost per start. At cutoff 48 pass and 12 fall short, increasing the burden per qualifying plant. The table holds batch cost constant and excludes delivery, taxes, selling fees and subsequent care."],
    ],
    steps: [
      ["Ghi công","Tính cả giờ ghim và phân loại.","Log labor","Include pinning and grading."],
      ["Chốt số","Tách cây đạt khỏi cây chờ.","Grade","Separate ready and pending plants."],
      ["Tính lại","Chia chi phí cho số đạt.","Recalculate","Divide cost by qualifying plants."],
    ],
    faqs: [
      ["Có phải giá bán?","Đây là chi phí sản xuất giả định.","Is this a selling price?","It is an example production cost."],
      ["Cây chờ sau đó đạt thì sao?","Cộng chi phí nuôi thêm rồi cập nhật số đạt của lô.","Late qualifiers?","Add further care costs and update batch output."],
    ],
    metrics: [
      ["Số ghim","Starts","60","Giả định","Assumption"],
      ["Số đạt","Qualified","48","Tại ngày chốt","At cutoff"],
    ],
    comparisonTable: {"headersVi":["Cây đạt","Chi phí lô","Mỗi cây"],"headersEn":["Qualified","Batch cost","Per plant"],"rowsVi":[["40","600","15"],["48","600","12,5"],["60","600","10"]],"rowsEn":[["40","600","15"],["48","600","12.5"],["60","600","10"]]},
    related: ["ghim-ngo-dau-tay-vao-chau","khi-nao-cat-ngo-dau-tay","du-tinh-so-cay-dau-tay-giao-khach"],
    references: [sources[6], sources[5], sources[0]],
  }),
  guide({
    slug: "du-tinh-so-cay-dau-tay-giao-khach",
    group: "kinh-doanh-cay-giong",
    title: ["Vườn còn có thể giao thêm bao nhiêu cây dâu tây giống?","How many more strawberry plants can you promise?"],
    subtitle: ["Trừ cây đã giữ và cây dự phòng trước khi báo khách.","Deduct commitments and reserves before quoting availability."],
    summary: ["Từ số ngó đã ghim đến số cây thật sự có thể giao.","Turn a runner count into available plants for delivery."],
    answer: ["Ví dụ ghim 60 cây, có 48 cây đạt. Trừ 30 cây đã đặt và 4 cây dự phòng thì còn nhận thêm 14 cây cho cùng ngày giao.","Of 60 starts, assume 48 qualify. Deduct 30 booked plants and 4 reserves to leave 14 for new orders on the same date."],
    alt: ["Khay dâu tây giống và hộp giấy chia ngăn","Trays of strawberry plants and a divided cardboard carrier"],
    tags: ["strawberry","order planning"],
    sections: [
      ["Chốt tiêu chí trước khi đếm","Ví dụ này giao cây đã tách mẹ, rễ giữ bầu và tâm cây đang phát triển. Đi từng khay theo cùng chiều, đánh dấu cây đạt ngay khi kiểm. Cây còn nối mẹ xếp vào nhóm chờ dù lá đã lớn.","Define readiness","This example requires detached plants with roots holding the plug and active crowns. Work across trays in one direction and mark each qualifying plant. Keep attached plants pending even if leaves are large."],
      ["Tách dự báo khỏi hàng sẵn","Lô giả định đạt 48 trên 60, tương đương 80%. Dùng tỷ lệ đó để ước lượng lô sau nếu quy trình tương tự. Khi xác nhận đơn hôm nay, chỉ lấy số cây đã kiểm đúng giống và đúng ngày khách cần.","Separate forecast from stock","The sample batch yields 48 of 60, or 80%. Use that rate to estimate a similar future batch. For orders today, count only inspected plants of the requested variety available on the agreed date."],
      ["Thử đơn vượt số dư","Nếu khách hỏi 16 cây, hiện thiếu 2. Có thể đề xuất giao trước 14 và hẹn kiểm tra lại phần thiếu, hoặc dời cả đơn khi khách đồng ý. Mức dự phòng trong ví dụ do vườn tự chọn, cần điều chỉnh theo lịch sử hao hụt.","Test an oversized request","A request for 16 leaves a shortfall of 2. Offer 14 first and a later check on the balance, or move the whole order by agreement. The example reserve is a nursery choice to adjust using past losses."],
    ],
    steps: [
      ["Kiểm","Đếm theo giống và ngày giao.","Inspect","Count by variety and date."],
      ["Giữ","Gắn mã đơn lên khay.","Reserve","Tag trays with order codes."],
      ["Cập nhật","Trừ ngay khi nhận thêm đơn.","Update","Deduct each new booking immediately."],
    ],
    faqs: [
      ["Đơn hủy có cộng lại?","Kiểm tra sức cây rồi trả về số có thể bán.","Release cancellations?","Check condition before restoring stock."],
      ["Lô sau chắc đạt cùng tỷ lệ?","Đó là dự báo, cần kiểm lại từng lô.","Same rate next time?","It is an estimate. Inspect each batch."],
    ],
    metrics: [
      ["Tỷ lệ đạt (%)","Pass rate (%)","80","Lô minh họa","Example batch"],
      ["Cây nhận thêm","Available plants","14","Cùng ngày giao","Same delivery date"],
    ],
    comparisonTable: {"headersVi":["Bước","Trừ","Còn"],"headersEn":["Step","Deduct","Balance"],"rowsVi":[["Đã đạt","0","48"],["Đã đặt","30","18"],["Dự phòng","4","14"]],"rowsEn":[["Qualified","0","48"],["Booked","30","18"],["Reserve","4","14"]]},
    related: ["khi-nao-cat-ngo-dau-tay","chi-phi-uom-ngo-dau-tay","phan-loai-cay-giong-truoc-khi-ban"],
    references: [sources[3], sources[0], sources[6]],
  }),
];
