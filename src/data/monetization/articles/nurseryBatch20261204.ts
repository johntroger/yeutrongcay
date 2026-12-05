import { ArticleFullContent, ArticleReference, MetricItem } from '../types';

// Stable subcategory slugs power the topic filters; existing editorial tags remain searchable.
const refs: Record<string, ArticleReference> = {
  propagation: { title: 'Extension Gardener Handbook: 13. Propagation', source: 'NC State Extension', url: 'https://content.ces.ncsu.edu/extension-gardener-handbook/13-propagation' },
  houseplants: { title: 'Propagating Houseplants', source: 'Iowa State University Extension and Outreach', url: 'https://yardandgarden.extension.iastate.edu/how-to/propagating-houseplants' },
  cuttings: { title: 'How to Propagate Houseplants by Stem Tip Cuttings', source: 'Iowa State University Extension and Outreach', url: 'https://yardandgarden.extension.iastate.edu/how-to/how-propagate-houseplants-stem-tip-cuttings' },
  division: { title: 'How to Propagate Houseplants by Division and Offsets', source: 'Iowa State University Extension and Outreach', url: 'https://yardandgarden.extension.iastate.edu/how-to/how-propagate-houseplants-division-and-offsets' },
  illinois: { title: 'Cuttings — Houseplants', source: 'University of Illinois Extension', url: 'https://extension.illinois.edu/houseplants/cuttings' },
  repotting: { title: 'Repotting — Houseplants', source: 'University of Illinois Extension', url: 'https://extension.illinois.edu/houseplants/repotting' },
  oregano: { title: 'Plectranthus amboinicus — Cuban oregano', source: 'Royal Horticultural Society', url: 'https://www.rhs.org.uk/plants/117884/plectranthus-amboinicus/details' },
  damping: { title: 'How to prevent seedling damping off', source: 'University of Minnesota Extension', url: 'https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/yard-and-garden-problems/how-to-prevent-seedling-damping-off' },
  nursery: { title: 'Starting in the Nursery Business (HO-212, revised March 1994)', source: 'Purdue University Cooperative Extension Service', url: 'https://www.extension.purdue.edu/extmedia/HO/HO-212.pdf' },
  budget: { title: 'Enterprise Budgeting', source: 'University of Maryland Extension', url: 'https://www.extension.umd.edu/resource/enterprise-budgeting' },
  structures: { title: 'Specialized Structures — Houseplants', source: 'University of Illinois Extension', url: 'https://extension.illinois.edu/houseplants/specialized-structures' },
  breakeven: { title: 'Breakeven Sales Volume', source: 'Iowa State University Extension and Outreach', url: 'https://www.extension.iastate.edu/AGDM/wholefarm/html/c5-201.html' },
  ucDamping: { title: 'Damping-off Diseases in the Garden', source: 'University of California Statewide IPM Program', url: 'https://ipm.ucanr.edu/home-and-landscape/damping-off-diseases-in-the-garden/' },
};

type GuideInput = Omit<ArticleFullContent, 'id' | 'categorySlug' | 'authorName' | 'authorRoleVi' | 'authorRoleEn' | 'lastUpdated' | 'isPillar' | 'coverImage' | 'coverImageCaptionVi' | 'coverImageCaptionEn' | 'coverImageCredit' | 'coverImageLicense'>;

function guide(input: GuideInput): ArticleFullContent {
  return {
    id: `art-nursery-${input.slug}`,
    categorySlug: 'vuon-uom-nhan-giong',
    authorName: 'Ban biên tập Yêu Trồng Cây',
    authorRoleVi: 'Nội dung biên tập dựa trên nguồn tham khảo',
    authorRoleEn: 'Source-based editorial guidance',
    lastUpdated: '2026-12-04',
    isPillar: false,
    coverImage: `/images/editorial/${input.slug}/cover.webp`,
    coverImageCaptionVi: 'Minh họa AI cho nội dung hướng dẫn; không phải ảnh khảo sát, thí nghiệm hay bằng chứng về hiệu quả.',
    coverImageCaptionEn: 'AI illustration for this guide; not a field or experimental photograph or evidence of performance.',
    coverImageCredit: 'Yêu Trồng Cây · OpenAI ImageGen',
    coverImageLicense: 'AI-generated editorial illustration; not a third-party stock photograph',
    ...input,
  };
}

const metrics = (rows: [string, string, string, string, string][]): MetricItem[] => rows.map(([labelVi, labelEn, value, noteVi, noteEn]) => ({ labelVi, labelEn, value, noteVi, noteEn }));
const workflow = (rows: [string, string, string, string][]) => ({
  sopStepsVi: rows.map(([title, description], i) => ({ step: i + 1, title, description })),
  sopStepsEn: rows.map(([, , title, description], i) => ({ step: i + 1, title, description })),
});
const faq = (rows: [string, string, string, string][]) => ({
  faqsVi: rows.map(([question, answer]) => ({ question, answer })),
  faqsEn: rows.map(([, , question, answer]) => ({ question, answer })),
});

