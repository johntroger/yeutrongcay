import React, { useState, useMemo } from 'react';
import { Scale, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { tx } from '../../utils/localeUtils.ts';

type PrimaryLandType = 'agri_perennial' | 'agri_forest' | 'residential' | 'water_surface';
type SecondaryPurpose = 'ecotourism' | 'herbal_retreat' | 'agrivoltaics' | 'workshop_fb';

interface LegalRuleResult {
  allowed: boolean;
  basisVi: string;
  basisEn: string;
  maxRatioVi: string;
  maxRatioEn: string;
  structureRuleVi: string;
  structureRuleEn: string;
  checklistVi: string[];
  checklistEn: string[];
}

const LEGAL_MATRIX: Record<PrimaryLandType, Record<SecondaryPurpose, LegalRuleResult>> = {
  agri_perennial: {
    ecotourism: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 & Điều 99 NĐ 102/2024/NĐ-CP',
      basisEn: 'Art. 218 Land Law 2024 & Art. 99 Decree 102/2024/ND-CP',
      maxRatioVi: '≤ 50% diện tích thửa đất (ưu tiên phần đất sản xuất nông nghiệp giữ làm lõi)',
      maxRatioEn: '≤ 50% of parcel area (primary agriculture must remain dominant)',
      structureRuleVi: 'Bắt buộc dùng nhà lắp ghép, móng vít xoắn hoặc vật liệu nhẹ dễ tháo dỡ, không đổ bê tông kiên cố.',
      structureRuleEn: 'Must use reversible modular cabins, helical piles, and lightweight materials (no permanent concrete slabs).',
      checklistVi: [
        'Kiểm tra quy hoạch cấp huyện (không vướng đất thu hồi / hành lang thoát lũ)',
        'Văn bản đề nghị theo Mẫu số 15 (Phụ lục NĐ 102/2024/NĐ-CP)',
        'Phương án sử dụng đất kết hợp đa mục đích & cam kết hoàn nguyên',
        'Bản sao Giấy chứng nhận quyền sử dụng đất (Sổ đỏ)',
      ],
      checklistEn: [
        'Verify district zoning map (no expropriation or floodway conflicts)',
        'Application Form No. 15 (Decree 102/2024/ND-CP)',
        'Multi-Use Land Plan with soil restoration commitment',
        'Certified copy of Land Use Rights Certificate',
      ],
    },
    herbal_retreat: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 (Nông nghiệp kết hợp dược liệu & dịch vụ)',
      basisEn: 'Art. 218 Land Law 2024 (Agriculture + medicinal herbs & wellness)',
      maxRatioVi: '≤ 50% cho khu dịch vụ; phần diện tích trồng dược liệu tính vào mục đích nông nghiệp',
      maxRatioEn: '≤ 50% for hospitality; medicinal herb beds count toward primary agriculture',
      structureRuleVi: 'Khu ngâm chân, pha trà, cabin nghỉ dưỡng dùng kết cấu gỗ/thép tiền chế tháo lắp, xử lý nước thải sinh học.',
      structureRuleEn: 'Tea pavilions and wellness cabins must be removable with closed-loop bio-wastewater treatment.',
      checklistVi: [
        'Bản vẽ phân vùng rõ tỷ lệ vườn dược liệu & khu dịch vụ',
        'Hồ sơ Mẫu số 15 + Phương án sử dụng đất kết hợp',
        'Giấy chứng nhận ATVSTP nếu chế biến trà/tinh dầu bán lẻ',
      ],
      checklistEn: [
        'Site plan clearly separating medicinal beds and service footprint',
        'Form 15 dossier + Multi-Use Land Plan',
        'Food safety permit if retailing processed herbal teas/oils',
      ],
    },
    agrivoltaics: {
      allowed: true,
      basisVi: 'Điều 218 Luật Đất đai 2024 (Đất nông nghiệp kết hợp hạ tầng năng lượng mặt trời)',
      basisEn: 'Art. 218 Land Law 2024 (Agriculture + Agrivoltaics solar)',
      maxRatioVi: 'Giàn pin nâng cao để đảm bảo canh tác cây ưa bóng phía dưới',
      maxRatioEn: 'Elevated solar racks preserving under-canopy cultivation',
      structureRuleVi: 'Khung giàn nâng cao ≥ 2,5m, không làm mất khả năng canh tác tầng đất bên dưới.',
      structureRuleEn: 'Elevated racking (≥ 2.5m) maintaining active cultivation beneath.',
      checklistVi: [
        'Phương án kết hợp sản xuất nông nghiệp dưới giàn pin',
        'Hồ sơ an toàn điện & PCCC theo quy định tự sản tự tiêu',
        'Mẫu số 15 trình cơ quan quản lý đất đai khi thuộc diện bắt buộc',
      ],
      checklistEn: [
        'Under-panel cultivation plan',
        'Electrical & fire safety compliance for self-consumption solar',
        'Form 15 submission where required by local authorities',
      ],
    },
    workshop_fb: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 (Nông nghiệp kết hợp thương mại, dịch vụ)',
      basisEn: 'Art. 218 Land Law 2024 (Agriculture + retail/F&B)',
      maxRatioVi: '≤ 50% diện tích thửa đất; quy mô phục vụ gắn với trải nghiệm nông sản tại vườn',
      maxRatioEn: '≤ 50% of area; F&B tied to on-site farm experience',
      structureRuleVi: 'Không gian mở, mái che vật liệu tự nhiên/lắp ghép, có hố ga tách mỡ & vườn lọc sinh học.',
      structureRuleEn: 'Open-air reversible pavilion with grease trap and bio-filtration.',
      checklistVi: [
        'Phương án sử dụng đất kết hợp (Mẫu số 15)',
        'Đăng ký Hộ kinh doanh / Doanh nghiệp ngành ăn uống & trải nghiệm',
        'Cam kết bảo vệ môi trường & không xả thải chưa xử lý',
      ],
      checklistEn: [
        'Multi-Use Land Plan (Form 15)',
        'Business registration for F&B & experiential workshops',
        'Environmental & wastewater treatment commitment',
      ],
    },
  },
  agri_forest: {
    ecotourism: {
      allowed: true,
      basisVi: 'Luật Lâm nghiệp & Điều 218 Luật Đất đai 2024 (Du lịch sinh thái dưới tán rừng sản xuất)',
      basisEn: 'Forestry Law & Art. 218 Land Law 2024 (Under-canopy eco-tourism)',
      maxRatioVi: 'Không làm giảm tỷ lệ che phủ rừng; chỉ dựng lều/nhà sàn nhẹ tại khoảng trống tự nhiên',
      maxRatioEn: 'Zero canopy loss; lightweight tents/stilts only in natural clearings',
      structureRuleVi: 'Tuyệt đối không chặt phá cây rừng tự nhiên, không san ủi mở đường bê tông.',
      structureRuleEn: 'Strict ban on clearing natural trees or paving concrete roads.',
      checklistVi: [
        'Kiểm tra phân loại rừng (chỉ áp dụng thuận lợi cho rừng sản xuất, tránh rừng phòng hộ/đặc dụng)',
        'Đề án du lịch sinh thái dưới tán rừng được cấp có thẩm quyền duyệt',
        'Phương án PCCC rừng mùa khô nghiêm ngặt',
      ],
      checklistEn: [
        'Confirm Production Forest status (avoid Protection/Special-Use forests)',
        'Approved Under-Canopy Eco-Tourism Scheme',
        'Strict dry-season forest fire prevention plan',
      ],
    },
    herbal_retreat: {
      allowed: true,
      basisVi: 'Luật Lâm nghiệp (Trồng dược liệu dưới tán rừng) & Điều 218 Luật Đất đai 2024',
      basisEn: 'Forestry Law (Under-canopy herbs) & Art. 218 Land Law 2024',
      maxRatioVi: 'Khuyến khích trồng dược liệu bản địa (sa nhân, đinh lăng, gừng, ba kích) dưới tán rừng',
      maxRatioEn: 'Encouraged for shade-loving native herbs under existing forest canopy',
      structureRuleVi: 'Chỉ dựng trạm sơ chế/lều trải nghiệm nhỏ gọn không xâm hại rễ cây rừng.',
      structureRuleEn: 'Only minimal, zero-excavation shelters protecting tree root zones.',
      checklistVi: [
        'Kế hoạch trồng xen lâm sản ngoài gỗ (LSNG)',
        'Phương án sử dụng đất kết hợp nếu có đón khách lưu trú',
        'Hồ sơ nguồn gốc giống dược liệu bản địa',
      ],
      checklistEn: [
        'Non-timber forest product (NTFP) interplanting plan',
        'Multi-use approval if hosting overnight guests',
        'Native herb seedling provenance records',
      ],
    },
    agrivoltaics: {
      allowed: false,
      basisVi: 'Hạn chế trên đất rừng sản xuất có tán cây che phủ',
      basisEn: 'Restricted on forested land with existing canopy',
      maxRatioVi: 'Không khuyến nghị vì làm giảm độ che phủ rừng & vướng quy định lâm nghiệp',
      maxRatioEn: 'Not recommended due to canopy clearing restrictions',
      structureRuleVi: 'Chỉ nên lắp đặt điện mặt trời áp mái trên công trình nhà điều hành hợp pháp ngoài tán rừng.',
      structureRuleEn: 'Limit solar panels to rooftops of permitted service buildings outside forest canopy.',
      checklistVi: [
        'Rà soát ranh giới đất trống ngoài diện tích có rừng',
        'Ưu tiên giải pháp điện mặt trời áp mái cục bộ',
      ],
      checklistEn: [
        'Audit non-forested clearings on the parcel',
        'Use localized rooftop solar instead of ground-mounted arrays',
      ],
    },
    workshop_fb: {
      allowed: true,
      basisVi: 'Điều 218 Luật Đất đai 2024 (Gắn với trải nghiệm giáo dục lâm nghiệp)',
      basisEn: 'Art. 218 Land Law 2024 (Forestry educational experiences)',
      maxRatioVi: 'Điểm dừng chân nhỏ gọn, không làm thay đổi hiện trạng đất rừng',
      maxRatioEn: 'Compact trailhead/pavilion preserving forest floor',
      structureRuleVi: 'Bàn ghế gỗ/tre, nhà chòi tháo lắp hoàn toàn, thu gom 100% rác thải mang ra khỏi rừng.',
      structureRuleEn: 'Removable bamboo/timber shelters with 100% pack-out waste policy.',
      checklistVi: [
        'Chấp thuận của cơ quan kiểm lâm / quản lý đất đai địa phương',
        'Quy trình PCCC và thu gom rác thải khép kín',
      ],
      checklistEn: [
        'Local forestry ranger & land authority clearance',
        'Fire safety and zero-litter operating SOP',
      ],
    },
  },
  residential: {
    ecotourism: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 (Đất ở kết hợp thương mại, dịch vụ, nông nghiệp)',
      basisEn: 'Art. 218 Land Law 2024 (Residential + commerce, services & urban farming)',
      maxRatioVi: 'Linh hoạt theo mật độ xây dựng & quy hoạch đô thị/nông thôn tại địa phương',
      maxRatioEn: 'Governed by local building density and zoning codes',
      structureRuleVi: 'Được phép xây dựng công trình kiên cố trong hạn mức mật độ cho phép trên đất ở.',
      structureRuleEn: 'Permanent structures permitted within legal residential building coverage.',
      checklistVi: [
        'Giấy phép xây dựng (nếu thuộc khu vực phải xin phép)',
        'Đăng ký kinh doanh lưu trú & giấy chứng nhận an ninh trật tự, PCCC',
      ],
      checklistEn: [
        'Building permit (where applicable)',
        'Hospitality registration, security & fire safety clearance',
      ],
    },
    herbal_retreat: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 (Đất ở kết hợp nông nghiệp & dịch vụ)',
      basisEn: 'Art. 218 Land Law 2024 (Residential + urban herb farming & wellness)',
      maxRatioVi: 'Rất thuận lợi cho mô hình Villa vườn dược liệu / Boutique Retreat ven đô',
      maxRatioEn: 'Ideal for peri-urban herbal villas and boutique wellness retreats',
      structureRuleVi: 'Kết hợp nhà ở kiên cố làm khối trung tâm, sân vườn trồng thảo mộc và chậu cây ăn trái.',
      structureRuleEn: 'Permanent main house paired with therapeutic herb gardens and container orchards.',
      checklistVi: [
        'Tuân thủ quy định tiếng ồn, vệ sinh môi trường khu dân cư',
        'Đăng ký ngành nghề dịch vụ chăm sóc sức khỏe / lưu trú',
      ],
      checklistEn: [
        'Comply with neighborhood noise and sanitation standards',
        'Register wellness and hospitality business lines',
      ],
    },
    agrivoltaics: {
      allowed: true,
      basisVi: 'Đất ở kết hợp điện mặt trời mái nhà & vườn sân thượng',
      basisEn: 'Residential rooftop solar + terrace urban farming',
      maxRatioVi: 'Áp mái công trình nhà ở kết hợp trồng rau/cây ưa bóng phía dưới sân thượng',
      maxRatioEn: 'Rooftop solar canopy shading terrace vegetable/herb beds',
      structureRuleVi: 'Đảm bảo kết cấu chịu lực mái, chống thấm và an toàn điện.',
      structureRuleEn: 'Ensure roof load capacity, waterproofing, and electrical safety.',
      checklistVi: [
        'Thông báo lắp đặt điện mặt trời mái nhà tự sản tự tiêu theo quy định',
        'Tính toán tải trọng kết cấu mái khi kết hợp chậu trồng cây',
      ],
      checklistEn: [
        'Notify local grid operator for self-consumption rooftop solar',
        'Verify structural roof load for planters + solar racks',
      ],
    },
    workshop_fb: {
      allowed: true,
      basisVi: 'Khoản 1 Điều 218 Luật Đất đai 2024 (Đất ở kết hợp thương mại, dịch vụ)',
      basisEn: 'Art. 218 Land Law 2024 (Residential + retail/cafe)',
      maxRatioVi: 'Phù hợp mô hình Cafe vườn thảo mộc, Workshop trồng cây & bán cây giống đô thị',
      maxRatioEn: 'Ideal for garden cafes, plant workshops & urban nurseries',
      structureRuleVi: 'Cải tạo sân vườn thấm nước tốt, đảm bảo chỗ để xe và không gây ùn tắc.',
      structureRuleEn: 'Maintain permeable garden paving, parking space, and neighborhood access.',
      checklistVi: [
        'Đăng ký Hộ kinh doanh dịch vụ ăn uống / bán lẻ',
        'Cam kết ATVSTP & PCCC cơ sở',
      ],
      checklistEn: [
        'F&B / retail business license',
        'Food safety and fire safety compliance',
      ],
    },
  },
  water_surface: {
    ecotourism: {
      allowed: true,
      basisVi: 'Điều 188, 189, 215 & 218 Luật Đất đai 2024 (Đất có mặt nước kết hợp đa mục đích)',
      basisEn: 'Articles 188, 189, 215 & 218 Land Law 2024 (Water-surface multi-use)',
      maxRatioVi: 'Không cản trở dòng chảy, giao thông thủy và khả năng tiêu thoát lũ',
      maxRatioEn: 'Must not obstruct waterways, navigation, or flood drainage',
      structureRuleVi: 'Ưu tiên sàn nổi, nhà chòi tre gỗ ven bờ, không san lấp trái phép mặt nước.',
      structureRuleEn: 'Use floating decks or shoreline bamboo/timber pavilions; no illegal landfilling.',
      checklistVi: [
        'Phương án sử dụng đất kết hợp mặt nước (Mẫu số 15)',
        'Cam kết không xả thải làm ô nhiễm nguồn nước mặt',
        'Trang bị áo phao & phương án cứu hộ thủy nội địa',
      ],
      checklistEn: [
        'Multi-use water-surface plan (Form 15)',
        'Zero-discharge water protection commitment',
        'Life vests & water safety rescue protocol',
      ],
    },
    herbal_retreat: {
      allowed: true,
      basisVi: 'Điều 218 Luật Đất đai 2024 (Mặt nước kết hợp thủy sản, cây thủy sinh & nghỉ dưỡng)',
      basisEn: 'Art. 218 Land Law 2024 (Aquaculture + aquatic herbs & retreat)',
      maxRatioVi: 'Kết hợp trồng sen, súng, rau thủy sinh & không gian thiền ven hồ',
      maxRatioEn: 'Combine lotus/water-lily farming with lakeside wellness decks',
      structureRuleVi: 'Dùng cầu gỗ nổi hoặc chòi nghỉ ven bờ không san lấp lòng hồ.',
      structureRuleEn: 'Floating timber walkways or bankside pavilions without lakebed filling.',
      checklistVi: [
        'Phương án nuôi trồng thủy sản/thực vật thủy sinh kết hợp dịch vụ',
        'Hệ thống thu gom rác & xử lý nước thải tách biệt hoàn toàn với mặt nước',
      ],
      checklistEn: [
        'Integrated aquaculture/aquatic-botanical service plan',
        'Isolated greywater treatment away from lake/pond water',
      ],
    },
    agrivoltaics: {
      allowed: true,
      basisVi: 'Điều 218 Luật Đất đai 2024 (Mặt nước kết hợp điện mặt trời nổi & thủy sản)',
      basisEn: 'Art. 218 Land Law 2024 (Floating solar + aquaculture)',
      maxRatioVi: 'Giới hạn diện tích phao nổi để đảm bảo trao đổi oxy cho thủy sản bên dưới',
      maxRatioEn: 'Cap floating array coverage to maintain dissolved oxygen for aquaculture',
      structureRuleVi: 'Hệ phao HDPE an toàn sinh học, neo giữ chắc chắn mùa mưa bão.',
      structureRuleEn: 'Food-grade HDPE pontoons with storm-rated anchoring.',
      checklistVi: [
        'Đánh giá tác động môi trường nước & an toàn điện trên mặt nước',
        'Phương án kết hợp được cơ quan chức năng chấp thuận',
      ],
      checklistEn: [
        'Aquatic environmental & electrical safety assessment',
        'Competent authority approval for dual water-energy use',
      ],
    },
    workshop_fb: {
      allowed: true,
      basisVi: 'Điều 218 Luật Đất đai 2024 (Đất mặt nước kết hợp dịch vụ ẩm thực sinh thái)',
      basisEn: 'Art. 218 Land Law 2024 (Water-surface eco-dining)',
      maxRatioVi: 'Nhà hàng thủy tạ nhẹ ven bờ gắn với trải nghiệm câu cá / thu hái sen',
      maxRatioEn: 'Lightweight lakeside dining tied to lotus harvesting or angling',
      structureRuleVi: 'Không xả dầu mỡ/nước rửa chén xuống ao hồ; dùng bể tách mỡ trên bờ.',
      structureRuleEn: 'Zero kitchen runoff into water; mandatory onshore grease traps.',
      checklistVi: [
        'Phương án sử dụng đất kết hợp & cam kết bảo vệ nguồn nước',
        'Giấy phép ATVSTP & trang bị an toàn sông nước',
      ],
      checklistEn: [
        'Multi-use plan & water protection pledge',
        'Food safety & water-edge safety compliance',
      ],
    },
  },
};