export const NURSERY_BATCH_20261204: ArticleFullContent[] = [
  guide({
    slug: 'chon-phuong-phap-nhan-giong',
    subcategorySlug: 'bat-dau-vuon-uom',
    titleVi: 'Gieo hạt, giâm cành, chiết hay tách bụi: chọn cách nhân giống phù hợp',
    titleEn: 'Seeds, Cuttings, Air Layering or Division: Choose a Propagation Method',
    subtitleVi: 'Bắt đầu từ loài cây và mục đích sử dụng, rồi mới chọn dụng cụ',
    subtitleEn: 'Start with the species and your goal before choosing equipment',
    excerptVi: 'So sánh bốn cách nhân giống thường gặp, phân biệt cây gieo hạt với cây nhân vô tính và lập kế hoạch thử một lô nhỏ tại nhà.',
    excerptEn: 'Compare four common propagation methods, distinguish seedlings from vegetative clones, and plan a small home trial.',
    readTimeMinutes: 7,
    coverImageAltVi: 'Minh họa khay cây gieo hạt, hom trầu bà, bầu chiết trên cây mẹ và một bụi cây đã chia.',
    coverImageAltEn: 'Illustration of seedlings, a pothos cutting, an air layer on a mother tree, and a divided plant clump.',
    tags: ['Bắt đầu vườn ươm', 'Getting started', 'Chọn phương pháp', 'Gieo hạt', 'Nhân giống vô tính'],
    directAnswerSnippetVi: 'Chọn phương pháp theo loài và mục tiêu: gieo hạt khi muốn tạo cây từ hạt phù hợp; giâm khi cây ra rễ từ hom; chiết khi cành cần tiếp tục gắn với cây mẹ; tách bụi khi cây có cụm chồi và rễ có thể chia. Không gọi cây giâm cành là F1 chỉ vì đó là lứa cây con đầu tiên.',
    directAnswerSnippetEn: 'Match the method to the species and goal: use seed for suitable seed-grown plants, cuttings for plants that root from pieces, air layers for shoots that remain attached while rooting, and division for separable rooted clumps. A first batch of cuttings is not automatically F1.',
    scientificData: {
      keyMetrics: metrics([
        ['Phương pháp được so sánh', 'Methods compared', '4', 'Phạm vi bài hướng dẫn, không phải toàn bộ kỹ thuật nhân giống.', 'The scope of this guide, not every propagation technique.'],
        ['Thông tin cần ghi cho lô thử', 'Trial record fields', '4', 'Tên cây, nguồn cây mẹ/hạt, phương pháp và ngày bắt đầu.', 'Plant identity, parent/seed source, method and starting date.'],
      ]),
      comparisonTable: {
        headersVi: ['Phương pháp', 'Khi phù hợp', 'Điểm cần kiểm tra'],
        headersEn: ['Method', 'When useful', 'Check first'],
        rowsVi: [['Gieo hạt', 'Cây có hạt phù hợp mục tiêu trồng', 'Nguồn hạt, sức nảy mầm, khả năng khác cây mẹ'], ['Giâm cành', 'Loài có thể tạo cây từ hom thân', 'Hom có mô sinh trưởng phù hợp, cây mẹ khỏe'], ['Chiết cành', 'Loài thích hợp ra rễ trên cành còn gắn cây mẹ', 'Cây mẹ đủ khỏe, cành có thể chăm và cắt hạ an toàn'], ['Tách bụi', 'Cụm cây có chồi và rễ có thể chia', 'Mỗi phần đủ cơ quan để tiếp tục sinh trưởng']],
        rowsEn: [['Seed', 'Species with seed suited to the intended crop', 'Seed source, viability and possible variation from the parent'], ['Stem cuttings', 'Species that regenerate from stem pieces', 'Appropriate growing tissue and a healthy parent'], ['Air layering', 'Species that root on an attached shoot', 'A healthy parent and safe access for care and removal'], ['Division', 'Clumps with separable shoots and roots', 'Enough organs in each piece for continued growth']],
      },
    },
    ...workflow([
      ['Xác định đúng cây', 'Ghi tên khoa học nếu có thể và kiểm tra hướng dẫn dành riêng cho loài. Không chọn phương pháp chỉ từ tên thương mại hoặc hình lá tương tự.', 'Identify the plant', 'Record the scientific name where possible and consult species-specific guidance. Trade names and similar-looking leaves are insufficient.'],
      ['Chọn mục tiêu', 'Phân biệt cần giữ đặc tính cây mẹ, cần cây số lượng nhiều hay chỉ muốn vài cây cho gia đình. Chưa hứa ngày ra hoa, ra quả hoặc ngày bán.', 'Define the goal', 'Decide whether parent traits, seedling numbers or a few household plants matter most. Do not promise flowering, fruiting or sale dates.'],
      ['Thử một nhóm nhỏ', 'Gắn nhãn từng nhóm hom hoặc khay hạt. Dùng cùng điều kiện chăm trong một nhóm và ghi cả cây thất bại, không chỉ cây sống.', 'Run a small trial', 'Label each cutting group or seed tray. Keep care consistent within a group and record failures as well as survivors.'],
      ['Đánh giá trước khi tăng lô', 'Kiểm tra cây có rễ và sinh trưởng ổn định sau sang chậu. Chỉ tăng số lượng khi có chỗ dưỡng và thời gian chăm tương ứng.', 'Review before scaling', 'Check roots and stable growth after potting. Increase numbers only when growing-on space and care time are available.'],
    ]),
    deepContentVi: `### 1. Mục tiêu quyết định cách làm

Một túi hạt, một cành cây và một bụi có rễ là ba điểm khởi đầu khác nhau. Người muốn có rau giống từ hạt cần quan tâm nguồn hạt; người muốn giữ một cây cảnh đang thích lại cần tra phương pháp nhân vô tính phù hợp. Chọn cách làm vì đang có sẵn một chai kích rễ thường khiến ta bỏ qua câu hỏi quan trọng nhất: bộ phận này có thể tạo thành cây hoàn chỉnh không?

Theo NC State Extension, gieo hạt là nhân giống hữu tính; giâm, chiết và chia bụi thuộc nhóm nhân giống vô tính. Cây nhân vô tính thường giữ kiểu gen cây mẹ, nhưng điều đó không chứng nhận cây sạch bệnh hoặc đảm bảo chất lượng quả trong mọi môi trường.

### 2. Đọc bảng so sánh như một bộ lọc

Bảng trong bài là bước sàng lọc đầu tiên. Sau khi chọn phương pháp, vẫn phải đọc hướng dẫn riêng cho loài. Một lá trầu bà không có đoạn thân chứa mắt không tương đương một hom thân; một cây có nhiều thân trong chậu chưa chắc đã có các bụi rễ tách riêng được.

Ghép cành cũng là lựa chọn ở một số cây, nhưng cần xét tương hợp gốc ghép và cành ghép. Bài này không hướng dẫn ghép và không đề nghị thử ghép ngẫu nhiên giữa các cây có hình dáng giống nhau.

### 3. Hiểu đúng chữ F1

F1 là ký hiệu thế hệ con lai thứ nhất trong bối cảnh lai giống. Không dùng nó để gọi mọi cây con vừa tách hoặc vừa giâm. Nếu cây mẹ được trồng từ hạt lai F1, việc giâm cây đó vẫn là nhân vô tính từ cây mẹ ấy; không tự tạo chứng nhận giống mới. Hạt thu lại từ cây lai có thể cho đời sau phân ly, nên không mặc định giữ nguyên tính trạng mong muốn.

### 4. Lập phiếu thử trước khi mở rộng

Ban biên tập đề xuất mỗi nhóm thử ghi bốn thông tin: tên cây, nguồn vật liệu, cách nhân và ngày bắt đầu. Bổ sung quan sát khi kiểm tra: thân còn chắc hay mềm, có rễ hay mới có chồi, đã sang chậu và ổn định hay chưa. Đây là mẫu quản lý tại nhà, không phải thiết kế thí nghiệm để công bố tỷ lệ thành công chung.

Đừng lấy số hom ban đầu làm số cây sẽ bán. Giữa hai mốc còn có ra rễ, sang chậu, dưỡng và loại cây không đạt. Chọn một loài trước, hoàn thành một vòng chăm rồi mới quyết định lô kế tiếp.`,
    deepContentEn: `### 1. Let the goal determine the method

A packet of seed, a stem and a rooted clump are different starting points. Someone raising vegetable seedlings needs suitable seed; someone multiplying a favorite ornamental needs a vegetative method that works for that species. Owning rooting powder does not answer the essential question: can this particular plant part regenerate a complete plant?

NC State Extension distinguishes sexual propagation by seed from vegetative methods such as cuttings, layering and division. Vegetative offspring generally retain the parent genotype. This does not certify freedom from disease or guarantee identical fruit quality under every growing condition.

### 2. Use the comparison as a first filter

The table narrows the choice; species-specific instructions must follow. A pothos leaf without a stem node is not equivalent to a stem cutting. Multiple stems in one pot do not necessarily represent independently rooted clumps that can be separated.

Grafting is another option for some plants, but requires compatible rootstock and scion. This guide does not teach grafting or recommend combining unrelated plants because they look similar.

### 3. Use F1 correctly

F1 refers to the first filial hybrid generation in a breeding context. It is not a name for every newly rooted or divided plant. A cutting from a seed-grown F1 parent is vegetative material from that parent, not a newly certified seed variety. Seed saved from a hybrid may segregate in later generations and should not be assumed to retain desired traits.

### 4. Create a trial record before expanding

Our suggested home record has four fields: plant identity, material source, propagation method and starting date. Add observations: firm or soft stem, roots versus shoots alone, potting date and subsequent stability. This is an editorial management template, not an experimental design establishing a universal success rate.

Starting cuttings are not saleable plants. Rooting, potting, growing on and rejection of unsuitable stock come between those counts. Begin with one species, complete a full care cycle and use those records to plan the next batch.`,
    ...faq([
      ['Giâm cành có luôn giữ màu lá giống cây mẹ không?', 'Thường giữ kiểu gen cây mẹ, nhưng giống khảm, đột biến và môi trường có thể làm biểu hiện khác đi. Cần tra riêng giống đang nhân.', 'Will a cutting always retain the same leaf color?', 'It generally retains the parent genotype, but chimeras, mutations and growing conditions can change the appearance. Check the particular cultivar.'],
      ['Cây đã bật chồi có được tính là thành công không?', 'Chưa. Chồi có thể dùng nguồn dự trữ khi rễ chưa hình thành. Cần đánh giá bộ rễ và khả năng sống ổn định sau chuyển chậu.', 'Does a new shoot prove success?', 'No. Stored reserves may support shoots before roots form. Assess roots and continued survival after potting.'],
      ['Có một lịch nhân giống chung cho mọi vùng không?', 'Không. Ưu tiên lúc cây khỏe, đang sinh trưởng và điều kiện chăm có thể kiểm soát. Lịch mùa ôn đới trong nguồn không áp dụng nguyên xi cho Việt Nam.', 'Is there one propagation calendar for every region?', 'No. Choose healthy active growth and manageable conditions. Temperate seasonal calendars in the sources should not be copied directly to Vietnam.'],
    ]),
    references: [refs.propagation, refs.houseplants],
    relatedArticleSlugs: ['bo-tri-goc-vuon-uom-tai-nha', 'giam-canh-trong-nuoc-hay-gia-the', 'tach-bui-tach-cay-con'],
  }),
  guide({
    slug: 'bo-tri-goc-vuon-uom-tai-nha',
    subcategorySlug: 'bat-dau-vuon-uom',
    titleVi: 'Bố trí góc vườn ươm tại nhà: khu cây mẹ, khay ươm và chỗ dưỡng cây con',
    titleEn: 'Set Up a Home Nursery: Mother Plants, Propagation and Growing-On Space',
    subtitleVi: 'Một checklist bố trí và vệ sinh dành cho không gian nhỏ',
    subtitleEn: 'A practical layout and hygiene checklist for a small space',
    excerptVi: 'Tổ chức ba khu chức năng, kiểm tra nắng và đường thoát nước, chuẩn bị dụng cụ rồi thử vận hành trước khi tăng số khay.',
    excerptEn: 'Organize three working zones, check sunlight and drainage, prepare tools and test the setup before increasing tray numbers.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa góc sân có cây mẹ, khay giâm và cây con trên kệ thấp với lối đi thoáng.',
    coverImageAltEn: 'Illustration of a patio with mother plants, propagation trays and young plants on low shelves beside a clear walkway.',
    tags: ['Bắt đầu vườn ươm', 'Getting started', 'Bố trí vườn ươm', 'Vệ sinh dụng cụ'],
    directAnswerSnippetVi: 'Bố trí góc ươm theo ba chức năng: giữ cây mẹ khỏe, chăm vật liệu đang nhân giống và dưỡng cây đã ra rễ. Khay phải thoát nước, dụng cụ được làm sạch và cây nghi bệnh được tách riêng. Diện tích nhỏ không tự bảo đảm một sản lượng hay tải trọng an toàn cố định.',
    directAnswerSnippetEn: 'Separate three functions: healthy mother stock, material being propagated and rooted plants growing on. Use draining trays, clean equipment and a separate place for suspect plants. A small footprint does not establish a guaranteed output or safe structural load.',
    scientificData: { keyMetrics: metrics([
      ['Khu chức năng đề xuất', 'Suggested functional zones', '3', 'Cây mẹ, nhân giống và dưỡng cây; có thể là ba phần của cùng bàn.', 'Mother stock, propagation and growing on; these can be areas of one bench.'],
      ['Điểm quan sát vị trí', 'Site observation periods', '3', 'Sáng, trưa và chiều trong đợt khảo sát ban đầu; tiếp tục kiểm tra khi thời tiết đổi.', 'Morning, midday and afternoon for the initial survey; recheck as weather changes.'],
    ]) },
    ...workflow([
      ['Quan sát vị trí', 'Ghi nắng chiếu, luồng gió, mưa tạt và nơi nước chảy vào sáng, trưa, chiều. Chọn chỗ có thể tiếp cận để chăm mỗi ngày.', 'Observe the site', 'Record sunlight, drafts, wind-driven rain and drainage in the morning, at midday and in the afternoon. Keep everyday access practical.'],
      ['Phân ba khu', 'Đặt cây mẹ riêng với khay đang giâm và dành chỗ cho cây sau ra rễ. Không xếp thêm khay nếu chưa có chỗ dưỡng tiếp.', 'Separate three functions', 'Keep mother stock apart from rooting trays and reserve space for rooted plants. Do not start more trays without growing-on capacity.'],
      ['Chuẩn bị đồ sạch', 'Rửa bỏ đất và xác cây khỏi dụng cụ, khay và mặt bàn trước khi khử khuẩn theo nhãn sản phẩm. Dùng giá thể mới phù hợp cây, không gọi khu ươm tại nhà là vô trùng.', 'Prepare clean equipment', 'Remove soil and plant debris before label-directed disinfection. Use fresh species-appropriate medium; a home nursery is not a sterile facility.'],
      ['Chạy thử một khay', 'Tưới thử để kiểm tra thoát nước, độ vững và khả năng vệ sinh. Gắn nhãn lô, theo dõi khay thực tế trước khi bổ sung kệ.', 'Test one tray', 'Water to check drainage, stability and cleanability. Label the batch and observe actual operation before adding shelves.'],
    ]),
    deepContentVi: `### 1. Tính chỗ dưỡng trước số khay ươm

Sai lầm dễ gặp là đếm số lỗ khay rồi coi đó là công suất vườn ươm. Khi cây ra rễ và sang chậu riêng, nhu cầu chỗ đặt có thể tăng. Nếu không dành chỗ từ đầu, người trồng thường dồn cây quá sát hoặc đưa cây còn yếu ra nắng để giải phóng khay.

Hãy phác ba khu trên giấy: cây mẹ, vật liệu đang nhân và cây đã sang chậu. Ba khu không nhất thiết là ba bộ kệ; một mặt bàn có ranh giới rõ cũng dùng được cho lô thử. Chỗ để cây nghi bệnh cần tách khỏi cây khỏe và tránh nước chảy chung.

### 2. Quan sát ánh sáng thay vì chỉ chọn hướng ban công

Tên hướng không mô tả hết điều kiện. Mái che, tường kính, nhà đối diện và mùa trong năm đều làm thay đổi nắng và nhiệt. Nhật ký buổi sáng, trưa, chiều giúp phát hiện khay bị nắng chiếu trực tiếp hoặc nắp che giữ nhiệt. Bóng râm quá sâu cũng không phải giải pháp cho mọi cây.

Khi có nắp giữ ẩm, kiểm tra nhiệt và tình trạng ngưng nước, duy trì trao đổi khí phù hợp. Không đặt hộp kín dưới nắng. Với nguồn hướng dẫn từ vùng ôn đới, điều chỉnh theo quan sát tại nơi trồng, không sao chép lịch sưởi hay lịch mùa.

### 3. Vệ sinh là một chuỗi thao tác

Nguồn Minnesota về chết rạp lưu ý dụng cụ, khay cũ, giá thể và nước dùng chung có thể mang mầm bệnh. Tại nhà, bắt đầu bằng loại bỏ đất và xác cây, sau đó mới dùng chất khử khuẩn phù hợp theo nhãn. Xà phòng rửa sạch không đồng nghĩa đã khử khuẩn toàn bộ. Không trộn các hóa chất vệ sinh.

Đặt vòi và đầu tưới tránh tiếp xúc nền bẩn; không dùng lại nước hứng từ khay nghi bệnh cho khay khỏe. Cất vật tư mới ở nơi sạch và khô. Đừng coi từ “giá thể sạch” là cam kết không thể nhiễm bệnh trở lại.

### 4. Bộ dụng cụ tối thiểu và giới hạn vận hành

Lô thử cần kéo phù hợp, khay hoặc chậu có lỗ thoát, nhãn, bút, bình tưới và vật chứa giá thể. Chỉ mua thêm thiết bị sau khi nhật ký cho thấy nhu cầu thật. Ghi riêng thời gian tưới, vệ sinh và chuyển chậu để biết mình có chăm nổi lô lớn hơn không.

Kệ thấp, vững, không cản lối đi giúp thao tác thuận tiện. Khi dùng ban công, hỏi đơn vị quản lý hoặc người có chuyên môn về kết cấu và nội quy; không lấy một con số kg/m² chung để kết luận an toàn.`,
    deepContentEn: `### 1. Reserve growing-on space before counting tray cells

Tray cells are not nursery capacity. Rooted plants moved into individual pots may need more space. Without a reserved area, plants get crowded or moved into stronger sunlight before they are ready simply to clear trays.

Sketch three functions: mother stock, propagation and potted young plants. They can occupy distinct areas of one bench rather than three shelving units. Keep suspect stock separate from healthy plants and avoid shared runoff.

### 2. Observe light instead of relying on balcony orientation

A compass direction does not describe the whole environment. Roofs, glazing, neighboring buildings and seasonal changes affect light and heat. Morning, midday and afternoon observations reveal direct sun on trays or heat trapped beneath covers. Deep shade is not suitable for every plant either.

Check heat and condensation under humidity covers and allow suitable air exchange. Never place a closed propagator in direct sun. Adapt temperate-source advice to actual local conditions rather than copying heating and seasonal schedules.

### 3. Hygiene is a sequence

Minnesota's damping-off guidance identifies old tools, trays, media and shared water as possible contamination routes. Remove soil and plant debris before using a suitable disinfectant according to its label. Washing with soap is not proof of complete disinfection. Do not mix cleaning chemicals.

Keep watering equipment off dirty surfaces and do not reuse runoff from suspect plants on healthy trays. Store fresh materials clean and dry. A clean medium can become contaminated again.

### 4. Minimum tools and operating limits

A trial batch needs appropriate shears, draining containers, labels, a marker, watering equipment and a media container. Buy additional equipment only when records show a need. Track watering, cleaning and potting time to judge whether a larger batch is manageable.

Low stable shelves and clear access make work easier. For balconies, consult building management or a qualified structural professional about loading and rules. A generic kilograms-per-square-meter figure cannot establish safety.`,
    ...faq([
      ['Có cần mua hệ phun sương ngay không?', 'Chưa cần mặc định. Thử chăm một khay trước để biết mức khô thực tế và thời gian có thể dành cho cây; thiết bị không thay thế việc kiểm tra.', 'Do I need a misting system immediately?', 'Not automatically. Care for one tray first to learn how it dries and how much time you have. Equipment does not replace observation.'],
      ['Có tái sử dụng khay được không?', 'Có thể với khay còn nguyên vẹn, sau khi làm sạch và khử khuẩn phù hợp. Không dùng khay nứt giữ cặn bẩn hoặc không còn thoát nước tốt.', 'Can trays be reused?', 'Intact trays may be reused after suitable cleaning and disinfection. Avoid cracked trays that retain debris or no longer drain properly.'],
      ['Khu ươm có bảo đảm cây sạch bệnh không?', 'Không. Vệ sinh và chọn cây mẹ khỏe giúp giảm nguy cơ, nhưng không thay cho xét nghiệm hoặc chứng nhận sức khỏe cây giống.', 'Does this setup certify disease-free plants?', 'No. Hygiene and healthy mother stock reduce risk but do not replace testing or nursery health certification.'],
    ]),
    urbanSafetyNoticeVi: 'Không treo khay hoặc chậu ra ngoài lan can; giữ lối đi và lối thoát hiểm thông thoáng. Không để nước tưới chảy xuống căn hộ khác.',
    urbanSafetyNoticeEn: 'Do not hang trays or pots outside railings. Keep walkways and escape routes clear and prevent runoff onto other homes.',
    references: [refs.propagation, refs.damping, refs.cuttings],
    relatedArticleSlugs: ['chon-phuong-phap-nhan-giong', 'phong-benh-chet-rap-cay-con', 'sang-chau-duong-cay-sau-ra-re'],
  }),
  guide({
    slug: 'giam-canh-trong-nuoc-hay-gia-the',
    subcategorySlug: 'ky-thuat-nhan-giong',
    titleVi: 'Giâm cành trong nước hay giá thể: khi nào nên chọn cách nào?',
    titleEn: 'Root Cuttings in Water or Growing Medium: Which Should You Choose?',
    subtitleVi: 'So sánh cách theo dõi, công chăm và bước chuyển sang chậu',
    subtitleEn: 'Compare observation, care and the transition to a pot',
    excerptVi: 'Nước giúp nhìn thấy rễ, còn giá thể tạo môi trường khác cho hom. Học cách chọn phương án theo loài và tránh đổi cách giâm liên tục.',
    excerptEn: 'Water makes roots visible, while a rooting medium offers a different environment. Match the method to the species and avoid repeatedly changing it.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa hai hom trầu bà, một trong cốc nước trong và một trong chậu giá thể thoáng.',
    coverImageAltEn: 'Illustration of two pothos cuttings, one in clear water and one in an airy rooting medium.',
    tags: ['Kỹ thuật nhân giống', 'Propagation techniques', 'Giâm cành', 'Giá thể', 'Giâm nước'],
    directAnswerSnippetVi: 'Giâm nước phù hợp một số cây nội thất dễ ra rễ và thuận tiện quan sát. Giâm vào giá thể thích hợp khi muốn cây ra rễ trong môi trường có độ ẩm và độ thoáng được kiểm soát. Không có phương án tốt nhất cho mọi cây; cả hai đều cần hom khỏe và một kế hoạch dưỡng sau ra rễ.',
    directAnswerSnippetEn: 'Water works for some easily rooted houseplants and makes observation convenient. A rooting medium is useful when moisture and aeration can be managed directly. Neither method is best for every plant; both need healthy cuttings and a plan for growing on.',
    scientificData: { keyMetrics: metrics([
      ['Phương án so sánh', 'Methods compared', '2', 'Nước và giá thể; không so sánh năng suất bằng thử nghiệm.', 'Water and rooting medium; this is not a yield trial.'],
      ['Mốc kiểm tra lô', 'Batch checkpoints', '3', 'Hom ban đầu, bộ rễ và cây sau sang chậu.', 'Starting cuttings, roots and plants after potting.'],
    ]), comparisonTable: {
      headersVi: ['Tiêu chí', 'Giâm nước', 'Giâm giá thể'], headersEn: ['Criterion', 'Water', 'Rooting medium'],
      rowsVi: [['Quan sát rễ', 'Dễ nhìn qua thành cốc', 'Thường khó thấy, không nên nhổ hom liên tục'], ['Chăm sóc', 'Giữ nước sạch, tránh lá ngập', 'Theo dõi ẩm và thoát nước'], ['Chuyển chậu', 'Cần dưỡng khi đổi môi trường', 'Cần hạn chế làm vỡ bầu, đứt rễ'], ['Điều kiện chọn', 'Loài phù hợp giâm nước', 'Loài và vật liệu giá thể phù hợp']],
      rowsEn: [['Seeing roots', 'Easy through a clear container', 'Usually hidden; avoid repeatedly lifting cuttings'], ['Care', 'Keep water clean and leaves above water', 'Monitor moisture and drainage'], ['Potting', 'Allow recovery after the environmental change', 'Minimize root disturbance and plug breakage'], ['Suitability', 'A species that roots in water', 'An appropriate species and rooting mix']],
    } },
    ...workflow([
      ['Chọn hom tương đương', 'Lấy từ cây mẹ khỏe, giữ mắt và lá cần thiết theo loài. Không đưa hom mềm nhũn vào cùng nhóm thử.', 'Choose comparable cuttings', 'Use a healthy parent and retain species-appropriate nodes and leaves. Keep soft or rotting material out of the trial.'],
      ['Chuẩn bị phương án', 'Với nước, dùng cốc sạch và giữ lá phía trên mặt nước. Với giá thể, làm ẩm trước và dùng chậu thoát nước, tạo lỗ trước khi cắm.', 'Prepare the method', 'Use a clean water container with leaves above water, or pre-moisten a draining medium and make a hole before inserting the cutting.'],
      ['Giữ điều kiện ổn định', 'Đặt ở nơi sáng gián tiếp phù hợp cây. Kiểm tra nước hoặc giá thể khi chăm; không thêm nhiều chất kích rễ tự pha khi chưa biết nguyên nhân chậm ra rễ.', 'Keep conditions stable', 'Provide suitable indirect light. Inspect water or medium during care; do not add homemade rooting mixtures simply because roots are slow.'],
      ['Đánh giá đến sau sang chậu', 'Ghi số cây ổn định sau chuyển chậu, không chỉ số hom có rễ. Nếu thử hai cách, theo dõi đến cùng một giai đoạn.', 'Evaluate after potting', 'Count plants that establish after potting, not only rooted cuttings. Compare methods at the same final stage.'],
    ]),
    deepContentVi: `### 1. Chọn theo cách chăm được duy trì

Một cốc nước trên bàn có lợi thế là dễ nhìn bộ rễ. Với người mới, điều này giúp quan sát mà không nhổ hom. Tuy nhiên, nước trong không chứng minh hoàn toàn không có mầm bệnh. Cốc vẫn cần được vệ sinh, nước được thay phù hợp và lá không bị ngâm mục.

Giá thể giúp giữ hom đứng và cung cấp các khoảng khí khi vật liệu, chậu và cách tưới phù hợp. Nhưng công thức đắt tiền không bù được chậu bí lỗ thoát hoặc tưới quá nhiều. Màu bề mặt giá thể cũng không luôn phản ánh độ ẩm sâu bên dưới.

### 2. Ra rễ trong nước chưa kết thúc quy trình

Iowa State lưu ý cây ra rễ trong nước có thể gặp stress khi chuyển sang đất chậu. Vì vậy, nếu sản phẩm cuối là cây trồng chậu, hãy tính cả thời gian và chỗ dưỡng sau chuyển. Đừng để cốc thành một búi rễ rối chỉ vì chờ đủ một ngày định trước.

Khi chuyển, chuẩn bị chậu có lỗ thoát và giá thể đã ẩm. Đỡ hom, đặt rễ nhẹ nhàng và lấp vừa đủ giữ cây đứng. Giữ ánh sáng ổn định, tránh vừa thay môi trường rễ vừa đưa cây ra nắng gắt. Không gọi mọi trường hợp héo sau chuyển là nhiễm nấm.

### 3. Vật liệu phải phục vụ cây

Cát, perlite, vermiculite và các hỗn hợp đều có đặc tính khác nhau; không phải vật liệu nào cũng dùng giống nhau cho mọi loài. Bài này không đưa một tỷ lệ trộn chung hoặc ngưỡng pH, EC cố định vì chúng còn phụ thuộc cây, nước và cách đo.

Với một loài mới, tra hướng dẫn riêng, thử nhỏ và chỉ thay một yếu tố khi cần tìm nguyên nhân. Tránh đồng thời thay giá thể, bổ sung kích rễ và tăng tưới: nếu tình trạng đổi, sẽ khó biết yếu tố nào liên quan.

### 4. So sánh kết quả có ý nghĩa

Mẫu theo dõi do ban biên tập đề xuất gồm số hom bắt đầu, số hom có rễ và số cây ổn định sau sang chậu. Nếu một nhóm ít hom, chỉ dùng kết quả để cải thiện vườn nhà; không công bố thành tỷ lệ chắc chắn cho người khác.

Ghi thêm công thay nước hoặc kiểm tra ẩm, diện tích dùng và số chậu phải loại. Phương án thuận tiện nhất là phương án bạn duy trì được và tạo cây đạt mục tiêu cuối, không chỉ phương án cho ảnh bộ rễ đẹp.`,
    deepContentEn: `### 1. Choose care you can sustain

A glass of water makes roots visible without lifting the cutting. Clear water, however, does not prove freedom from pathogens. Clean the container, refresh the water as needed and prevent submerged leaves from decomposing.

A rooting medium supports the cutting and can retain air spaces when the material, container and watering are appropriate. An expensive recipe cannot compensate for blocked drainage or excessive watering. Surface color does not always reveal moisture deeper inside.

### 2. Water roots are an intermediate stage

Iowa State notes that water-rooted plants may experience stress when moved into potting mix. If the intended product is a potted plant, include growing-on space and care in the plan. Do not wait for a tangled root mass simply to meet a fixed calendar date.

Prepare a draining pot and pre-moistened medium. Support the cutting, position roots gently and fill enough to hold it upright. Keep light stable rather than changing the root environment and exposing it to strong sun at the same time. Wilting after potting is not automatically a fungal infection.

### 3. Match materials to the plant

Sand, perlite, vermiculite and blends have different properties. This guide deliberately gives no universal mixing ratio or pH and EC target: suitability depends on the plant, irrigation water and measurement method.

Consult species-specific instructions, start small and change one factor at a time when investigating problems. Changing medium, adding hormones and increasing watering simultaneously makes results difficult to interpret.

### 4. Compare meaningful outcomes

Our suggested record counts starting cuttings, rooted cuttings and established potted plants. A small home batch helps improve local practice; it does not establish a reliable success rate for other growers.

Also record water-changing or moisture-checking time, space occupied and discarded plants. Choose the method you can maintain through to a usable plant, rather than judging only by attractive root photographs.`,
    ...faq([
      ['Có cần chuyển từ nước sang perlite rồi mới sang đất không?', 'Không phải quy trình bắt buộc. Mỗi lần chuyển có thể làm xáo trộn rễ; chỉ thêm giai đoạn nếu hướng dẫn của loài và điều kiện thực tế có lý do rõ.', 'Must water-rooted cuttings move through perlite before potting?', 'No. Each transfer can disturb roots. Add an intermediate stage only when species guidance and your conditions provide a clear reason.'],
      ['Có được thêm đường hoặc mật ong vào cốc không?', 'Bài này không khuyến nghị. Không có cơ sở từ các nguồn đã dẫn để xem hỗn hợp tự pha đó là điều kiện cần hoặc thay thế vệ sinh.', 'Should I add sugar or honey to the water?', 'This guide does not recommend it. The cited sources do not establish such mixtures as necessary or as a substitute for hygiene.'],
      ['Giá thể khô mặt có phải tưới ngay không?', 'Cần kiểm tra phần giá thể quanh rễ và đặc tính cây. Đừng quyết định chỉ từ màu bề mặt hoặc một lịch tưới cố định.', 'Does a dry surface always mean watering is needed?', 'Check moisture around the roots and the species requirements. Do not rely only on surface color or a fixed schedule.'],
    ]),
    references: [refs.cuttings, refs.illinois],
    relatedArticleSlugs: ['nhan-giong-trau-ba-bang-dot-than', 'giam-canh-hung-chanh', 'sang-chau-duong-cay-sau-ra-re'],
  }),
  guide({
    slug: 'tach-bui-tach-cay-con',
    subcategorySlug: 'ky-thuat-nhan-giong',
    titleVi: 'Tách bụi và tách cây con: nhân giống lan ý, lưỡi hổ và lan chi',
    titleEn: 'Division and Plantlets: Propagate Peace Lily, Snake Plant and Spider Plant',
    subtitleVi: 'Nhìn cấu trúc chồi và rễ trước khi chia một chậu thành nhiều cây',
    subtitleEn: 'Inspect shoots and roots before turning one pot into several plants',
    excerptVi: 'Phân biệt chia bụi lan ý, tách chồi lưỡi hổ và dưỡng cây con lan chi. Mỗi phần tách cần có khả năng sống độc lập, không chỉ có lá.',
    excerptEn: 'Distinguish peace-lily division, snake-plant offsets and spider-plant plantlets. Each separated piece must be able to establish independently, not merely carry leaves.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa ba trường hợp riêng: bụi lan ý có rễ, chồi lưỡi hổ và cây con lan chi.',
    coverImageAltEn: 'Illustration of three separate examples: rooted peace-lily clumps, a snake-plant offset and a spider-plant plantlet.',
    tags: ['Kỹ thuật nhân giống', 'Propagation techniques', 'Tách bụi', 'Lan ý', 'Lưỡi hổ', 'Lan chi'],
    directAnswerSnippetVi: 'Lan ý có thể chia theo cụm chồi kèm rễ; lưỡi hổ có thể tách chồi con gắn với thân rễ; lan chi có thể dưỡng cây con trên ngó cho có rễ trước khi cắt rời. Không chia cây đang yếu chỉ để tăng số lượng, và không coi ba trường hợp là cùng một thao tác cắt.',
    directAnswerSnippetEn: 'Divide peace lily into rooted crowns, separate snake-plant offsets with their rhizome connection, and root spider-plant plantlets before severing the runner. Do not divide weak plants merely to increase numbers; these are three different structures and operations.',
    scientificData: { botanicalName: 'Spathiphyllum spp.; Dracaena trifasciata; Chlorophytum comosum', keyMetrics: metrics([
      ['Trường hợp thực hành', 'Practical examples', '3', 'Chia bụi, tách chồi và cây con trên ngó.', 'Clump division, offsets and runner plantlets.'],
      ['Nhóm cơ quan cần kiểm tra', 'Structures to check', '3', 'Lá khỏe, chồi/thân phù hợp và bộ rễ của phần tách.', 'Healthy leaves, suitable shoot/stem tissue and the division’s roots.'],
    ]) },
    ...workflow([
      ['Chọn cây đang khỏe', 'Kiểm tra sâu bệnh và khả năng tưới dưỡng sau tách. Chuẩn bị chậu sạch có lỗ thoát trước khi đưa cây ra khỏi chậu cũ.', 'Select a healthy plant', 'Check pests, disease and your ability to care for divisions. Prepare clean draining pots before removing the parent from its container.'],
      ['Quan sát cấu trúc', 'Gỡ nhẹ giá thể ngoài để thấy ranh giới cụm rễ. Với lan chi, có thể đặt cây con còn gắn ngó lên giá thể để dưỡng rễ trước.', 'Inspect the structure', 'Gently expose the outside of the root mass to find natural divisions. Spider-plant plantlets can root on medium while still attached to the runner.'],
      ['Tách ít, giữ đủ rễ', 'Tách theo ranh giới tự nhiên, dùng dụng cụ sắc sạch nếu cần cắt. Giữ phần cây đủ chồi và rễ; không xé bầu thành nhiều mảnh rất nhỏ.', 'Separate conservatively', 'Follow natural boundaries and use clean sharp tools where cutting is needed. Retain enough shoots and roots; avoid shredding the root ball into tiny pieces.'],
      ['Trồng và theo dõi riêng', 'Vào chậu vừa phần rễ, giữ độ sâu trồng phù hợp và ánh sáng gián tiếp. Tưới theo loài; không dùng cùng một mức ẩm cho cả ba cây.', 'Pot and monitor separately', 'Choose a pot suited to the roots, keep an appropriate planting depth and provide indirect light. Water by species, not with one moisture rule for all three.'],
    ]),
    deepContentVi: `### 1. Chia bụi khác cắt một đoạn thân

Chia bụi tận dụng phần cây đã có chồi và rễ, thay vì chờ một hom không rễ tái tạo toàn bộ bộ rễ. Iowa State nhấn mạnh mỗi phần chia cần đủ cơ quan khỏe để tiếp tục phát triển. Càng cố chia nhỏ để được nhiều chậu, phần dự trữ và bộ rễ cho từng chậu càng ít.

Với lô gia đình đầu tiên, ban biên tập đề xuất ưu tiên ít phần khỏe, dễ theo dõi. Một chậu đông thân nhưng rễ đang thối cần được xử lý như cây có vấn đề, không nên đưa ngay vào kế hoạch nhân hàng loạt.

### 2. Lan ý: theo cụm chồi có rễ

Lan ý trong bài là nhóm Spathiphyllum. Sau khi lấy bầu ra, quan sát cụm chồi mọc từ gốc và hệ rễ tương ứng. Gỡ theo ranh giới có thể tách, tránh kéo từng lá ra khỏi gốc. Nếu bầu quá chặt, dùng dụng cụ phù hợp để chia có kiểm soát, thay vì giật mạnh làm nát rễ.

Đừng chọn một chiếc chậu quá lớn cho một phần bụi nhỏ chỉ để cây có chỗ phát triển lâu dài. Lượng giá thể chưa có rễ chiếm giữ khiến việc kiểm soát ẩm khó hơn.

### 3. Lưỡi hổ: tìm chồi con và thân rễ

Lưỡi hổ ở đây là Dracaena trifasciata, còn thường gặp dưới tên Sansevieria trifasciata. Quan sát phần nối chồi con với cây mẹ và rễ của chồi trước khi tách. Phương pháp này khác giâm lá thành các đoạn.

Không lấy lịch tưới lan ý áp cho lưỡi hổ. Sau thao tác, theo dõi tình trạng mô và ẩm quanh rễ; tránh giữ giá thể luôn sũng. Nếu cần giữ đặc điểm của một giống cụ thể, xác minh tên giống và phương pháp trước khi hứa với người nhận cây.

### 4. Lan chi: cho cây con có rễ trước

Lan chi Chlorophytum comosum tạo cây con trên ngó. Illinois Extension mô tả cách đặt cây con lên giá thể khi nó còn gắn cây mẹ, rồi cắt rời sau khi có rễ. Cách này thuận tiện khi cây con còn nhỏ và bạn có chỗ đặt một chậu bên cạnh.

Gắn nhãn ngày tách và cây mẹ cho từng chậu. Theo dõi độ vững, mô gốc và lá sau chăm; chỉ bàn giao khi cây đã ổn định, không lấy hình chụp ngay sau chia bụi làm bằng chứng cây đã hồi phục.`,
    deepContentEn: `### 1. Division is different from a stem cutting

Division starts with shoots and roots already present rather than asking an unrooted cutting to regenerate a root system. Iowa State emphasizes retaining healthy vegetative structures in each piece. Dividing too finely reduces the roots and reserves available to each new pot.

For a first home batch, we suggest a few substantial divisions that are easy to monitor. A crowded plant with rotting roots is a plant-health problem, not immediate stock for mass multiplication.

### 2. Peace lily: follow rooted crowns

This guide concerns Spathiphyllum. After removing the root ball, locate the basal crowns and associated roots. Separate along suitable boundaries rather than pulling individual leaves from the base. Where the ball is dense, use an appropriate tool for a controlled division instead of tearing roots apart.

Avoid a very large pot for a small division simply to leave room for future growth. A large volume of unoccupied medium makes moisture management more difficult.

### 3. Snake plant: locate offsets and rhizomes

The snake plant here is Dracaena trifasciata, also widely called Sansevieria trifasciata. Inspect the offset’s connection and roots before separation. This differs from making sections of a leaf for leaf propagation.

Do not apply the peace lily’s watering routine to snake plant. Monitor tissue condition and root-zone moisture and avoid continuously saturated medium. If preserving a cultivar trait matters, verify the cultivar and method before promising it to a buyer.

### 4. Spider plant: root plantlets before separation

Chlorophytum comosum produces plantlets on runners. Illinois Extension describes rooting attached plantlets in medium before severing them. This is useful for small plantlets when there is room for an adjacent pot.

Label each pot with the parent and separation date. Monitor stability, basal tissue and foliage during recovery. Hand over established plants; a photograph taken immediately after division does not prove recovery.`,
    ...faq([
      ['Có thể chia mọi cây nhiều thân thành bụi không?', 'Không. Cần xác định cấu trúc chồi, thân và rễ. Nhiều hom trồng chung một chậu hoặc cây không có cụm rễ chia được cần cách xử lý khác.', 'Can every multi-stemmed plant be divided?', 'No. Inspect shoots, stems and roots. Several cuttings planted together, or a plant without separable rooted crowns, require a different approach.'],
      ['Có cần bón phân ngay sau tách không?', 'Không mặc định. Xem dinh dưỡng sẵn trong giá thể và chờ cây hồi phục theo hướng dẫn loài; thêm nhiều phân không sửa được rễ bị tổn thương.', 'Should divisions be fertilized immediately?', 'Not automatically. Consider nutrients already in the mix and allow species-appropriate recovery. Extra fertilizer does not repair damaged roots.'],
      ['Cây con lan chi chưa có rễ có nên cắt không?', 'Với người mới, có thể giữ nó gắn với ngó và đặt lên giá thể cho có rễ rồi mới cắt, như hướng dẫn Illinois trong nguồn tham khảo.', 'Should I cut off an unrooted spider-plant plantlet?', 'Beginners can leave it attached and rest it on rooting medium until roots form, following the Illinois guidance referenced here.'],
    ]),
    references: [refs.division, refs.structures, refs.repotting],
    relatedArticleSlugs: ['chon-phuong-phap-nhan-giong', 'sang-chau-duong-cay-sau-ra-re', 'ban-lo-cay-giong-dau-tien'],
  }),
  guide({
    slug: 'giam-canh-hung-chanh',
    subcategorySlug: 'nhan-giong-tung-cay',
    titleVi: 'Cách giâm húng chanh tại nhà: chọn hom, giữ ẩm và sang chậu',
    titleEn: 'Propagate Cuban Oregano at Home: Cuttings, Moisture and Potting',
    subtitleVi: 'Hướng dẫn cho Coleus amboinicus, còn gặp tên Plectranthus amboinicus',
    subtitleEn: 'A guide to Coleus amboinicus, also known as Plectranthus amboinicus',
    excerptVi: 'Chọn đúng húng chanh lá dày có lông, lấy hom khỏe, giâm vào giá thể thoát nước và theo dõi rễ trước khi chuyển chậu.',
    excerptEn: 'Identify thick, softly hairy Cuban oregano leaves, take healthy cuttings, use a draining medium and check rooting before potting on.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa húng chanh có lá mọng phủ lông và mép khía tròn, bên cạnh các hom trong chậu nhỏ.',
    coverImageAltEn: 'Illustration of Cuban oregano with fleshy hairy scalloped leaves beside cuttings in small pots.',
    tags: ['Nhân giống theo từng cây', 'Plant-by-plant guides', 'Húng chanh', 'Coleus amboinicus', 'Giâm cành'],
    directAnswerSnippetVi: 'Giâm húng chanh bằng hom thân khỏe có mắt: bỏ lá phần sẽ cắm xuống, đặt hom vào giá thể mới thoát nước và giữ ở nơi sáng gián tiếp. Giữ ẩm vừa, không để chậu ngâm nước. Chuyển chậu khi bộ rễ đủ giữ cây ổn định; không hứa một số ngày ra rễ hoặc tỷ lệ sống cố định.',
    directAnswerSnippetEn: 'Use a healthy Cuban oregano stem with nodes, remove leaves from the buried portion and insert it into fresh draining medium in bright indirect light. Keep it moderately moist without standing water. Pot on when roots can support establishment; there is no fixed rooting deadline or guaranteed survival rate.',
    scientificData: { botanicalName: 'Coleus amboinicus (syn. Plectranthus amboinicus)', family: 'Lamiaceae', keyMetrics: metrics([
      ['Mắt trên hom mẫu', 'Nodes on a suggested trial cutting', '2–3', 'Gợi ý thao tác cho lô gia đình; không phải kích thước tối ưu đã thí nghiệm.', 'An editorial home-trial suggestion, not an experimentally established optimum.'],
      ['Mốc theo dõi', 'Observation stages', '3', 'Hom còn chắc, có rễ, ổn định sau sang chậu.', 'Firm cutting, root formation and establishment after potting.'],
    ]) },
    ...workflow([
      ['Nhận diện và chọn cây mẹ', 'Chọn cây khỏe, lá dày có lông mềm, mép khía tròn và thân không thối. Xác minh tên cây nếu mua dưới tên thương mại không rõ.', 'Identify and select the parent', 'Choose healthy stock with fleshy softly hairy scalloped leaves and a sound stem. Verify identity when a trade name is ambiguous.'],
      ['Chuẩn bị hom', 'Dùng dụng cụ sắc sạch lấy hom có 2–3 mắt cho lô thử. Bỏ lá phía gốc sẽ nằm trong giá thể, giữ lá khỏe phía trên và tránh dập thân mọng.', 'Prepare cuttings', 'For a trial, take a cutting with 2–3 nodes using clean sharp tools. Remove leaves from the buried portion, retain healthy upper leaves and avoid crushing the succulent stem.'],
      ['Giâm và đặt khay', 'Làm ẩm giá thể mới có khả năng thoát nước, tạo lỗ và cắm phần gốc. Đặt nơi sáng gián tiếp, tránh nắng chiếu trực tiếp vào hom mới.', 'Insert and position', 'Pre-moisten fresh draining medium, make a planting hole and insert the base. Provide bright indirect light rather than direct sun on new cuttings.'],
      ['Theo dõi rồi sang chậu', 'Kiểm tra ẩm và thân gốc, không nhổ hom mỗi ngày. Khi rễ đã hình thành và có thể chuyển nhẹ nhàng, vào chậu vừa rồi tiếp tục dưỡng.', 'Monitor and pot on', 'Check moisture and stem condition without pulling the cutting daily. Once roots form and can be handled gently, move to a suitable pot and continue recovery care.'],
    ]),
    deepContentVi: `### 1. Đúng cây trước khi đúng kỹ thuật

Húng chanh trong bài là Coleus amboinicus, còn gặp tên Plectranthus amboinicus. RHS mô tả cây có lá mọng, phủ lông mềm và mép khía tròn, có thể nhân bằng hom. Đừng suy từ chữ “húng” rằng húng quế, bạc hà và húng chanh dùng cùng một quy trình.

Nếu định làm cây giống, lưu nhãn nguồn cây mẹ ngay từ đầu. Ảnh trong bài là minh họa AI để hỗ trợ hình dung, không phải chứng nhận nhận diện cây bạn đang có. Khi hình dạng cây không khớp, hãy xác minh trước khi nhân hoặc sử dụng.

### 2. Lấy hom vừa sức cây mẹ

Chọn nhánh khỏe và tránh hom có phần gốc mềm nhũn, vết bất thường hay sâu hại. Gợi ý 2–3 mắt trong bài là cách tổ chức lô thử nhỏ, không phải công bố chiều dài tối ưu. Thân và lá mọng dễ bị dập nếu kéo cùn hoặc bị bó quá chặt.

Chỉ bỏ lá ở đoạn sẽ cắm vào giá thể và điều chỉnh lượng lá theo tình trạng hom. Không mặc định phải cắt một tỷ lệ phần trăm giống nhau cho mọi cành. Chuẩn bị chậu và giá thể trước để hom không nằm phơi trong lúc tìm dụng cụ.

### 3. Giữ ẩm không đồng nghĩa làm ướt liên tục

Dùng giá thể mới dành cho ươm, phù hợp điều kiện tưới của bạn và có thoát nước. Nguồn RHS nói đến môi trường ẩm nhưng thoát nước; không nên biến điều này thành chỉ dẫn để chậu ngâm trong đĩa nước. Đặt hom mới ở sáng gián tiếp, quan sát trước khi tăng nắng khi cây đã ổn định.

Khi khí hậu nóng ẩm, không mặc định trùm kín bằng túi. Nếu dùng che ẩm vì hom mất nước nhanh, cần kiểm tra thông khí và nhiệt bên trong; gỡ hoặc điều chỉnh khi đọng nước kéo dài. Bài không đề xuất tro, mật ong hoặc bột quế như chất sát trùng hay kích rễ đã được chứng minh.

### 4. Phân biệt chồi mới với cây đã sẵn sàng

Chồi có thể xuất hiện trước khi bộ rễ đủ mạnh. Tránh nhổ để đếm rễ hàng ngày; quan sát qua thành chậu nếu có hoặc kiểm tra nhẹ ở mốc phù hợp. Nếu thân gốc chuyển mềm và thối, tách khỏi nhóm khỏe thay vì tăng phân.

Sau sang chậu, ghi nhận cây có giữ lá, đứng vững và tiếp tục sinh trưởng trong điều kiện chăm bình thường hay không. Nếu bán hoặc tặng, nói rõ đó là cây mới sang chậu hay đã dưỡng ổn định. Bài hướng dẫn nhân giống, không đưa chỉ định điều trị bệnh hoặc khuyến nghị sử dụng làm thuốc.`,
    deepContentEn: `### 1. Identify the plant first

This guide concerns Coleus amboinicus, also known as Plectranthus amboinicus. RHS describes fleshy, velvety, scalloped foliage and propagation by cuttings. Vietnamese herb names can overlap; do not assume basil, mint and Cuban oregano require identical treatment.

Record the parent plant’s source when producing stock. The AI cover supports illustration, not identification certification. Verify an unfamiliar plant before propagating or using it.

### 2. Take manageable cuttings

Choose healthy shoots without a soft rotting base, unusual lesions or pests. The suggested 2–3 nodes are a practical small-trial choice, not a published optimum. Dull tools and tight handling can crush succulent stems and leaves.

Remove foliage from the portion going into the medium and adjust retained foliage to the cutting’s condition. Do not apply a universal percentage of leaf removal. Prepare containers and medium first so cuttings are not left exposed while equipment is gathered.

### 3. Moist does not mean continuously wet

Use fresh propagation medium with drainage suited to your watering conditions. RHS describes moist but well-drained conditions, not pots standing in water. Keep new cuttings in bright indirect light and increase exposure only after establishment and observation.

In hot humid conditions, do not automatically seal cuttings in bags. Where a cover is needed to reduce water loss, monitor ventilation and trapped heat and adjust persistent condensation. This guide does not present ash, honey or cinnamon as proven disinfectants or rooting treatments.

### 4. Shoots do not prove readiness

A shoot may develop before roots can support the plant. Avoid daily pulling to count roots; observe through a suitable container or inspect gently at an appropriate stage. Isolate a soft rotting base instead of adding fertilizer.

After potting, record leaf retention, stability and continued growth under ordinary care. When sharing or selling, distinguish newly potted plants from established stock. This propagation guide makes no medicinal treatment recommendations.`,
    ...faq([
      ['Có thể giâm húng chanh trong nước không?', 'Một số hom có thể ra rễ trong nước, nhưng bài chọn giá thể làm quy trình chính. Nếu thử nước, ghi riêng lô và tính cả khả năng ổn định sau chuyển chậu.', 'Can Cuban oregano be rooted in water?', 'Some cuttings may root in water, but this guide uses medium as its main method. Record a water trial separately and include establishment after potting.'],
      ['Bao nhiêu ngày thì bán được?', 'Không chốt bằng lịch chung. Chờ rễ và cây sau sang chậu ổn định, rồi mô tả đúng trạng thái thực tế cho người mua.', 'How many days until sale?', 'There is no universal deadline. Wait for rooting and stable establishment after potting, then describe the actual plant condition.'],
      ['Có cần dùng kích rễ không?', 'Không mặc định là cần. Nếu dùng sản phẩm thương mại, chọn sản phẩm phù hợp và làm đúng nhãn; không tự tăng nồng độ để ép ra rễ.', 'Is rooting hormone required?', 'Not automatically. If using a commercial product, choose an appropriate one and follow its label rather than increasing the concentration to force roots.'],
    ]),
    references: [refs.oregano, refs.illinois, refs.cuttings],
    relatedArticleSlugs: ['giam-canh-trong-nuoc-hay-gia-the', 'sang-chau-duong-cay-sau-ra-re', 'tinh-gia-thanh-cay-giong'],
  }),
  guide({
    slug: 'nhan-giong-trau-ba-bang-dot-than',
    subcategorySlug: 'nhan-giong-tung-cay',
    titleVi: 'Nhân giống trầu bà bằng đốt thân: chọn mắt và chuyển cây sang chậu',
    titleEn: 'Propagate Golden Pothos from Stem Nodes and Establish It in a Pot',
    subtitleVi: 'Phân biệt hom có mắt với một chiếc lá rời',
    subtitleEn: 'Distinguish a node-bearing cutting from a detached leaf',
    excerptVi: 'Hướng dẫn cho Epipremnum aureum: tìm đốt, giữ mắt khỏe, đặt hom đúng chiều và theo dõi đến khi cây ổn định sau sang chậu.',
    excerptEn: 'A guide to Epipremnum aureum: locate a node, retain a healthy bud, orient the cutting correctly and follow it through establishment.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa đoạn thân trầu bà có đốt, lá hình tim và mấu rễ khí sinh, cạnh một hom trong chậu.',
    coverImageAltEn: 'Illustration of a pothos stem with nodes, a heart-shaped leaf and an aerial root nub beside a potted cutting.',
    tags: ['Nhân giống theo từng cây', 'Plant-by-plant guides', 'Trầu bà', 'Epipremnum aureum', 'Giâm cành'],
    directAnswerSnippetVi: 'Với trầu bà Epipremnum aureum, lấy đoạn thân khỏe có ít nhất một đốt nguyên vẹn và mắt sinh trưởng. Cho phần đốt thích hợp tiếp xúc với nước hoặc giá thể ẩm, giữ lá không bị vùi hay ngâm. Một lá chỉ còn cuống, không mang đốt thân có mắt, không phải hom hoàn chỉnh để tạo dây trầu bà mới.',
    directAnswerSnippetEn: 'For Epipremnum aureum, use a healthy stem section with at least one intact node and growing bud. Place the appropriate node in water or moist medium while keeping leaves unburied and above water. A leaf and petiole without a node-bearing stem are not a complete cutting for producing a new vine.',
    scientificData: { botanicalName: 'Epipremnum aureum', family: 'Araceae', keyMetrics: metrics([
      ['Đốt nguyên vẹn trên hom', 'Intact nodes per cutting', '≥1', 'Đốt phải có mô sống và mắt phù hợp; số đốt không chứng minh khả năng sống.', 'The node must have viable tissue and a suitable bud; node count alone does not prove viability.'],
      ['Mốc theo dõi', 'Observation stages', '3', 'Đốt khỏe, rễ hình thành, cây ổn định sau vào chậu.', 'Healthy node, root formation and establishment after potting.'],
    ]) },
    ...workflow([
      ['Xác định đốt và cây mẹ', 'Chọn Epipremnum aureum khỏe. Tìm nơi lá gắn vào thân và mắt gần đó; mấu rễ khí sinh hỗ trợ quan sát nhưng không thay mắt sinh trưởng.', 'Locate the node and parent', 'Use healthy Epipremnum aureum. Locate the leaf attachment and nearby bud. An aerial-root nub helps recognition but does not replace a growing bud.'],
      ['Cắt đoạn thân', 'Dùng kéo sắc sạch cắt giữa các đốt, giữ đốt nguyên vẹn. Bỏ lá sẽ ngập hoặc bị vùi, tránh làm dập mắt và ghi chiều gốc–ngọn.', 'Prepare the stem section', 'Cut between nodes with clean sharp shears, leaving the node intact. Remove leaves that would be submerged or buried and retain orientation without bruising the bud.'],
      ['Chọn một cách giâm', 'Đặt đốt thích hợp trong cốc nước sạch hoặc giá thể mới thoát nước; giữ lá phía trên. Để nơi sáng gián tiếp và theo dõi phần thân.', 'Choose one rooting method', 'Place the suitable node in clean water or fresh draining medium with leaves above it. Provide indirect light and inspect the stem.'],
      ['Chuyển chậu và dưỡng', 'Khi có rễ đủ để xử lý nhẹ nhàng, chuyển vào chậu vừa phần rễ, giữ cây ổn định. Không đổi cả ánh sáng và cách tưới đột ngột cùng lúc.', 'Pot and establish', 'Once roots allow gentle handling, use a pot suited to the root system and stabilize the cutting. Avoid abrupt simultaneous changes in light and watering.'],
    ]),
    deepContentVi: `### 1. Khoanh rõ cây đang hướng dẫn

Tên trầu bà được dùng cho nhiều cây cảnh khác nhau. Bài này chỉ hướng dẫn Epipremnum aureum, thường có lá hình tim và dạng leo. Không suy rộng mọi chi tiết sang cây được bán với tên trầu bà nhưng thuộc loài khác.

Iowa State liệt kê pothos trong nhóm cây có thể nhân bằng hom thân. Khi giữ giống để bán, ngoài tên thông dụng nên lưu ảnh cây mẹ và nguồn mua; không tự gắn tên giống đắt tiền chỉ từ một lá có màu khác thường.

### 2. Đốt, cuống lá và rễ khí sinh

Đốt là vị trí lá gắn với thân, gần đó có mô sinh trưởng cần thiết để tạo chồi mới. Cuống chỉ nối lá với thân. Một lá đẹp nhưng bị cắt rời không kèm phần thân có mắt không tương đương hom dùng trong hướng dẫn này.

Mấu rễ khí sinh và mắt chồi có vai trò khác nhau. Khi cắt, để lại phần thân đủ giữ đốt không bị dập; không cố cạo hoặc bổ mắt để “đánh thức”. Hom không lá có thể là một kỹ thuật riêng, nhưng bài chọn hom có lá cho người mới dễ theo dõi.

### 3. Chỉ cần một môi trường được chăm tốt

Bạn có thể chọn nước hoặc giá thể phù hợp để bắt đầu. Không có yêu cầu phải đi qua nhiều môi trường liên tiếp. Giữ phần lá bên trên mặt nước hoặc mặt giá thể, đặt hom tránh nắng gắt và xử lý riêng hom có mô mềm nhũn.

Nếu dùng cốc nước, theo dõi nước bẩn và phần thân ngâm. Nếu dùng giá thể, ưu tiên khả năng thoát nước và giữ hom đứng, không chôn toàn bộ lá để cố định. Bật chồi không đủ chứng minh rễ đã sẵn sàng cho việc bán.

### 4. Từ hom thành cây trồng chậu

Chuẩn bị chậu mới trước khi lấy hom ra. Đỡ thân, tránh bóp rễ non và lấp giá thể quanh rễ nhẹ nhàng. Cây chuyển từ nước có thể cần thời gian thích nghi; đừng đưa ngay vào nắng trực tiếp để làm cây “cứng” nhanh.

Nhật ký lô nên ghi riêng ngày giâm, ngày phát hiện rễ và ngày vào chậu. Trước khi giao, kiểm tra cây đứng vững, lá không héo tăng dần và không có dấu hiệu thối ở phần thân. Tấm ảnh rễ trong cốc chỉ chứng minh trạng thái lúc chụp, không chứng minh cây đã ổn định trong chậu.`,
    deepContentEn: `### 1. Define the plant covered

The Vietnamese common name trầu bà is applied to several ornamentals. This article covers the climbing Epipremnum aureum, commonly with heart-shaped leaves. Do not extend every detail to another species sold under a similar name.

Iowa State lists pothos among plants propagated by stem cuttings. For sale stock, retain the common and scientific name, a parent photograph and purchase source. A leaf with unusual color is not sufficient evidence for an expensive cultivar name.

### 2. Nodes, petioles and aerial roots

A node is the leaf attachment on the stem, with growing tissue needed for a new shoot nearby. The petiole connects leaf and stem. An attractive detached leaf lacking a node-bearing stem is not the cutting described here.

Aerial-root nubs and shoot buds perform different functions. Leave enough sound stem to protect the node and do not scrape or split the bud to stimulate it. Leafless-node propagation is a separate technique; this beginner guide uses a leafy cutting for easier observation.

### 3. One well-managed environment is enough

Choose water or an appropriate rooting medium. There is no requirement to move through several environments in sequence. Keep leaves above water or medium, avoid strong direct sun and isolate any cutting with soft rotting tissue.

In water, monitor cleanliness and the submerged stem. In medium, maintain drainage and support the cutting without burying its leaves. New shoots alone do not establish that roots are ready for sale.

### 4. From cutting to established pot

Prepare the pot before removing the cutting. Support the stem, avoid squeezing young roots and gently fill around them. Water-rooted plants may need time to adapt; immediate direct sunlight is not a shortcut to hardening.

Record cutting, first-root and potting dates separately. Before handover, check stability, worsening wilt and basal rot. A photograph of roots in a glass records that moment; it does not show that the plant has established in potting mix.`,
    ...faq([
      ['Có thể chỉ giâm một lá trầu bà không?', 'Một lá chỉ có cuống mà không có đoạn thân mang đốt và mắt không phải hom hoàn chỉnh trong quy trình này. Chọn đoạn thân có đốt khỏe.', 'Can I propagate just a pothos leaf?', 'A leaf and petiole without a node-bearing stem and bud are not a complete cutting in this method. Use a healthy node-bearing stem section.'],
      ['Ra rễ trong nước rồi có thể bán như cây trồng chậu không?', 'Cần chuyển và dưỡng trước nếu mô tả là cây trồng chậu đã ổn định. Nếu bán hom ra rễ trong nước, phải nói rõ trạng thái đó.', 'Can a water-rooted cutting be sold as an established potted plant?', 'Pot and establish it first if that is the description. If selling water-rooted material, clearly state that condition.'],
      ['Có áp dụng cho mọi cây tên trầu bà không?', 'Không. Xác định tên khoa học trước; bài chỉ áp dụng cho Epipremnum aureum.', 'Does this apply to every plant called pothos?', 'No. Verify the scientific name first; this guide covers Epipremnum aureum.'],
    ]),
    urbanSafetyNoticeVi: 'Đây là cây cảnh, không phải cây gia vị. Tránh để trẻ nhỏ hoặc vật nuôi nhai cây; rửa tay sau khi thao tác với nhựa cây.',
    urbanSafetyNoticeEn: 'This is an ornamental, not a culinary herb. Prevent children and pets from chewing it and wash hands after handling sap.',
    references: [refs.houseplants, refs.cuttings, refs.illinois],
    relatedArticleSlugs: ['giam-canh-trong-nuoc-hay-gia-the', 'sang-chau-duong-cay-sau-ra-re', 'ban-lo-cay-giong-dau-tien'],
  }),
  guide({
    slug: 'phong-benh-chet-rap-cay-con',
    subcategorySlug: 'cham-soc-cay-giong',
    titleVi: 'Cây con đổ rạp, thối gốc trong khay ươm: nhận biết và phòng bệnh chết rạp',
    titleEn: 'Collapsed Seedlings and Rotted Stem Bases: Recognize and Prevent Damping-Off',
    subtitleVi: 'Ưu tiên phòng bệnh và tách nguồn lây, không chẩn đoán tác nhân chỉ bằng ảnh',
    subtitleEn: 'Focus on prevention and separation rather than identifying pathogens from a photograph',
    excerptVi: 'Nhận biết dấu hiệu nghi chết rạp ở cây gieo hạt, kiểm tra các nguyên nhân gây héo khác và tổ chức vệ sinh để giảm nguy cơ cho khay khỏe.',
    excerptEn: 'Recognize possible damping-off in seedlings, check other causes of wilting and organize hygiene to protect healthy trays.',
    readTimeMinutes: 7,
    coverImageAltVi: 'Minh họa khay cây con với cây khỏe đứng thẳng và một cây có đoạn thân sát giá thể bị thắt, đổ rạp.',
    coverImageAltEn: 'Illustration of upright seedlings beside one collapsed seedling with a constricted stem at the medium surface.',
    tags: ['Chăm sóc cây giống', 'Seedling and young plant care', 'Chết rạp', 'Vệ sinh khay ươm', 'Phòng bệnh'],
    directAnswerSnippetVi: 'Cây gieo hạt bị mềm, thắt đoạn thân sát giá thể rồi đổ có thể mắc bệnh chết rạp; hạt cũng có thể thối trước khi mọc. Tách cây nghi bệnh, tránh dùng chung nước tưới và kiểm tra thoát nước, ánh sáng, vệ sinh. Cây héo vì nóng hoặc khô không mặc nhiên là chết rạp; xác định tác nhân cần chuyên môn phù hợp.',
    directAnswerSnippetEn: 'Soft, constricted stems at the medium surface followed by collapse can indicate damping-off; seed may also rot before emergence. Separate suspect plants, avoid shared runoff and review drainage, light and hygiene. Heat or drought wilt is not automatically damping-off; identifying the pathogen requires suitable expertise.',
    scientificData: { keyMetrics: metrics([
      ['Thời điểm có thể biểu hiện', 'Possible disease stages', '2', 'Trước mọc và sau mọc ở cây gieo hạt.', 'Before and after emergence in seed-grown plants.'],
      ['Nhóm kiểm tra phòng ngừa', 'Prevention review areas', '4', 'Vật liệu, nước, môi trường và vệ sinh.', 'Materials, water, environment and hygiene.'],
    ]) },
    ...workflow([
      ['Dừng tưới chung và quan sát', 'Chụp tình trạng thân sát mặt giá thể và ghi các ô bị ảnh hưởng. Không chuyển cây nghi bệnh qua các khay khỏe để so sánh.', 'Stop shared watering and inspect', 'Photograph the stem at medium level and record affected cells. Do not carry suspect plants through healthy trays for comparison.'],
      ['Tách vật liệu nghi bệnh', 'Tách cây và phần giá thể liên quan để loại bỏ phù hợp, tránh rơi vãi hoặc đưa vào vật liệu ươm mới. Làm sạch dụng cụ sau xử lý.', 'Separate suspect material', 'Separate affected plants and associated medium for appropriate disposal without scattering debris or adding it to fresh propagation material. Clean tools afterwards.'],
      ['Rà lại điều kiện', 'Kiểm tra chậu có thoát không, giá thể có luôn sũng không, cây có thiếu sáng hoặc bị nóng không. Không tăng phân hay phun hỗn hợp tự pha để thử vận may.', 'Review conditions', 'Check drainage, persistent saturation, inadequate light and overheating. Do not add fertilizer or spray homemade mixtures as a speculative cure.'],
      ['Theo dõi và xin chẩn đoán khi cần', 'Ghi cây mới bị ảnh hưởng và điều chỉnh đã làm. Nếu lan rộng hoặc tái diễn, nhờ đơn vị chẩn đoán cây trồng, cung cấp ảnh và nhật ký chăm.', 'Monitor and seek diagnosis if needed', 'Record newly affected plants and changes made. Seek plant diagnostic support for spreading or recurrent problems, supplying photographs and care records.'],
    ]),
    deepContentVi: `### 1. Chết rạp là một nhóm bệnh

UC IPM mô tả chết rạp có thể xuất hiện trước khi cây mọc hoặc làm cây non đổ sau mọc. Nhiều tác nhân có thể gây triệu chứng tương tự. Vì vậy, nhìn một gốc đen không đủ để khẳng định tên một loại nấm rồi chọn thuốc.

Phạm vi bài là cây gieo hạt trong khay hoặc chậu. Hom giâm bị thối thân cũng cần kiểm tra vệ sinh và ẩm, nhưng không tự coi mọi trường hợp thối hom là cùng một bệnh của cây gieo hạt.

### 2. Quan sát đúng bộ phận

Kiểm tra đoạn thân sát mặt giá thể có mềm, mảnh hoặc thắt lại không; ghi cả tình trạng rễ và số ô không mọc. So sánh với điều kiện tưới, nóng và ánh sáng vừa xảy ra. Cây héo vào trưa nóng nhưng thân gốc còn chắc khác với cây có mô gốc đã phân hủy.

Những dấu hiệu đó định hướng kiểm tra, không phải phép thử chắc chắn tại nhà. Chụp toàn khay và ảnh gần gốc, ghi ngày gieo, nguồn hạt, loại giá thể cùng diễn biến tưới sẽ hữu ích hơn chỉ gửi ảnh một chiếc lá héo.

### 3. Bảo vệ phần khay còn khỏe

Đề xuất thao tác của ban biên tập là xử lý khay khỏe trước và khay nghi bệnh sau, dùng dụng cụ riêng khi có thể. Tránh để nước từ khay nghi bệnh chảy sang khay khỏe hoặc dùng nước hứng để tưới lại. Đừng mang cây bệnh đi khắp góc ươm để tìm ánh sáng chụp ảnh.

Minnesota chỉ ra nước dùng chung, khay, dụng cụ và vật liệu bẩn có thể liên quan đường lây. Khi bỏ cây, tránh làm vương giá thể lên bàn sạch. Với lô sau, bắt đầu lại bằng vật liệu phù hợp và rà cả nguồn gây tái nhiễm, không chỉ thay một sản phẩm.

### 4. Phòng từ khâu chuẩn bị

Khả năng thoát nước, chất lượng hạt và điều kiện giúp cây mọc khỏe là nền tảng. Tưới theo trạng thái thực tế, tránh giá thể sũng kéo dài và mật độ khiến khó chăm. Làm sạch đất bám trước khi khử khuẩn khay theo nhãn chất được dùng; không tự trộn hóa chất.

Bài không kê thuốc hoặc đưa nồng độ hoạt chất dùng chung. Nếu vấn đề tiếp tục lan, tìm chẩn đoán và chỉ dùng sản phẩm được phép cho cây, mục đích và nơi sử dụng theo hướng dẫn hiện hành. Không bán cây nghi bệnh hoặc dùng một lần phun để quảng cáo cây đã được chứng nhận sạch bệnh.`,
    deepContentEn: `### 1. Damping-off is a disease group

UC IPM describes losses before emergence as well as collapse of emerged seedlings. Several pathogens can produce similar symptoms. A dark stem base alone does not identify a fungus or justify a particular treatment.

This article covers seed-grown plants in trays or pots. Rotting cuttings also call for moisture and hygiene checks, but every cutting rot should not automatically be classified as the same seedling disease.

### 2. Inspect the relevant tissue

Check for soft, thin or constricted stem tissue at medium level. Record roots and cells that never emerged, alongside recent watering, heat and light conditions. Midday wilting with a firm stem base differs from decomposed basal tissue.

These observations guide investigation rather than provide a definitive home test. Whole-tray and close-up photographs, sowing date, seed source, medium and watering history are more useful than an isolated photograph of a wilted leaf.

### 3. Protect healthy stock

Our suggested handling sequence is healthy trays first and suspect trays last, with separate tools where practical. Keep suspect runoff away from healthy plants and do not recycle it for watering. Avoid carrying diseased plants through the nursery to find better photography light.

Minnesota identifies shared water and contaminated containers, equipment and materials as possible transmission routes. Avoid scattering medium when removing plants. For the next batch, review recontamination routes as well as choosing fresh suitable materials.

### 4. Prevention begins before sowing

Drainage, good-quality seed and conditions supporting healthy emergence form the foundation. Water according to observed conditions, avoid persistent saturation and leave access for care. Remove debris before disinfecting trays according to the relevant product label; do not mix chemicals.

This guide prescribes no pesticide or universal active-ingredient dose. For continued spread, seek diagnosis and use only currently permitted products for the crop, purpose and location as directed. Do not sell suspect plants or imply that one spray provides disease-free certification.`,
    ...faq([
      ['Cây đã đổ vì thối gốc có dựng lại để bán được không?', 'Không nên coi đó là cây đã hồi phục. Tách cây nghi bệnh; bài ưu tiên bảo vệ lô khỏe, không hứa cứu cây có mô gốc đã thối.', 'Can a collapsed plant with a rotted base simply be supported and sold?', 'Do not treat it as recovered stock. Separate it; this guide prioritizes protecting healthy plants and does not promise to rescue decomposed basal tissue.'],
      ['Mặt giá thể có mốc trắng là chắc chắn chết rạp không?', 'Không. Màu mốc bề mặt không đủ định danh bệnh; xem cả thân, rễ, diễn biến và điều kiện, rồi xin chẩn đoán khi cần.', 'Does white surface mold prove damping-off?', 'No. Surface appearance alone is insufficient; inspect stems, roots, progression and conditions and seek diagnosis when needed.'],
      ['Có cần thay cả cách tưới khi chỉ một ô bị không?', 'Cần kiểm tra cách tưới và đường nước dùng chung, nhưng điều chỉnh theo quan sát. Không làm khô toàn khay cực đoan khiến cây khỏe mất nước.', 'Should all watering change after one affected cell?', 'Review watering and shared runoff, then adjust based on observations. Do not severely dry the whole tray and dehydrate healthy seedlings.'],
    ]),
    references: [refs.ucDamping, refs.damping],
    relatedArticleSlugs: ['bo-tri-goc-vuon-uom-tai-nha', 'sang-chau-duong-cay-sau-ra-re', 'chon-phuong-phap-nhan-giong'],
  }),
  guide({
    slug: 'sang-chau-duong-cay-sau-ra-re',
    subcategorySlug: 'cham-soc-cay-giong',
    titleVi: 'Cành giâm đã ra rễ: khi nào sang chậu và cách dưỡng cây sau chuyển chậu',
    titleEn: 'Your Cutting Has Roots: When to Pot It and How to Help It Establish',
    subtitleVi: 'Quyết định theo bộ rễ và trạng thái cây, không chỉ theo lịch',
    subtitleEn: 'Judge roots and plant condition rather than the calendar alone',
    excerptVi: 'Chuẩn bị chậu, hạn chế đứt rễ và điều chỉnh ánh sáng từng bước để đưa hom đã ra rễ thành cây giống ổn định.',
    excerptEn: 'Prepare a suitable pot, minimize root damage and adjust exposure gradually to turn a rooted cutting into established young stock.',
    readTimeMinutes: 6,
    coverImageAltVi: 'Minh họa hom trầu bà có bầu rễ nhỏ, chậu lớn hơn vừa phải và giá thể chuẩn bị cho sang chậu.',
    coverImageAltEn: 'Illustration of a pothos cutting with a small root plug beside a modestly larger pot and potting medium.',
    tags: ['Chăm sóc cây giống', 'Seedling and young plant care', 'Sang chậu', 'Dưỡng cây', 'Thuần dưỡng'],
    directAnswerSnippetVi: 'Sang chậu khi hom có rễ thật và có thể chuyển với ít tổn thương, không chỉ vì đã bật chồi hoặc đủ ngày. Chuẩn bị chậu thoát nước vừa bộ rễ, giá thể ẩm phù hợp và chỗ dưỡng sáng gián tiếp. Sau chuyển, theo dõi ẩm và tăng tiếp xúc môi trường từ từ theo loài.',
    directAnswerSnippetEn: 'Pot a cutting when real roots are present and it can be moved with minimal damage, not merely when shoots appear or a date arrives. Prepare a draining pot suited to the roots, appropriate moist medium and indirect-light recovery space. Monitor moisture and adjust exposure gradually by species.',
    scientificData: { keyMetrics: metrics([
      ['Nhóm kiểm tra trước chuyển', 'Pre-potting checks', '3', 'Rễ thật, mô thân khỏe và chậu/chỗ dưỡng sẵn sàng.', 'Real roots, sound stem tissue and prepared pot/recovery space.'],
      ['Nhóm theo dõi sau chuyển', 'Post-potting checks', '3', 'Độ vững, độ ẩm quanh rễ và diễn biến lá/chồi.', 'Stability, root-zone moisture and leaf/shoot condition.'],
    ]) },
    ...workflow([
      ['Kiểm tra rễ và thân', 'Quan sát rễ đã hình thành, thân không mềm thối. Không suy từ mô sẹo hoặc chồi mới rằng cây đã có bộ rễ đủ để chuyển.', 'Inspect roots and stem', 'Confirm roots are present and the stem is sound. Callus or new shoots alone do not establish that a usable root system exists.'],
      ['Chuẩn bị chậu trước', 'Dùng chậu sạch có lỗ thoát, vừa phần rễ; làm ẩm giá thể phù hợp cây. Dành vị trí dưỡng không bị nắng gắt hoặc gió mạnh.', 'Prepare the pot first', 'Use a clean draining pot suited to the roots and pre-moisten appropriate medium. Reserve recovery space away from harsh sun and strong drafts.'],
      ['Chuyển nhẹ nhàng', 'Đỡ bầu hoặc thân, tránh kéo cây bằng lá. Đặt rễ nhẹ, giữ độ sâu trồng phù hợp và lấp quanh rễ để cây đứng mà không nén quá chặt.', 'Transfer gently', 'Support the plug or stem rather than pulling leaves. Position roots gently, retain an appropriate depth and fill around them without excessive compaction.'],
      ['Dưỡng và ghi nhận', 'Kiểm tra ẩm, thoát nước và mức héo khi chăm. Tăng ánh sáng hoặc giảm che ẩm từng bước theo phản ứng cây; hoãn giao nếu cây chưa ổn định.', 'Establish and record', 'Check moisture, drainage and wilting during care. Adjust light or humidity cover gradually according to plant response and delay handover if it remains unstable.'],
    ]),
    deepContentVi: `### 1. Có rễ khác có mô sẹo

Mô sẹo ở vết cắt không phải bộ rễ. Một chồi bật ra cũng có thể dùng nguồn dự trữ. Trước khi chuyển, nhìn rễ thực tế khi có thể và xem phần thân có khỏe hay đang thối. Không dùng thao tác kéo thử mạnh mỗi ngày vì rễ mới dễ bị tổn thương.

Không có một chiều dài rễ hoặc số ngày phù hợp mọi loài và mọi kiểu giâm. Cây trong nước cần được lấy ra trước khi bộ rễ quá rối để thao tác; cây trong khay giá thể cần được chuyển mà không làm vỡ, bóp nát bầu non. Tra thêm hướng dẫn riêng của cây bạn đang làm.

### 2. Chuẩn bị trước để giảm thời gian phơi rễ

Đặt sẵn chậu, giá thể, nhãn và nước tưới trước khi lấy cây khỏi môi trường cũ. Chọn chậu vừa bộ rễ thay vì nhảy ngay sang chậu rất lớn. Illinois Extension lưu ý lượng giá thể dư trong chậu lớn có thể giữ ẩm quá lâu.

Giá thể ươm và giá thể nuôi cây lâu dài không nhất thiết giống nhau, nhưng việc thay phải phù hợp loài. Không trộn thêm phân đậm để “bù sức” cho cây vừa bị xáo trộn rễ. Kiểm tra dinh dưỡng có sẵn trong vật liệu mua trước khi bổ sung.

### 3. Giữ ít thay đổi trong giai đoạn đầu

Sau khi vào chậu, tưới để ổn định giá thể theo nhu cầu cây và cho nước dư thoát. Đặt nơi sáng gián tiếp phù hợp; không cùng lúc đổi chậu, đưa ra nắng gắt và tăng phân. Cây từ nước sang chậu có thể biểu hiện stress dù chưa có bệnh.

Nếu dùng nắp che, điều chỉnh dần và kiểm tra nhiệt. Thuần dưỡng là làm quen với môi trường tiếp theo, không phải bỏ che theo một ngày cố định hoặc cố làm cây héo để “luyện”. NC State mô tả việc làm quen dần với điều kiện ngoài môi trường ươm; áp dụng theo loài và vi khí hậu tại nhà.

### 4. Tiêu chí bàn giao do vườn tự công bố

Ban biên tập đề xuất ghi: ngày vào chậu, môi trường dưỡng, phản ứng lá và những lần điều chỉnh chăm. Trước khi giao, kiểm tra cây đứng ổn định, giá thể thoát nước và không có dấu hiệu bệnh đang tiến triển.

Đây là checklist nội bộ, không phải tiêu chuẩn chứng nhận cây giống. Hãy nói rõ cây mới chuyển chậu hay đã dưỡng, đang quen bóng râm hay có thể đưa đến vị trí dự kiến của người nhận. Nếu điều kiện khách khác nhiều, kèm cách chuyển tiếp từ từ.`,
    deepContentEn: `### 1. Roots are different from callus

Callus at a cut surface is not a root system, and a new shoot may be using stored reserves. Where possible, inspect actual roots and sound stem tissue before potting. Repeated strong tugging can damage newly formed roots.

No root length or rooting date fits every species and method. Water-rooted plants should remain manageable rather than forming a tangled mass; plugs should be moved without crushing or breaking delicate root balls. Consult species guidance as well.

### 2. Prepare before exposing roots

Set out the pot, medium, label and water before removing the cutting. Match pot size to the roots instead of jumping into a very large container. Illinois Extension notes that excess medium in an oversized pot may remain wet too long.

Rooting and long-term growing mixes need not be identical, but the change must suit the species. Do not use concentrated fertilizer to compensate for root disturbance. Check nutrients already present in purchased medium first.

### 3. Limit simultaneous changes

After potting, water appropriately to settle the medium and allow drainage. Provide suitable indirect light. Do not repot, introduce strong sun and increase fertilizer together. A plant moved from water to medium can show stress without necessarily being diseased.

Adjust humidity covers gradually while checking heat. Acclimatization means preparing the plant for its next environment, not removing a cover on a fixed date or deliberately making it wilt. NC State describes gradual adaptation beyond propagation conditions; apply the principle to the species and local microclimate.

### 4. State your handover criteria

Our suggested record includes potting date, recovery environment, foliage response and care adjustments. Before handover, check stability, drainage and the absence of visibly progressing disease.

This is an internal checklist, not nursery certification. Tell the recipient whether the plant is newly potted or established, what light it is accustomed to and how to move it gradually toward the intended location.`,
    ...faq([
      ['Có cần đợi rễ kín cả chậu mới chuyển không?', 'Không phải lúc nào cũng cần. Cân nhắc loài, kiểu khay và khả năng giữ bầu; chờ quá lâu có thể làm rễ rối và khó chuyển.', 'Must roots fill the entire container first?', 'Not always. Consider the species, container and root-ball handling. Waiting too long can produce tangled roots that are difficult to move.'],
      ['Cây héo sau sang chậu có phải tưới thật nhiều không?', 'Không mặc định. Kiểm tra ẩm quanh rễ, thoát nước, tổn thương rễ và nắng nóng. Tưới thêm khi giá thể đã sũng có thể làm tình trạng xấu hơn.', 'Should a wilted repotted plant receive much more water?', 'Not automatically. Check root-zone moisture, drainage, root damage and heat. Adding water to already saturated medium can worsen the problem.'],
      ['Khi nào đưa cây ra nắng?', 'Theo yêu cầu của loài và phản ứng cây, tăng dần mức tiếp xúc. Cây nội thất ưa sáng gián tiếp không cần được ép sang nắng trực tiếp.', 'When should it move into sun?', 'Follow species requirements and increase exposure gradually. A houseplant suited to indirect light need not be forced into direct sun.'],
    ]),
    references: [refs.repotting, refs.propagation, refs.cuttings],
    relatedArticleSlugs: ['giam-canh-trong-nuoc-hay-gia-the', 'phong-benh-chet-rap-cay-con', 'ban-lo-cay-giong-dau-tien'],
  }),
  guide({
    slug: 'tinh-gia-thanh-cay-giong',
    subcategorySlug: 'kinh-doanh-cay-giong',
    titleVi: 'Tính giá thành một cây giống: đừng bỏ sót hao hụt và công chăm sóc',
    titleEn: 'Calculate the Cost of a Young Plant: Include Losses and Your Labor',
    subtitleVi: 'Một ví dụ giả định bằng VND cho một lô thử, không phải bảng giá thị trường',
    subtitleEn: 'A hypothetical VND batch budget, not a market price list',
    excerptVi: 'Tập hợp vật tư, công, chi phí dùng chung và chi phí bán; tính theo cây bán được và thử tình huống bán chậm trước khi mở rộng.',
    excerptEn: 'Account for materials, labor, shared resources and selling costs; use actual sales and test slower-selling scenarios before expanding.',
    readTimeMinutes: 8,
    coverImageAltVi: 'Minh họa bàn tính chi phí vườn ươm với cây giống, vật tư, máy tính và sổ không có số liệu thực tế.',
    coverImageAltEn: 'Illustration of nursery plants, supplies, a calculator and a blank notebook for batch costing, without actual business records.',
    tags: ['Kinh doanh cây giống', 'Nursery business', 'Giá thành', 'Hao hụt', 'Quản lý lô'],
    directAnswerSnippetVi: 'Trong dự toán một lô cây giống, cộng vật tư, phần phân bổ cây mẹ và dụng cụ, diện tích, công chăm, đóng gói, giao hàng và phí bán. Với mô hình đơn giản trong bài, toàn bộ chi phí lô chia cho số cây thực bán để kiểm tra khả năng thu hồi chi phí; cây chưa bán không được tính thành doanh thu.',
    directAnswerSnippetEn: 'Include materials, allocated mother-stock and equipment cost, space, labor, packing, delivery and selling fees. In this simplified batch model, divide all batch costs by plants actually sold to test cost recovery. Unsold plants are not sales revenue.',
    scientificData: { keyMetrics: metrics([
      ['Tổng chi phí giả định của lô', 'Hypothetical total batch cost', '510,000', 'VND cho một lô theo dõi trong 30 ngày; gồm công quy đổi, không phải báo giá.', 'VND for one batch tracked over 30 days; includes valued labor and is not a quotation.'],
      ['Số cây giả định thực bán', 'Hypothetical plants sold', '30', 'Bắt đầu 40 hom, 32 cây đạt, bán 30; không phải tỷ lệ thực nghiệm.', 'Start with 40 cuttings, 32 pass the checklist, sell 30; not experimental results.'],
    ]), comparisonTable: {
      headersVi: ['Khoản mục giả định / lô 30 ngày', 'VND', 'Cách ghi'], headersEn: ['Hypothetical item / 30-day batch', 'VND', 'Recording basis'],
      rowsVi: [['Hom và vật tư tiêu hao', '120.000', 'Cho toàn bộ 40 hom ban đầu'], ['Phân bổ chi phí cây mẹ', '40.000', 'Khoản phân bổ giả định, không đếm trùng chi phí hom'], ['Nước và điện', '20.000', 'Phần sử dụng của lô'], ['Phân bổ dụng cụ', '30.000', 'Không tính toàn bộ giá mua kệ vào một lô'], ['Sử dụng diện tích', '30.000', 'Chi phí cơ hội giả định'], ['Công chăm', '120.000', '4 giờ × 30.000 VND/giờ, gồm chăm, ghi chép và bán'], ['Đóng gói', '60.000', '30 cây bán × 2.000 VND'], ['Giao hàng do người bán chịu', '60.000', 'Tổng giả định, không thu lại từ khách'], ['Phí bán và dự phòng đổi cây', '30.000', 'Khoản dự toán gộp cho lô'], ['Tổng', '510.000', 'Chưa gồm thuế, lãi vay hoặc khoản ngoài giả định']],
      rowsEn: [['Cuttings and consumables', '120,000', 'For all 40 starting cuttings'], ['Allocated mother-stock cost', '40,000', 'Assumed allocation, without double-counting purchased cuttings'], ['Water and electricity', '20,000', 'Batch share'], ['Allocated equipment cost', '30,000', 'Do not charge the whole shelf purchase to one batch'], ['Space use', '30,000', 'Assumed opportunity cost'], ['Labor', '120,000', '4 hours × 30,000 VND/hour including care, records and selling'], ['Packing', '60,000', '30 plants sold × 2,000 VND'], ['Seller-paid delivery', '60,000', 'Assumed total, not recovered from customers'], ['Selling fees and replacement allowance', '30,000', 'Combined batch allowance'], ['Total', '510,000', 'Before tax, borrowing interest or costs beyond these assumptions']],
    } },
    ...workflow([
      ['Định nghĩa lô', 'Ghi thời gian theo dõi, số hom bắt đầu, số cây đạt yêu cầu và số cây đã bán. Tách cây còn trong kho khỏi số lượng bán.', 'Define the batch', 'Record the observation period, starting cuttings, acceptable plants and actual sales. Keep remaining inventory separate from sales.'],
      ['Ghi đủ khoản chi', 'Tập hợp hóa đơn và công chăm. Phân bổ dụng cụ, cây mẹ và diện tích bằng cách nhất quán; tránh cộng trùng khoản đã nằm trong giá mua hom.', 'Capture all costs', 'Record receipts and labor. Allocate equipment, mother stock and space consistently and avoid double-counting costs already included in purchased cuttings.'],
      ['Tính theo số thực bán', 'Với mô hình đơn giản này, lấy tổng chi phí lô chia số cây bán để kiểm tra thu hồi chi phí. Ghi rõ cách xử lý cây tồn và khoản chưa tính.', 'Use actual sales', 'In this simplified model, divide total batch cost by plants sold to assess cost recovery. State how inventory and omitted costs are treated.'],
      ['Thử kịch bản rồi điều chỉnh', 'Thay số cây bán và giá bán bằng dữ liệu thật; tính lại đóng gói, giao hàng và công nếu thay quy mô. Chỉ tăng lô khi cả chăm cây và đầu ra khả thi.', 'Test scenarios and revise', 'Replace sales volume and price with actual data and recalculate packing, delivery and labor when scale changes. Expand only when care and demand are manageable.'],
    ]),
    deepContentVi: `### 1. Đếm cây bán được, không chỉ cây đã giâm

University of Maryland lưu ý dự toán doanh thu cần dựa trên sản phẩm bán, có xét hao hụt và sản phẩm không bán được. Với cây giống, tách ít nhất ba số: hom bắt đầu, cây đạt yêu cầu bàn giao và cây thực bán. Cây còn trên kệ vẫn cần chỗ và công.

Ví dụ dưới đây do ban biên tập tự đặt để giải thích cách tính, không lấy từ khảo sát giá hoặc thí nghiệm. Giả định một lô được theo dõi trong 30 ngày: bắt đầu 40 hom, có 32 cây đạt checklist nội bộ, bán 30 và còn 2 cây. Các số này không hàm ý mọi loài hoàn thành chu kỳ trong 30 ngày.

### 2. Đọc đúng bảng chi phí

Bảng giả định tổng chi phí 510.000 VND. Công 4 giờ với đơn giá quy đổi 30.000 VND/giờ đã gồm chăm, ghi chép và thời gian bán của lô; nếu thực tế tốn hơn phải sửa. Nước, dụng cụ, cây mẹ và diện tích là phần phân bổ, không phải báo giá hoặc tỷ lệ cố định.

Khoản 120.000 VND cho hom và vật tư không chứa phần 40.000 VND phân bổ duy trì cây mẹ. Nếu mua hom mà giá đã bao gồm chi phí nguồn giống, điều chỉnh để không cộng hai lần. Khoản giao hàng giả định do người bán chịu và không thu lại; nếu có thu phí giao từ khách, ghi cả khoản thu và khoản chi tương ứng.

### 3. Một phép tính có giới hạn rõ

Để kiểm tra thu hồi chi phí của lô, mô hình đơn giản này phân bổ toàn bộ 510.000 VND vào 30 cây thực bán, không gán giá trị thu hồi cho 2 cây tồn. Chi phí cần thu hồi bình quân khoảng 17.000 VND/cây. Đây không phải hướng dẫn hạch toán hàng tồn kho hoặc nghĩa vụ thuế.

Giả định giá bán 25.000 VND/cây: doanh thu 30 × 25.000 = 750.000 VND; chênh lệch với các chi phí đã tính là 240.000 VND. Con số này chưa trừ thuế, lãi vay hoặc chi phí ngoài giả định và không dự báo thu nhập thực tế. Nó đã bao gồm công quy đổi và khoản dự phòng nêu trong bảng.

### 4. Kiểm tra tình huống bán chậm

Nếu chỉ bán 20 cây và tạm giữ nguyên toàn bộ mức chi 510.000 VND để thử sức chịu đựng, doanh thu ở giá giả định trên là 500.000 VND, thiếu 10.000 VND so với chi phí. Giữ nguyên chi là giả định kiểm tra, không phải dự báo: thực tế đóng gói có thể giảm, nhưng công chăm và chi phí giữ cây có thể tăng.

Đừng lấy 32 cây đạt chia cho 40 hom rồi quảng cáo tỷ lệ thành công cho khách. Nhật ký của một lô nhỏ giúp quyết định tại vườn mình. Thu thập dữ liệu thật qua nhiều lô, ghi khoản còn thiếu và kiểm tra đầu ra trước khi tăng sản lượng.`,
    deepContentEn: `### 1. Count sales, not only starting cuttings

University of Maryland recommends basing income estimates on products sold, accounting for losses and unsold production. Separate starting cuttings, plants passing a handover checklist and actual sales. Stock still on the bench continues to need space and care.

The following example is our own illustration, not a price survey or experiment. Assume one batch tracked over 30 days: 40 starting cuttings, 32 plants passing an internal checklist, 30 sold and 2 remaining. This does not imply that every species completes production within 30 days.

### 2. Read the cost assumptions

The table totals 510,000 VND. Four hours of labor valued at 30,000 VND/hour includes batch care, records and selling time; replace this if actual work takes longer. Utilities, equipment, mother stock and space are assumed allocations, not quotations or fixed percentages.

The 120,000 VND for cuttings and consumables excludes the 40,000 VND mother-stock allocation. If purchased cutting prices already cover source-stock costs, revise the allocation to avoid duplication. Delivery is seller-paid and not recovered; customer-paid delivery requires recording both the receipt and corresponding expense.

### 3. A calculation with explicit limits

For a simple cost-recovery check, charge all 510,000 VND against the 30 plants sold and assign no recovery value to the two unsold plants. The average recovery requirement is approximately 17,000 VND per sale. This is not inventory-accounting or tax guidance.

At an assumed selling price of 25,000 VND each, revenue is 30 × 25,000 = 750,000 VND. The difference after listed costs is 240,000 VND, before tax, borrowing interest and any unlisted costs. It includes the valued labor and allowance in the table and is not a forecast of actual income.

### 4. Test slower sales

If only 20 plants sell and the full 510,000 VND cost is temporarily held constant for a stress test, revenue at the same assumed price is 500,000 VND, leaving a 10,000 VND shortfall. Constant cost is a testing assumption, not a forecast: packing might fall while holding time and care costs rise.

Do not advertise 32 acceptable plants from 40 cuttings as a general success rate. Small-batch records inform decisions at your own nursery. Gather real data over multiple batches, identify omitted costs and test demand before expanding.`,
    ...faq([
      ['Tự chăm thì có thể tính công bằng không không?', 'Bạn có thể theo dõi riêng tiền mặt thực chi, nhưng để đánh giá công việc có đáng làm hay không nên ghi cả số giờ và giá trị công quy đổi.', 'Can unpaid personal labor be recorded as zero?', 'You may track cash spending separately, but record hours and a labor value to assess whether the work is worthwhile.'],
      ['17.000 VND có phải giá bán khuyến nghị không?', 'Không. Đó là kết quả của bộ giả định trong bài. Giá thật còn tùy chi phí của bạn, sản phẩm và khả năng khách chấp nhận.', 'Is 17,000 VND a recommended selling price?', 'No. It follows only from this example. Actual pricing depends on your costs, product and what customers will accept.'],
      ['Hai cây tồn có mất giá trị hoàn toàn không?', 'Không nhất thiết. Bài chỉ không tính giá trị thu hồi của chúng trong phép kiểm tra thu hồi chi phí. Muốn quản lý tồn kho cần theo dõi riêng giá trị, tình trạng và chi phí giữ tiếp.', 'Are the two unsold plants worthless?', 'Not necessarily. This cost-recovery check simply assigns them no recovery value. Track their value, condition and further holding costs separately for inventory management.'],
    ]),
    references: [refs.budget, refs.breakeven, refs.nursery],
    relatedArticleSlugs: ['ban-lo-cay-giong-dau-tien', 'bo-tri-goc-vuon-uom-tai-nha', 'sang-chau-duong-cay-sau-ra-re'],
  }),
  guide({
    slug: 'ban-lo-cay-giong-dau-tien',
    subcategorySlug: 'kinh-doanh-cay-giong',
    titleVi: 'Bán lô cây giống đầu tiên: thử nhu cầu, nhận đơn và giao cây tại địa phương',
    titleEn: 'Sell Your First Batch of Young Plants: Test Demand and Arrange Local Handover',
    subtitleVi: 'Từ mô tả đúng cây đến phản hồi sau giao, bắt đầu bằng lô nhỏ',
    subtitleEn: 'Start small, describe stock accurately and learn from handover feedback',
    excerptVi: 'Thử đầu ra trước khi nhân nhiều, phân biệt người quan tâm với đơn mua và chuẩn bị cây cùng thông tin chăm sóc cho người nhận.',
    excerptEn: 'Test demand before multiplying stock, distinguish interest from purchases and prepare plants with clear care information for recipients.',
    readTimeMinutes: 7,
    coverImageAltVi: 'Minh họa cây giống trong chậu đặt thẳng trong hộp chia ngăn, cạnh thẻ chăm sóc trống để chuẩn bị giao gần.',
    coverImageAltEn: 'Illustration of upright young potted plants in a divided carrier beside blank care cards for local handover.',
    tags: ['Kinh doanh cây giống', 'Nursery business', 'Đầu ra', 'Giao cây', 'Bán cây giống'],
    directAnswerSnippetVi: 'Bắt đầu bằng một nhóm khách có điều kiện trồng phù hợp, đăng mô tả cây thật và mức giá thử đã tính chi phí. Chỉ chốt lịch giao cho cây đạt yêu cầu; phân biệt hỏi mua với đơn đã xác nhận. Giao cây trong chậu được giữ vững, kèm tên cây, môi trường đã dưỡng và hướng dẫn chăm tiếp.',
    directAnswerSnippetEn: 'Start with customers whose growing conditions suit the plant, show actual stock and test a costed price. Confirm handover only for suitable plants and distinguish inquiries from orders. Secure pots during local delivery and include identity, previous growing conditions and aftercare instructions.',
    scientificData: { keyMetrics: metrics([
      ['Trạng thái đầu ra cần tách', 'Demand stages to separate', '3', 'Quan tâm, xác nhận mua và đã nhận cây.', 'Interest, confirmed purchase and completed handover.'],
      ['Thông tin trên thẻ chăm', 'Care-card fields', '4', 'Tên cây, điều kiện đã dưỡng, cách chăm chuyển tiếp và cách liên hệ.', 'Identity, previous conditions, transition care and contact route.'],
    ]) },
    ...workflow([
      ['Chọn một đề nghị bán rõ', 'Chọn một loại cây và hình thức giao cụ thể. Hỏi điều kiện ánh sáng, chỗ trồng và mục đích của người mua trước khi khẳng định cây phù hợp.', 'Define one clear offer', 'Choose one plant and a specific handover format. Ask about the buyer’s light, space and purpose before claiming suitability.'],
      ['Mô tả đúng lô', 'Dùng ảnh cây thật của lô đang bán; ghi tên, kích thước chậu và trạng thái ra rễ/sang chậu. Ảnh AI của bài hướng dẫn không dùng làm ảnh chứng minh hàng có sẵn.', 'Describe the actual batch', 'Use real photographs of the stock being sold and state identity, pot size and rooting/potting stage. An AI guide cover is not proof of stock availability.'],
      ['Xác nhận đơn và kiểm tra cây', 'Ghi số lượng, giá, phí giao, lịch và cách xử lý khi cây chưa đạt hoặc bị hư lúc nhận. Chỉ xác nhận ngày giao khi có cây phù hợp.', 'Confirm orders and inspect stock', 'Record quantity, price, delivery charges, timing and agreed handling of unavailable or damaged plants. Confirm dates only when suitable stock is available.'],
      ['Giao và ghi phản hồi', 'Giữ chậu đứng, cố định bầu và tránh ép lá. Gửi thẻ chăm và ghi phản hồi sau giao để điều chỉnh cây, đóng gói và quy mô lô sau.', 'Hand over and record feedback', 'Keep pots upright, secure root balls and avoid crushing foliage. Supply a care card and use feedback to improve stock, packing and future batch size.'],
    ]),
    deepContentVi: `### 1. Chọn người trồng phù hợp trước số lượng

Một cây khỏe tại vườn bạn vẫn có thể không phù hợp căn hộ quá tối hoặc ban công nắng gắt của khách. Trước khi tăng lô, thử một đề nghị cụ thể: loài cây nào, cây đang ở giai đoạn nào, người mua nhận tại đâu và cần chăm tiếp ra sao. Không gộp cây gia vị và cây cảnh vào một lời quảng cáo chung về lợi ích sức khỏe.

Tài liệu Purdue đặt việc xác định khách hàng và kênh tiêu thụ trong kế hoạch vườn ươm. Đây là nguồn cũ dùng cho nguyên tắc lập kế hoạch; bài không lấy giá, quy định hoặc dự báo thị trường Mỹ làm dữ liệu Việt Nam.

### 2. Lượt thích khác đơn mua

Ban biên tập đề xuất ghi ba trạng thái riêng: người quan tâm, đơn đã xác nhận và cây đã giao. Một bình luận hỏi giá chưa đủ để đưa vào doanh thu hoặc nhân thêm cả khay. Hỏi thêm lý do chưa mua giúp biết vấn đề nằm ở giá, khoảng cách, thời điểm hay độ phù hợp của cây.

Đặt giới hạn lô theo số cây có thể dưỡng và giao tốt. Nếu cây chưa ổn định, thông báo lại và điều chỉnh lịch đã thỏa thuận thay vì giao một hom yếu để giữ lời hứa về ngày. Không tự suy rằng khách sẽ chấp nhận loại cây thay thế.

### 3. Nội dung bán phải dựa trên cây thật

Ảnh AI trong chuyên mục là minh họa kiến thức, không phải ảnh hàng. Khi bán, chụp cây thật trong lô, thể hiện chậu, phần lá và tình trạng gốc phù hợp. Mô tả chính xác: hom chưa rễ, hom có rễ trong nước, cây mới sang chậu hay cây đã dưỡng là các sản phẩm khác nhau.

Ghi giá cây và phần phí giao riêng, nêu điều kiện đã thỏa thuận khi cây không đạt hoặc hư lúc nhận. Không dùng tên chuyên gia chưa xác minh, số liệu sống sót chưa có hồ sơ hoặc từ “sạch bệnh” như một chứng nhận tự cấp.

### 4. Giao gần để học quy trình trước

Với lô đầu, giao gần giúp quan sát vấn đề đóng gói và trao đổi cách chăm. Giữ chậu đứng, chèn khoảng trống để không đổ, tránh ép lá và không để trong xe nóng. Kiểm tra độ ẩm phù hợp loài trước giao; không tưới sũng chỉ để “đủ nước đi đường”. Bài này không đưa quy trình vận chuyển dài ngày hoặc qua biên giới.

Thẻ chăm do vườn tự soạn nên có bốn phần: tên cây, điều kiện đã dưỡng, cách chuyển tiếp và kênh liên hệ. Sau giao, ghi tình trạng phản hồi, khoản đổi cây thực tế và thời gian hỗ trợ. Ghép số liệu này với chi phí lô để quyết định làm tiếp, đổi sản phẩm hoặc giảm số lượng.`,
    deepContentEn: `### 1. Find suitable growers before increasing numbers

A healthy plant at your nursery may be unsuitable for a very dark apartment or intensely sunny balcony. Test a specific offer: species, growth stage, handover location and care still required. Do not combine culinary herbs and ornamentals into a generic health-benefit claim.

Purdue includes customer identification and marketing channels in nursery planning. It is an older source used here for planning principles, not as evidence of current Vietnamese prices, regulations or demand.

### 2. Interest is not an order

Our suggested record separates interested people, confirmed purchases and completed handovers. A price inquiry is not revenue or sufficient reason to start another tray. Ask why interested people do not buy: price, distance, timing or plant suitability may each require a different response.

Limit batches to what you can establish and deliver well. If plants are not ready, communicate and revise the agreed timing rather than handing over weak material to meet a date. Do not assume a substitute species is acceptable.

### 3. Sell using evidence of actual stock

The AI covers in this section illustrate guidance, not inventory. Photograph the actual batch, showing the pot, foliage and relevant stem condition. Unrooted cuttings, water-rooted cuttings, newly potted plants and established stock are different products and need different descriptions.

Separate plant price from delivery charges and state agreed handling of unsuitable or damaged stock. Avoid unverified expert endorsements, unsupported survival figures and self-issued disease-free claims.

### 4. Learn with local handover

Local handover makes it easier to learn about packing and explain care. Keep pots upright, fill gaps so they do not tip, avoid crushing foliage and keep stock out of hot vehicles. Check species-appropriate moisture rather than saturating pots for travel. This article does not cover long-distance or international shipping.

Our suggested care card has four fields: identity, previous growing conditions, transition care and contact route. Record aftercare feedback, actual replacement costs and support time. Combine these with batch costs before choosing to continue, change products or reduce numbers.`,
    ...faq([
      ['Có nên nhận đơn trước khi cây ra rễ không?', 'Có thể khảo sát quan tâm, nhưng không mô tả hom chưa rễ thành cây đã sẵn sàng. Lịch và điều kiện của đơn đặt trước phải được nói rõ và thống nhất.', 'Should I take orders before rooting?', 'You can test interest, but do not describe unrooted material as ready stock. Any pre-order timing and conditions need clear agreement.'],
      ['Có dùng ảnh bìa bài viết để đăng bán không?', 'Không dùng ảnh minh họa AI để chứng minh cây thật đang có. Hãy chụp đúng lô và nói rõ giai đoạn phát triển của hàng giao.', 'Can the article cover serve as a sales-stock photograph?', 'An AI illustration does not prove actual stock. Photograph the batch and state the development stage supplied.'],
      ['Bán hết lô đầu có nên tăng gấp nhiều lần không?', 'Chưa đủ cơ sở. Kiểm tra công chăm, phản hồi sau giao, chi phí thật và nguồn nhu cầu lặp lại trước khi quyết định tăng.', 'Should selling out the first batch lead to rapid expansion?', 'Not by itself. Review care time, post-handover feedback, real costs and repeat demand before increasing output.'],
    ]),
    references: [refs.nursery, refs.budget, refs.breakeven],
    relatedArticleSlugs: ['tinh-gia-thanh-cay-giong', 'sang-chau-duong-cay-sau-ra-re', 'bo-tri-goc-vuon-uom-tai-nha'],
  }),
];