export const MultiUseLegalCheckerWidget: React.FC = () => {
  const { isEn } = useLanguage();
  const [landType, setLandType] = useState<PrimaryLandType>('agri_perennial');
  const [purpose, setPurpose] = useState<SecondaryPurpose>('herbal_retreat');

  const result = useMemo(() => LEGAL_MATRIX[landType][purpose], [landType, purpose]);

  const landOptions: { id: PrimaryLandType; labelVi: string; labelEn: string }[] = [
    { id: 'agri_perennial', labelVi: 'Đất nông nghiệp (Cây lâu năm / Vườn)', labelEn: 'Agricultural Land (Perennial / Orchard)' },
    { id: 'agri_forest', labelVi: 'Đất rừng sản xuất', labelEn: 'Production Forest Land' },
    { id: 'residential', labelVi: 'Đất ở (Nông thôn / Đô thị)', labelEn: 'Residential Land (Rural / Urban)' },
    { id: 'water_surface', labelVi: 'Đất có mặt nước (Ao / Hồ)', labelEn: 'Water-Surface Land (Pond / Lake)' },
  ];

  const purposeOptions: { id: SecondaryPurpose; labelVi: string; labelEn: string }[] = [
    { id: 'herbal_retreat', labelVi: 'Vườn dược liệu + Retreat / Lưu trú', labelEn: 'Medicinal Herbs + Wellness Retreat' },
    { id: 'ecotourism', labelVi: 'Farmstay / Du lịch sinh thái', labelEn: 'Farmstay / Eco-Tourism' },
    { id: 'workshop_fb', labelVi: 'Cafe vườn / Workshop & F&B', labelEn: 'Garden Cafe / Workshops & F&B' },
    { id: 'agrivoltaics', labelVi: 'Điện mặt trời kết hợp (Agrivoltaics)', labelEn: 'Agrivoltaics (Solar + Crops)' },
  ];

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-teal-200 dark:border-teal-800/70 shadow-lg p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-forest-100 dark:border-forest-800">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Tra Cứu Điều Kiện Đất Đa Mục Đích (Điều 218)", en: "Multi-Purpose Land Legal Checker (Art. 218)", zh: "多用途土地合规查询 (第 218 条)" })}
            </h3>
            <p className="text-xs text-forest-600 dark:text-forest-400">
              {tx({ vi: "Đối chiếu nhanh loại đất trên Sổ đỏ với Luật Đất đai 2024 & NĐ 102/2024/NĐ-CP", en: "Cross-check primary land classification against Decree 102/2024/ND-CP", zh: "对照土地证分类与相关土地法规条例" })}
            </p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
          {tx({ vi: "Công cụ tra cứu nhanh", en: "Legal Reference Tool", zh: "法律参考工具" })}
        </span>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-forest-800 dark:text-cream-200 mb-1.5">
            {tx({ vi: "1. Loại đất chính trên Sổ đỏ", en: "1. Primary Land Classification", zh: "1. 土地证主要分类" })}
          </label>
          <select
            value={landType}
            onChange={(e) => setLandType(e.target.value as PrimaryLandType)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {landOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {isEn ? opt.labelEn : opt.labelVi}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-forest-800 dark:text-cream-200 mb-1.5">
            {tx({ vi: "2. Mục đích kết hợp dự kiến", en: "2. Target Combined Function", zh: "2. 拟定复合功能" })}
          </label>
          <select
            value={purpose}
            onChange={(e) => setPurpose(e.target.value as SecondaryPurpose)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-cream-50 dark:bg-charcoal-800 border border-forest-200 dark:border-forest-700 text-sm text-forest-950 dark:text-cream-50 focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            {purposeOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {isEn ? opt.labelEn : opt.labelVi}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Result Card */}
      <div
        className={`rounded-2xl p-4 sm:p-5 border ${
          result.allowed
            ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/70'
            : 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/70'
        }`}
      >
        <div className="flex items-start gap-3">
          {result.allowed ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-2.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-forest-950 dark:text-cream-50">
                {result.allowed
                  ? tx({ vi: "Được phép kết hợp đa mục đích theo luật định", en: "Permitted under Multi-Purpose Mechanism", zh: "符合多用途机制许可" })
                  : tx({ vi: "Hạn chế — Cần điều chỉnh phương án", en: "Restricted — Requires Alternative Layout", zh: "受限 — 需调整方案" })}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/80 dark:bg-charcoal-800 text-forest-700 dark:text-emerald-300 border border-forest-200/70 dark:border-forest-700">
                {isEn ? result.basisEn : result.basisVi}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white/80 dark:bg-charcoal-900/70 border border-forest-100 dark:border-forest-800">
                <p className="font-bold text-forest-800 dark:text-emerald-300 mb-1">
                  {tx({ vi: "Giới hạn tỷ lệ & Phân khu", en: "Area & Zoning Threshold", zh: "面积与分区阈值" })}
                </p>
                <p className="text-forest-700 dark:text-cream-200 leading-relaxed">
                  {isEn ? result.maxRatioEn : result.maxRatioVi}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white/80 dark:bg-charcoal-900/70 border border-forest-100 dark:border-forest-800">
                <p className="font-bold text-forest-800 dark:text-emerald-300 mb-1">
                  {tx({ vi: "Quy chuẩn kết cấu & Môi trường", en: "Structural & Environmental Rule", zh: "结构与环保规则" })}
                </p>
                <p className="text-forest-700 dark:text-cream-200 leading-relaxed">
                  {isEn ? result.structureRuleEn : result.structureRuleVi}
                </p>
              </div>
            </div>

            <div className="pt-1">
              <p className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5 mb-1.5">
                <FileText className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span>{tx({ vi: "Checklist hồ sơ & kiểm tra bắt buộc:", en: "Required Action Checklist:", zh: "必选操作清单：" })}</span>
              </p>
              <ul className="space-y-1 text-xs text-forest-800 dark:text-cream-200">
                {(isEn ? result.checklistEn : result.checklistVi).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-teal-600 dark:text-teal-400 font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
