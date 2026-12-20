import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ChevronRight,
  Sprout,
  Stethoscope,
  MapPin,
  ShieldCheck,
  Calendar,
  Coins,
  Leaf,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  WifiOff,
  Mic,
  Lock,
  ChevronDown,
  Mail,
  Facebook,
  Youtube,
  HeartHandshake,
  Layers,
  Compass,
  Scale,
  GraduationCap,
  ShoppingBag,
  FlaskConical,
  Languages,
  BookMarked,
  Network
} from 'lucide-react';
import { PlantCategory } from '../types/index.ts';
import {
  ECOSYSTEM_CATEGORIES,
  NFT_ASSET_CLASSES_LIST,
  getNftClassConfig,
  getPlantDetailPath
} from '../config/ecosystemRegistry.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSEO } from '../utils/useSEO.ts';
import { tx } from '../utils/localeUtils.ts';

type SpecimenLens = 'monograph' | 'urban_ai' | 'passport';

interface CategoryShowcaseMeta {
  id: PlantCategory;
  fallbackCount: number;
  highlightsVi: [string, string, string];
  highlightsEn: [string, string, string];
  samples: { slug: string; nameVi: string; nameEn: string }[];
}

const CATEGORY_SHOWCASE: CategoryShowcaseMeta[] = [
  {
    id: 'herb',
    fallbackCount: 92,
    highlightsVi: [
      'Đối chiếu tên khoa học, họ thực vật và hoạt chất hóa sinh chủ đạo',
      'Hướng dẫn sơ chế bài thuốc dân gian an toàn kèm liều lượng tham khảo',
      'Cảnh báo rõ đối tượng kiêng kỵ, tương tác thuốc và cây hoang dễ nhầm lẫn'
    ],
    highlightsEn: [
      'Cross-referenced binomial taxonomy, botanical families, and active compounds',
      'Safe household preparation steps for time-tested Vietnamese folk remedies',
      'Explicit contraindications, drug-interaction notes, and look-alike warnings'
    ],
    samples: [
      { slug: 'hung-chanh', nameVi: 'Húng Chanh', nameEn: 'Indian Borage' },
      { slug: 'tia-to', nameVi: 'Tía Tô Nếp', nameEn: 'Perilla' },
      { slug: 'diep-ca', nameVi: 'Diếp Cá', nameEn: 'Fish Mint' }
    ]
  },
  {
    id: 'fruit',
    fallbackCount: 70,
    highlightsVi: [
      'Tuyển chọn giống lùn ghép cành nhanh cho trái trên diện tích 2–4m²',
      'Công thức phối trộn giá thể thoát nước, kích thích ra hoa đậu quả trong chậu',
      'Lịch tỉa cành, bọc trái hữu cơ không tồn dư thuốc bảo vệ thực vật'
    ],
    highlightsEn: [
      'Dwarf grafted cultivars selected for 2–4m² balconies and sunlit terraces',
      'Container-specific substrate mixes and organic bloom-induction schedules',
      'Pruning calendars and chemical-free fruit bagging techniques'
    ],
    samples: [
      { slug: 'oi-le-dai-loan', nameVi: 'Ổi Lê Đài Loan', nameEn: 'Taiwanese Pear Guava' },
      { slug: 'coc-thai-lun', nameVi: 'Cóc Thái Lùn', nameEn: 'Dwarf Ambarella' },
      { slug: 'chanh-tu-quy', nameVi: 'Chanh Tứ Quý', nameEn: 'Four-Season Lime' }
    ]
  },
  {
    id: 'ornamental',
    fallbackCount: 60,
    highlightsVi: [
      'Danh mục cây lọc bụi mịn, hấp thụ khí độc nội thất và xua muỗi tự nhiên',
      'Kỹ thuật uốn tỉa bonsai, dưỡng rễ và chăm sóc cây thiếu sáng văn phòng',
      'Gợi ý bố trí thẩm mỹ Á Đông hài hòa ánh sáng, thông gió và sinh khí'
    ],
    highlightsEn: [
      'Indoor air-purifying foliage and natural mosquito-repelling aromatics',
      'Bonsai wiring, root care, and low-light apartment adaptation guides',
      'Spatial placement balancing airflow, natural daylight, and living calm'
    ],
    samples: [
      { slug: 'mai-chieu-thuy', nameVi: 'Mai Chiếu Thủy Bonsai', nameEn: 'Water Jasmine Bonsai' },
      { slug: 'hoa-hong-co-sapa', nameVi: 'Hoa Hồng Cổ Sapa', nameEn: 'Ancient Sapa Rose' },
      { slug: 'ngu-gia-bi', nameVi: 'Ngũ Gia Bì', nameEn: 'Schefflera' }
    ]
  },
  {
    id: 'space',
    fallbackCount: 23,
    highlightsVi: [
      'Bản vẽ giải nhiệt ban công hướng Tây nắng gắt bằng hệ cây đa tầng',
      'Giải pháp logia chung cư khuất nắng, giếng trời và module tường đứng',
      'Tính toán tải trọng sàn sân thượng, khung giàn chịu gió bão an toàn'
    ],
    highlightsEn: [
      'Multi-canopy thermal shield layouts for scorching west-facing balconies',
      'Low-light apartment loggia blueprints and modular vertical felt walls',
      'Structural load limits and storm-resistant lightweight rooftop trellises'
    ],
    samples: [
      {
        slug: 'ban-ve-vuon-ban-cong-huong-tay-giam-nhiet',
        nameVi: 'Ban Công Hướng Tây Chống Nóng',
        nameEn: 'West-Balcony Heat Shield'
      },
      {
        slug: 'ban-ve-gian-leo-san-thuong-sieu-nhe-chong-bao',
        nameVi: 'Giàn Leo Sân Thượng Chịu Bão',
        nameEn: 'Storm-Safe Rooftop Trellis'
      },
      {
        slug: 'ban-ve-vuon-tuong-dung-module-thoat-nuoc-trong-nha',
        nameVi: 'Vườn Tường Đứng Giếng Trời',
        nameEn: 'Skylight Vertical Module'
      }
    ]
  },
  {
    id: 'recycle',
    fallbackCount: 22,
    highlightsVi: [
      'Chế tạo chậu tự tưới mao dẫn từ can nhựa HDPE an toàn thực phẩm',
      'Quy trình ủ rác bếp Bokashi và nuôi trùn quế khép kín không mùi hôi',
      'Chế phẩm sinh học tỏi – ớt – gừng – rượu phòng trừ rệp sáp tại gia'
    ],
    highlightsEn: [
      'Capillary self-watering planters upcycled from food-safe HDPE jugs',
      'Odorless apartment Bokashi fermentation and closed-loop vermicomposting',
      'Homemade garlic-chili-ginger botanical sprays for safe pest control'
    ],
    samples: [
      {
        slug: 'chau-tu-tuoi-bac-ngam-can-nhua-hdpe',
        nameVi: 'Chậu Tự Tưới Bấc Ngấm HDPE',
        nameEn: 'HDPE Wicking Planter'
      },
      {
        slug: 'thung-u-rac-huu-co-bokashi-khong-mui-tu-thung-son-cu',
        nameVi: 'Thùng Ủ Bokashi Không Mùi',
        nameEn: 'Zero-Odor Bokashi Bin'
      },
      {
        slug: 'he-thong-tuoi-nho-giot-trong-luc-chai-nhua-pet',
        nameVi: 'Tưới Nhỏ Giọt Trọng Lực',
        nameEn: 'Gravity Drip Irrigator'
      }
    ]
  },
  {
    id: 'culinary',
    fallbackCount: 21,
    highlightsVi: [
      'Công thức chưng cách thủy siro thảo mộc giữ trọn tinh dầu tự nhiên',
      'Trà hoa dưỡng nhan, nước sâm thanh nhiệt theo mùa nắng nóng Nam – Bắc',
      'Món ăn bài thuốc kết hợp rau gia vị tươi hái trực tiếp từ vườn nhà'
    ],
    highlightsEn: [
      'Gentle double-boiled herbal syrups preserving volatile essential oils',
      'Antioxidant floral infusions and cooling seasonal herbal tonics',
      'Medicinal home cooking pairing fresh balcony herbs with everyday meals'
    ],
    samples: [
      {
        slug: 'siro-hung-chanh-quat-mat-ong-tri-ho',
        nameVi: 'Siro Húng Chanh Quất Mật Ong',
        nameEn: 'Steamed Borage Kumquat Syrup'
      },
      {
        slug: 'tra-dau-biec-chanh-mat-ong-doi-mau',
        nameVi: 'Trà Đậu Biếc Chanh Mật Ong',
        nameEn: 'Butterfly Pea Citrus Tea'
      },
      {
        slug: 'nuoc-sam-mat-gan-mia-lau-la-dua-re-tranh',
        nameVi: 'Nước Sâm Mía Lau Rễ Tranh',
        nameEn: 'Cooling Sugarcane Herbal Tonic'
      }
    ]
  },
  {
    id: 'forest',
    fallbackCount: 22,
    highlightsVi: [
      'Hồ sơ sinh thái các Vườn Quốc Gia và Khu Dự Trữ Sinh Quyển UNESCO Việt Nam',
      'Định vị thực địa Haversine GPS cấp chứng chỉ giám hộ lô rừng 10.000m² (dMRV)',
      'Lưu vé check-in ngoại tuyến 24 giờ phục vụ du khảo rừng sâu mất sóng 4G'
    ],
    highlightsEn: [
      'Ecological dossiers of Vietnam’s National Parks and UNESCO Biospheres',
      'On-site Haversine GPS verification for 10,000m² forest stewardship (dMRV)',
      '24-hour offline GPS check-in pass engineered for zero-signal deep forests'
    ],
    samples: [
      { slug: 'vuon-quoc-gia-cuc-phuong', nameVi: 'Vườn Quốc Gia Cúc Phương', nameEn: 'Cuc Phuong National Park' },
      { slug: 'vuon-quoc-gia-cat-tien', nameVi: 'Vườn Quốc Gia Cát Tiên', nameEn: 'Cat Tien Biosphere' },
      { slug: 'vuon-quoc-gia-phong-nha-ke-bang', nameVi: 'Phong Nha – Kẻ Bàng', nameEn: 'Phong Nha - Ke Bang' }
    ]
  }
];

interface FaqItem {
  qVi: string;
  qEn: string;
  aVi: string;
  aEn: string;
}

const ABOUT_FAQS: FaqItem[] = [
  {
    qVi: 'Nền tảng Yêu Trồng Cây có thu phí tra cứu hay yêu cầu đăng ký tài khoản mới xem được bài viết không?',
    qEn: 'Is Yeu Trong Cay free to browse, or do I need an account to read botanical guides?',
    aVi: 'Toàn bộ 310+ hồ sơ thực vật, 24 cẩm nang kinh tế vườn, lịch nông vụ 3 miền và bộ máy tính kỹ thuật nông sinh thái đều mở miễn phí 100% không rào cản đăng nhập. Bạn chỉ cần đăng nhập khi muốn lưu danh sách chậu cây riêng trong Vườn Của Tôi hoặc đồng bộ hồ sơ bộ sưu tập cá nhân.',
    aEn: 'All 310+ botanical profiles, 24 urban agro-economy guides, the 3-region seasonal calendar, and interactive calculators are 100% free with no login wall. Signing in is optional and only used to sync your personal My Garden journal and public passport showcase.'
  },
  {
    qVi: 'Thông tin dược tính và bài thuốc dân gian trên website được biên soạn theo tiêu chuẩn nào?',
    qEn: 'How are medicinal herb profiles and traditional folk remedies curated for safety?',
    aVi: 'Mỗi hồ sơ thảo dược đều được đối chiếu tên khoa học hai phần (Binomial nomenclature), họ thực vật, hoạt chất hóa sinh, cảnh báo cây hoang dễ nhầm lẫn, đối tượng kiêng kỵ (phụ nữ mang thai, trẻ sơ sinh, bệnh nền) và tương tác thuốc. Mọi bài viết đều kèm Tuyên bố miễn trừ trách nhiệm y tế rõ ràng: thông tin chỉ phục vụ tham khảo văn hóa – nông nghiệp gia đình, không thay thế chẩn đoán bác sĩ.',
    aEn: 'Every medicinal profile cross-references scientific binomial names, plant families, active compounds, look-alike species warnings, contraindications, and potential drug interactions. All herbal entries carry an explicit Medical Disclaimer clarifying they are educational references, never a substitute for licensed medical care.'
  },
  {
    qVi: 'Tính năng Bác Sĩ Cây Trồng AI 3s bảo mật khóa API và hình ảnh vườn nhà của tôi như thế nào?',
    qEn: 'How does the 3-second AI Plant Clinic protect my API keys and garden photos?',
    aVi: 'Hệ thống hỗ trợ mô hình BYOK (Bring Your Own Key) với Gemini, OpenAI và Claude: khóa API cá nhân của bạn chỉ lưu cục bộ trên trình duyệt thiết bị của chính bạn, tuyệt đối không lưu về máy chủ trung gian. Phác đồ xử lý ưu tiên tuyệt đối các giải pháp sinh học hữu cơ an toàn cho trẻ nhỏ và thú cưng trên ban công.',
    aEn: 'Our clinic supports a privacy-first Bring Your Own Key (BYOK) architecture with Gemini, OpenAI, and Claude: your key stays in your local browser storage rather than a central database. Treatment plans strictly prioritize organic, pet-safe, and child-safe balcony remedies.'
  },
  {
    qVi: 'Hộ Chiếu Cây Số (Web3 Sandbox) có dùng tiền thật hay tiềm ẩn rủi ro tài chính không?',
    qEn: 'Does minting a Digital Plant Passport (Web3 Sandbox) require real money or carry financial risk?',
    aVi: 'Hoàn toàn không tốn tiền thật. Toàn bộ hợp đồng thông minh Hộ Chiếu Thực Vật và AgriDeFi vận hành 100% trên 5 mạng thử nghiệm giáo dục (Base Sepolia, Ethereum Sepolia, Polygon Amoy, BNB Testnet, Arbitrum Sepolia). Hệ thống còn tích hợp bộ phận tự động phát hiện và chặn ký giao dịch nếu ví người dùng đang để nhầm mạng Mainnet.',
    aEn: 'Zero real money is involved. All Dynamic Plant Passports and AgriDeFi contracts run exclusively on 5 educational Testnets (Base Sepolia, Ethereum Sepolia, Polygon Amoy, BNB Testnet, Arbitrum Sepolia), complete with automatic Mainnet-danger detection that blocks accidental real-fund transactions.'
  },
  {
    qVi: 'Làm thế nào để tôi đóng góp giống cây bản địa, bài thuốc gia truyền hoặc hợp tác nhà vườn?',
    qEn: 'How can I contribute native plant knowledge, folk remedies, or partner as a local nursery?',
    aVi: 'Bạn có thể gửi đóng góp trực tiếp qua trang Liên Hệ (/lien-he) hoặc thư điện tử yeutrongcay@gmail.com. Ban biên tập cùng cộng đồng luôn trân trọng từng kinh nghiệm trồng trọt vùng miền, đồng thời thẩm định kỹ để đảm bảo không vi phạm danh mục thực vật rừng nguy cấp Sách Đỏ / CITES.',
    aEn: 'Submit your notes via our Contact Hub (/lien-he) or email yeutrongcay@gmail.com. Our editorial team reviews community submissions for botanical accuracy and strict compliance with Vietnam Red Data Book and CITES conservation laws.'
  }
];

interface EcosystemSiteItem {
  id: string;
  name: string;
  domain: string;
  url: string;
  roleVi: string;
  roleEn: string;
  descVi: string;
  descEn: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBgClass: string;
}

const VNECONOMICS_ECOSYSTEM_SITES: EcosystemSiteItem[] = [
  {
    id: 'vneconomics',
    name: 'VNEconomics',
    domain: 'vneconomics.com',
    url: 'https://vneconomics.com/',
    roleVi: 'Cổng Tri Thức Trung Tâm',
    roleEn: 'Core Research Hub',
    descVi:
      'Chuyên trang nghiên cứu kinh tế số, chuyển đổi số, tài sản số, trí tuệ nhân tạo (AI), Digital Marketing và nghiên cứu khoa học tại Việt Nam.',
    descEn:
      'Central hub for digital economy research, digital transformation, Web3/digital assets, AI, Digital Marketing, and economic science in Vietnam.',
    icon: Network,
    iconBgClass: 'bg-forest-50 dark:bg-emerald-950/60 text-forest-800 dark:text-emerald-300 border-forest-200/70 dark:border-emerald-800/60'
  },
  {
    id: 'marketing2student',
    name: 'Marketing2Student',
    domain: 'marketing2student.com',
    url: 'https://marketing2student.com/',
    roleVi: 'Thư Viện & Thực Chiến Marketing',
    roleEn: 'Marketing Lab for Students',
    descVi:
      'Thư viện tri thức Digital Marketing, AI Marketing và phòng thí nghiệm dự án thực tế giúp sinh viên rèn luyện tư duy đo lường dữ liệu.',
    descEn:
      'Digital & AI Marketing knowledge library and practical project lab helping university students master data-driven campaign measurement.',
    icon: GraduationCap,
    iconBgClass: 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200/70 dark:border-sky-800/60'
  },
  {
    id: 'vneconomics-store',
    name: 'VNEconomics Store',
    domain: 'store.vneconomics.com',
    url: 'https://store.vneconomics.com/',
    roleVi: 'Cửa Hàng Số Chính Thức',
    roleEn: 'Official Digital Store',
    descVi:
      'Nền tảng phân phối tài liệu chuyên ngành, khóa học trực tuyến, ấn phẩm nghiên cứu và bộ công cụ thực hành thuộc hệ sinh thái VNEconomics.',
    descEn:
      'Official storefront offering specialized academic materials, online courses, research publications, and practical toolkits across VNEconomics.',
    icon: ShoppingBag,
    iconBgClass: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/70 dark:border-amber-800/60'
  },
  {
    id: 'vneconomics-staging-store',
    name: 'VNEconomics Staging Store',
    domain: 'staging-store.vneconomics.com',
    url: 'https://staging-store.vneconomics.com/',
    roleVi: 'Môi Trường Thử Nghiệm',
    roleEn: 'Staging & Sandbox Store',
    descVi:
      'Không gian thử nghiệm giao diện, luồng thanh toán và tính năng thương mại điện tử mới trước khi phát hành chính thức lên hệ thống.',
    descEn:
      'Pre-production staging environment for testing new e-commerce workflows, storefront UX, and digital delivery features.',
    icon: FlaskConical,
    iconBgClass: 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200/70 dark:border-purple-800/60'
  },
  {
    id: 'ielts-practice',
    name: 'IELTS Practice Vietnamese',
    domain: 'ielts-practice-vietnamese.vercel.app',
    url: 'https://ielts-practice-vietnamese.vercel.app/',
    roleVi: 'Luyện Thi IELTS Tích Hợp AI',
    roleEn: 'AI-Assisted IELTS Practice',
    descVi:
      'Ứng dụng luyện thi IELTS và đánh giá kỹ năng tiếng Anh có trợ lý AI phản hồi chi tiết, tối ưu cho lộ trình tự học của người Việt.',
    descEn:
      'Interactive IELTS practice and AI-assisted skill evaluation web app tailored for Vietnamese learners.',
    icon: Languages,
    iconBgClass: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200/70 dark:border-rose-800/60'
  },
  {
    id: 'vnresearch-dictionary',
    name: 'VNResearch Dictionary',
    domain: 'vnresearch-dictionary.vercel.app',
    url: 'https://vnresearch-dictionary.vercel.app/',
    roleVi: 'Từ Điển Nghiên Cứu Học Thuật',
    roleEn: 'Academic Research Dictionary',
    descVi:
      'Công cụ tra cứu nhanh thuật ngữ nghiên cứu khoa học, từ loại, định nghĩa và từ đồng nghĩa hỗ trợ đọc viết tài liệu học thuật.',
    descEn:
      'Fast online dictionary for looking up academic terminology, parts of speech, definitions, and synonyms for research writing.',
    icon: BookMarked,
    iconBgClass: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200/70 dark:border-teal-800/60'
  }
];

export const AboutPage: React.FC = () => {
  const { t, isEn } = useLanguage();
  const [activeLens, setActiveLens] = useState<SpecimenLens>('monograph');
  const [selectedCat, setSelectedCat] = useState<PlantCategory>('herb');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const item of CATEGORY_SHOWCASE) {
      initial[item.id] = item.fallbackCount;
    }
    return initial;
  });

  // Đồng bộ số lượng thực tế từ kho dữ liệu SEED_PLANTS theo cơ chế tải lười (không làm nặng bundle đầu)
  useEffect(() => {
    let mounted = true;
    import('../data/plants.ts')
      .then((mod) => {
        if (!mounted || !Array.isArray(mod.SEED_PLANTS)) return;
        const counts: Record<string, number> = {};
        for (const p of mod.SEED_PLANTS) {
          counts[p.category] = (counts[p.category] || 0) + 1;
        }
        setCategoryCounts((prev) => ({ ...prev, ...counts }));
      })
      .catch(() => {
        // Giữ số liệu fallback đã kiểm chứng nếu offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  const totalKnowledgeItems = useMemo(() => {
    return Object.values(categoryCounts).reduce((sum, val) => sum + val, 0);
  }, [categoryCounts]);

  const activeCategoryConfig = ECOSYSTEM_CATEGORIES[selectedCat];
  const activeCategoryMeta =
    CATEGORY_SHOWCASE.find((c) => c.id === selectedCat) || CATEGORY_SHOWCASE[0];
  const activeNftConfig = getNftClassConfig(activeCategoryConfig.defaultNftClass);

  const seoTitle = tx({ vi: "Giới Thiệu Yêu Trồng Cây | Kho Tri Thức Cây Bản Địa, Bác Sĩ Cây 3s & Nông Nghiệp Số", en: "About Yeu Trong Cay | Native Botanical Archive, AI Plant Clinic & Digital Ecology", zh: "关于 YeuTrongCay | 本土植物档案、植物医生 AI 与数字生态" });

  const seoDesc = tx({ vi: "Khám phá sứ mệnh, kiến trúc 7 chuyên mục sinh thái, bộ công cụ Bác Sĩ Cây AI 3s, Lịch Nông Vụ 3 Miền, Kinh Tế Vườn và Hộ Chiếu Cây Số minh bạch của Yêu Trồng Cây (yeutrongcay.com).", en: "Learn about Yeu Trong Cay (yeutrongcay.com): Vietnam’s open botanical platform uniting 310+ native plant & ecological dossiers, 3-second AI leaf diagnostics, 3-region farming calendars, neighborhood seed swaps, and zero-risk Web3 plant passports.", zh: "了解 YeuTrongCay (yeutrongcay.com)：越南开放式植物平台，整合了 310+ 种本土植物与生态档案、3 秒 AI 叶片诊断、三区域农事历、社区种子交换以及零风险的 Web3 植物护照。" });

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: tx({ vi: "Trang chủ", en: "Home", zh: "首页" }),
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: tx({ vi: "Giới thiệu Yêu Trồng Cây", en: "About Yeu Trong Cay", zh: "关于 YeuTrongCay" }),
            item: 'https://yeutrongcay.com/about'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: seoTitle,
        description: seoDesc,
        url: 'https://yeutrongcay.com/about',
        inLanguage: tx({ vi: "vi-VN", en: "en", zh: "zh-CN" }),
        mainEntity: {
          '@type': 'Organization',
          name: 'Yêu Trồng Cây',
          alternateName: 'Yeu Trong Cay - Design your life',
          url: 'https://yeutrongcay.com/',
          logo: 'https://yeutrongcay.com/logo.jpg',
          email: 'yeutrongcay@gmail.com',
          areaServed: 'VN',
          sameAs: [
            'https://www.facebook.com/yeutrongcay',
            'https://www.youtube.com/@yeutrongcay',
            'https://www.tiktok.com/@yeutrongcay_com',
            'https://vneconomics.com/'
          ]
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: ABOUT_FAQS.map((item) => ({
          '@type': 'Question',
          name: isEn ? item.qEn : item.qVi,
          acceptedAnswer: {
            '@type': 'Answer',
            text: isEn ? item.aEn : item.aVi
          }
        }))
      }
    ],
    [isEn, seoTitle, seoDesc]
  );

  useSEO({
    title: seoTitle,
    description: seoDesc,
    keywords: [
      'giới thiệu yêu trồng cây',
      'about yeutrongcay',
      'nền tảng nông nghiệp đô thị việt nam',
      'thảo dược bản địa',
      'bác sĩ cây trồng ai',
      'hộ chiếu cây số',
      'trạm đổi cây'
    ],
    canonicalUrl: 'https://yeutrongcay.com/about',
    ogImage: 'https://yeutrongcay.com/yeutrongcay-nong-nghiep-so.jpg',
    ogType: 'website',
    jsonLdSchemas
  });

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-charcoal-950 text-charcoal-900 dark:text-cream-100 transition-colors duration-200">
      {/* 1. Breadcrumb & Editorial Monograph Hero */}
      <section className="relative overflow-hidden border-b border-forest-100 dark:border-forest-900/80 bg-gradient-to-b from-white via-cream-100 to-cream-200/60 dark:from-charcoal-900 dark:via-charcoal-950 dark:to-forest-950/40">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pb-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-forest-700 dark:text-forest-300 mb-8"
          >
            <Link
              to="/"
              className="hover:text-forest-950 dark:hover:text-white flex items-center gap-1 transition"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t('plantDetail.breadcrumbHome')}</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-forest-400 shrink-0" />
            <span className="font-semibold text-forest-950 dark:text-emerald-300">
              {tx({ vi: "Giới thiệu Yêu Trồng Cây", en: "About Yeu Trong Cay", zh: "关于 YeuTrongCay" })}
            </span>
          </nav>

          {/* Split Monograph Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Narrative Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 dark:bg-forest-900/70 border border-forest-200/80 dark:border-forest-700 text-forest-800 dark:text-emerald-300 text-xs font-semibold">
                <Sprout className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                <span>
                  {tx({ vi: "yeutrongcay.com · Hệ Sinh Thái Thực Vật Bản Địa & Nông Nghiệp Số", en: "yeutrongcay.com · Open Botanical & Urban Agro-Ecology Platform", zh: "yeutrongcay.com · 开放式植物与都市农业生态平台" })}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-serif font-bold text-forest-950 dark:text-cream-50 leading-[1.16] tracking-tight max-w-3xl">
                {tx({ vi: "Nơi tri thức cây thuốc Việt gặp gỡ ban công phố thị và sổ cái số minh bạch.", en: "Where Vietnamese herbal heritage meets urban balconies and transparent computation.", zh: "在这里，越南草本传统与城市阳台及透明计算相遇。" })}
              </h1>

              <p className="text-base sm:text-lg text-forest-800 dark:text-forest-200/90 leading-relaxed max-w-2xl">
                {tx({ vi: "Yêu Trồng Cây ra đời để bất kỳ gia đình nào giữa phố thị bê tông cũng có thể tra cứu đúng một nhành thuốc nam, tự tay hái trái sạch trong chậu nhỏ, bắt bệnh lá sau 3 giây, đổi hạt giống cùng láng giềng và góp phần gìn giữ nguồn gen bản địa Việt Nam.", en: "Yeu Trong Cay was built so anyone living in a concrete city apartment can identify native medicinal herbs safely, grow clean fruit in pots, diagnose leaf diseases in seconds, share cuttings with neighbors, and preserve Vietnam’s living genetic heritage.", zh: "YeuTrongCay 的诞生是为了让生活在钢筋水泥城市公寓中的任何人，都能安全地识别本土药用草药、在花盆中种植干净的水果、在几秒钟内诊断叶片病害、与邻居分享枝条，并保护越南活态的基因遗产。" })}
              </p>

              {/* Primary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/"
                  className="px-5 py-3 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-bold shadow-sm transition inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-herbal-300 dark:text-white" />
                  <span>
                    {tx({ vi: "Khám phá kho tri thức cây trồng", en: "Explore Botanical Archive", zh: "探索植物档案" })}
                  </span>
                </Link>

                <Link
                  to="/bac-si-cay-trong"
                  className="px-5 py-3 rounded-2xl bg-white hover:bg-forest-50 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 border border-forest-200 dark:border-forest-700 text-sm font-semibold transition inline-flex items-center gap-2"
                >
                  <Stethoscope className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>
                    {tx({ vi: "Thử Bác Sĩ Cây AI 3 giây", en: "Try 3s AI Plant Doctor", zh: "体验 3 秒植物医生 AI" })}
                  </span>
                </Link>
              </div>

              {/* Section Anchor Jump Pills */}
              <div className="pt-3 flex flex-wrap items-center gap-2 text-xs text-forest-700 dark:text-forest-300">
                <span className="font-semibold text-forest-500 dark:text-forest-400 mr-1">
                  {tx({ vi: "Mục lục nhanh:", en: "On this page:", zh: "本页目录：" })}
                </span>
                {[
                  { href: '#origin-story', labelVi: 'Câu chuyện khởi nguồn', labelEn: 'Origin Story' },
                  { href: '#seven-domains', labelVi: '7 chuyên mục sinh thái', labelEn: '7 Domains' },
                  { href: '#living-toolkit', labelVi: '6 trạm công cụ', labelEn: '6 Live Tools' },
                  { href: '#digital-architecture', labelVi: '5 lớp NFT & Kỹ thuật', labelEn: 'Architecture & NFT' },
                  { href: '#ethical-charter', labelVi: 'Hiến chương bảo tồn', labelEn: 'Ethics Charter' },
                  { href: '#vneconomics-ecosystem', labelVi: 'Hệ sinh thái VNEconomics', labelEn: 'VNEconomics Ecosystem' },
                  { href: '#about-faq', labelVi: 'Giải đáp thắc mắc', labelEn: 'FAQ' }
                ].map((anchor) => (
                  <a
                    key={anchor.href}
                    href={anchor.href}
                    className="px-2.5 py-1 rounded-full bg-cream-200/80 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-forest-900/80 border border-forest-200/60 dark:border-forest-800 transition"
                  >
                    {isEn ? anchor.labelEn : anchor.labelVi}
                  </a>
                ))}
              </div>
            </div>

            {/* Right Centerpiece: Interactive 3-Lens Botanical Specimen Card (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-200/90 dark:border-forest-800 shadow-xl overflow-hidden">
                {/* Specimen Top Header */}
                <div className="px-5 py-4 bg-forest-950 text-white flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-emerald-300 font-medium">
                      {tx({ vi: "Mô phỏng trực quan · Cách 1 loài cây hiển thị qua 3 tầng giá trị", en: "Interactive Demo · How 1 Plant Lives Across 3 Layers", zh: "互动演示 · 1 种植物如何跨越 3 个层级生存" })}
                    </p>
                    <h2 className="text-base sm:text-lg font-serif font-bold truncate mt-0.5">
                      {tx({ vi: "Húng Chanh · Tần Dày Lá", en: "Indian Borage (Cuban Oregano)", zh: "印度琉璃繁缕（过路黄/兜唇）" })}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-forest-900 text-emerald-200 border border-forest-700 shrink-0 italic">
                    Plectranthus amboinicus
                  </span>
                </div>

                {/* Lens Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label={tx({ vi: "Ba lớp dữ liệu thực vật", en: "Botanical layers", zh: "植物学层级" })}
                  className="grid grid-cols-3 gap-1 p-1.5 bg-cream-200/80 dark:bg-charcoal-950 border-b border-forest-100 dark:border-forest-800 text-xs"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeLens === 'monograph'}
                    onClick={() => setActiveLens('monograph')}
                    className={`py-2 px-2 rounded-xl font-semibold transition text-center ${
                      activeLens === 'monograph'
                        ? 'bg-white dark:bg-forest-900 text-forest-950 dark:text-white shadow-xs border border-forest-200/70 dark:border-forest-700'
                        : 'text-forest-700 dark:text-forest-400 hover:text-forest-950 dark:hover:text-cream-100'
                    }`}
                  >
                    {tx({ vi: "1. Dược tính", en: "1. Folk Wisdom", zh: "1. 民间智慧" })}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeLens === 'urban_ai'}
                    onClick={() => setActiveLens('urban_ai')}
                    className={`py-2 px-2 rounded-xl font-semibold transition text-center ${
                      activeLens === 'urban_ai'
                        ? 'bg-white dark:bg-forest-900 text-forest-950 dark:text-white shadow-xs border border-forest-200/70 dark:border-forest-700'
                        : 'text-forest-700 dark:text-forest-400 hover:text-forest-950 dark:hover:text-cream-100'
                    }`}
                  >
                    {tx({ vi: "2. Trồng phố & AI", en: "2. Balcony & AI", zh: "2. 阳台与 AI" })}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeLens === 'passport'}
                    onClick={() => setActiveLens('passport')}
                    className={`py-2 px-2 rounded-xl font-semibold transition text-center ${
                      activeLens === 'passport'
                        ? 'bg-white dark:bg-forest-900 text-forest-950 dark:text-white shadow-xs border border-forest-200/70 dark:border-forest-700'
                        : 'text-forest-700 dark:text-forest-400 hover:text-forest-950 dark:hover:text-cream-100'
                    }`}
                  >
                    {tx({ vi: "3. Hộ chiếu số", en: "3. NFT Passport", zh: "3. NFT 护照" })}
                  </button>
                </div>

                {/* Dynamic Lens Body */}
                <div className="p-5 sm:p-6 space-y-4 min-h-[268px] flex flex-col justify-between">
                  {activeLens === 'monograph' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-herbal-700 dark:text-emerald-400">
                          {tx({ vi: "Họ thực vật: Lamiaceae (Hoa môi)", en: "Family: Lamiaceae (Mint)", zh: "科：唇形科 (Lamiaceae)" })}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-emerald-300 border border-herbal-200/60 dark:border-emerald-800/60 font-medium">
                          {tx({ vi: "Hồ sơ Nam dược chuẩn hóa", en: "Safe Folk Monograph", zh: "安全民间草药专论" })}
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-800 text-xs space-y-2">
                        <p className="font-bold text-forest-950 dark:text-cream-50">
                          {tx({ vi: "Hoạt chất chủ đạo: Tinh dầu Carvacrol & Thymol", en: "Active Essential Oils: Carvacrol & Thymol", zh: "活性精油：香车前草酚与百里香酚" })}
                        </p>
                        <p className="text-forest-800 dark:text-forest-200 leading-relaxed">
                          {tx({ vi: "Bài thuốc dân gian: 5 lá tươi + 2 quả quất xanh + 20g đường phèn chưng cách thủy 20 phút giúp dịu họng, tiêu đờm.", en: "Steamed double-boiler recipe: 5 fresh leaves + 2 green kumquats + 20g rock sugar for soothing seasonal throat irritation.", zh: "双层隔水蒸食配方：5 片鲜叶 + 2 个青金桔 + 20 克冰糖，用于缓解季节性咽喉不适。" })}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200">
                        <span className="font-bold">
                          {tx({ vi: "Cảnh báo an toàn & nhầm lẫn: ", en: "Safety & Look-alike Check: ", zh: "安全与相似外观检查：" })}
                        </span>
                        {tx({ vi: "Lá dày mọng nước phủ lông nhung thơm mùi chanh sả; trẻ dưới 6 tháng dùng đường phèn tự nhiên, không dùng mật ong.", en: "Velvety thick succulent leaves with lemon-oregano aroma; infants under 6 months use rock sugar instead of honey.", zh: "叶片肥厚多汁，带有柠檬与牛至的香气；6个月以下的婴儿请用冰糖代替蜂蜜。" })}
                      </div>
                    </div>
                  )}

                  {activeLens === 'urban_ai' && (
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {tx({ vi: "Ánh sáng", en: "Sunlight", zh: "光照" })}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50">4–6h / ngày</strong>
                        </div>
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {tx({ vi: "Độ pH đất", en: "Soil pH", zh: "土壤 pH" })}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50 font-mono">6.0 – 7.0</strong>
                        </div>
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {tx({ vi: "Thu tỉa lá", en: "First Harvest", zh: "首次采收" })}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50">20–25 ngày</strong>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/50 text-xs space-y-1.5">
                        <p className="font-bold text-rose-950 dark:text-rose-200 flex items-center gap-1.5">
                          <Stethoscope className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                          <span>
                            {tx({ vi: "Bác Sĩ Cây AI cảnh báo bệnh thường gặp: Thối nhũn gốc", en: "AI Clinic Common Balcony Alert: Root Rot", zh: "植物医生 AI 常见阳台警报：根腐病" })}
                          </span>
                        </p>
                        <p className="text-rose-900/90 dark:text-rose-200/80 leading-relaxed">
                          {tx({ vi: "Thân mọng nước dễ úng khi mưa dầm. Phác đồ hữu cơ: trộn 30% trấu hun/đá perlite thoát nước và kê cao đáy chậu.", en: "Succulent stems rot quickly if overwatered in rainy months. Mix 30% perlite/rice husk ash and elevate pots for rapid drainage.", zh: "雨季浇水过多时，多肉茎部会迅速腐烂。混合 30% 珍珠岩或稻壳灰，并抬高花盆以利于快速排水。" })}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeLens === 'passport' && (
                    <div className="space-y-3.5">
                      <div className="p-3.5 rounded-2xl bg-forest-950 text-cream-100 border border-forest-800 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-emerald-300 font-semibold">
                            {tx({ vi: "Hộ Chiếu Thực Vật Độc Bản (1-of-1)", en: "Botanical Dynamic NFT (1-of-1)", zh: "植物动态 NFT (独一无二)" })}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
                            Base / Polygon Testnet
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-forest-200 bg-black/30 p-2 rounded-lg break-all border border-forest-800/80">
                          SHA-256: 9f8a3c21a4e5b6c7d8e9f0a1...e7f8a9b0c1
                        </div>
                        <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px] text-center">
                          <span className="py-1 px-1.5 rounded bg-forest-900 text-forest-300">
                            {tx({ vi: "1. Mầm non", en: "1. Seedling", zh: "1. 幼苗" })}
                          </span>
                          <span className="py-1 px-1.5 rounded bg-forest-900 text-forest-300">
                            {tx({ vi: "2. Thân lá", en: "2. Vegetative", zh: "2. 生长期" })}
                          </span>
                          <span className="py-1 px-1.5 rounded bg-emerald-600 text-white font-bold">
                            {tx({ vi: "3. Thu hoạch", en: "3. Mature", zh: "3. 成熟期" })}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                        {tx({ vi: "Lưu dấu vân tay mật mã nguồn gốc giống cây và nhật ký canh tác hữu cơ trên sổ cái Testnet — 100% miễn phí học tập.", en: "Cryptographically anchors native cultivar origin and organic care milestones on public Testnets with zero real-money fees.", zh: "在公开的 Testnet 上以零真实货币费用，加密锚定本土栽培品种起源和有机护理里程碑。" })}
                      </p>
                    </div>
                  )}

                  {/* Footer link to actual Húng Chanh specimen */}
                  <div className="pt-3 border-t border-forest-100 dark:border-forest-800 flex items-center justify-between text-xs">
                    <span className="text-forest-600 dark:text-forest-400">
                      {tx({ vi: "Mã hồ sơ thực tế: herb-01", en: "Real profile ID: herb-01", zh: "真实档案 ID：herb-01" })}
                    </span>
                    <Link
                      to="/thao-duoc/hung-chanh"
                      className="font-bold text-herbal-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{tx({ vi: "Mở hồ sơ Húng Chanh thật", en: "Open live Indian Borage profile", zh: "打开真实的隆头草档案" })}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Ecosystem Metrics Ledger Strip */}
          <div className="mt-12 pt-8 border-t border-forest-200/70 dark:border-forest-800/80 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                {totalKnowledgeItems}+
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {tx({ vi: "Hồ sơ cây trồng, bản vẽ & bí phương bản địa", en: "Curated plant, recipe & blueprint dossiers", zh: "精选植物、食谱与蓝图档案" })}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                7
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {tx({ vi: "Chuyên ngành sinh thái & nông nghiệp phố", en: "Dedicated ecological & urban farming domains", zh: "专属生态与都市农业领域" })}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                24 · 6
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {tx({ vi: "Cẩm nang kinh tế vườn & 6 máy tính kỹ thuật", en: "Masterclass SOP guides & 6 live calculators", zh: "大师级 SOP 指南与 6 个实时计算器" })}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                5
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {tx({ vi: "Lớp tài sản số Dynamic NFT trên 5 mạng Testnet", en: "Dynamic NFT asset classes on 5 free Testnets", zh: "5 个免费 Testnet 上的动态 NFT 资产类别" })}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                3 {tx({ vi: "Miền", en: "Regions", zh: "地区" })}
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {tx({ vi: "Phân hóa lịch gieo trồng Bắc · Trung · Nam", en: "North · Central · South climate adaptation", zh: "越南北部 · 中部 · 南部气候适应" })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Origin Story & "Verdant Clarity" Design Philosophy */}
      <section id="origin-story" className="py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-32">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual Sculpture Plate (5 cols) */}
            <figure className="lg:col-span-5 bg-white dark:bg-charcoal-900 p-3 sm:p-4 rounded-3xl border border-forest-100 dark:border-forest-800 shadow-sm">
              <div className="overflow-hidden rounded-2xl bg-cream-200 dark:bg-charcoal-800 aspect-[16/10]">
                <img
                  src="/digital_agriculture_sprout_hero.jpg"
                  alt={
                    tx({ vi: "Triết lý Ánh Sáng Sinh Thái — Mầm sống thực vật giao thoa lăng kính số minh bạch", en: "Verdant Clarity — Luminous living sprout in crystalline geometry", zh: "苍翠明净 — 晶体几何学中的发光活体幼苗" })
                  }
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-start justify-between gap-4 text-xs text-forest-700 dark:text-forest-300">
                <div>
                  <strong className="text-forest-950 dark:text-cream-100 block">
                    {tx({ vi: "Triết lý thiết kế: Ánh Sáng Sinh Thái (Verdant Clarity)", en: "Design Ethos: Verdant Clarity", zh: "设计理念：苍翠明净 (Verdant Clarity)" })}
                  </strong>
                  <span>
                    {tx({ vi: "Đặt mầm sống diệp lục và thuật toán minh bạch dưới ánh sáng ban mai thoáng đạt, dễ tiếp cận cho mọi thế hệ.", en: "Chlorophyll vitality bathed in open morning light and verifiable digital trust.", zh: "沐浴在清晨开放光线和可验证数字信任中的叶绿素活力。" })}
                  </span>
                </div>
              </figcaption>
            </figure>

            {/* Editorial Story & 3 Real Problems Solved (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50 leading-tight">
                {tx({ vi: "Hàn gắn ba khoảng trống thầm lặng của đời sống đô thị Việt Nam", en: "Bridging three quiet gaps in modern Vietnamese city life", zh: "弥合现代越南城市生活中的三个寂静鸿沟" })}
              </h2>

              <p className="text-sm sm:text-base text-forest-800 dark:text-forest-200 leading-relaxed max-w-3xl">
                {tx({ vi: "Từ Hà Nội, Đà Nẵng đến TP. Hồ Chí Minh và Cần Thơ, hàng triệu gia đình chuyển lên những căn hộ chung cư cao tầng nhưng vẫn giữ trọn niềm thương với khóm tía tô, chậu ổi sân thượng hay bát nước sâm mát gan. Thế nhưng người trồng phố thường vấp phải ba rào cản lớn mà Yêu Trồng Cây quyết tâm tháo gỡ:", en: "Across Hanoi, Da Nang, Ho Chi Minh City, and Can Tho, millions of families live on high-rise balconies yet carry deep affection for native herbs and homegrown fruit. However, urban growers repeatedly encounter three barriers that Yeu Trong Cay was purpose-built to solve:", zh: "在河内、岘港、胡志明市和芹苴，数百万家庭住在高层公寓阳台上，但对本土草药和自种水果怀有深深的情感。然而，城市种植者屡次遇到 YeuTrongCay 专为解决的三个障碍：" })}
              </p>

              <div className="space-y-4 pt-1">
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-herbal-50 dark:bg-emerald-950/70 text-herbal-700 dark:text-emerald-300 font-serif font-bold flex items-center justify-center shrink-0 border border-herbal-200/70 dark:border-emerald-800">
                    I
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {tx({ vi: "Tri thức cây thuốc truyền miệng thiếu đối chiếu an toàn khoa học", en: "Fragmented folk herbal knowledge vs. scientific safety", zh: "零散的民间草药知识与科学安全性" })}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {tx({ vi: "Nhiều mẹo dân gian trên mạng thiếu tên khoa học, dễ gây nhầm lẫn cây hoang có độc hoặc bỏ sót cảnh báo cho trẻ nhỏ, phụ nữ mang thai. Chúng tôi chuẩn hóa từng hồ sơ với định danh thực vật học và ranh giới an toàn minh bạch.", en: "Social media remedies often omit botanical Latin names, toxic look-alikes, or pregnancy contraindications. We standardize every profile with clear taxonomy, active biochemistry, and explicit safety boundaries.", zh: "社交媒体上的偏方往往省略了植物拉丁名、有毒的相似植物或孕妇禁忌症。我们通过清晰的分类学、活性生物化学和明确的安全界限来标准化每个档案。" })}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-serif font-bold flex items-center justify-center shrink-0 border border-amber-200/70 dark:border-amber-800">
                    II
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {tx({ vi: "Khắc nghiệt vi khí hậu ban công & khác biệt thời tiết 3 miền", en: "Harsh balcony microclimates and regional weather shifts", zh: "严苛的阳台微气候与区域天气变化" })}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {tx({ vi: "Kỹ thuật trồng đất vườn rộng không thể áp nguyên xi lên ban công hướng Tây 38°C hay mùa nồm ẩm miền Bắc. Toàn bộ lịch nông vụ, bản vẽ không gian và máy tính giá thể tại đây đều thiết kế riêng cho trồng chậu đô thị 3 miền.", en: "Advice written for rural soil fails on a 38°C west-facing concrete balcony or during Northern drizzle (humid drizzle). Our guides, calculators, and 12-month calendar adapt specifically to container depth, sun hours, and North–Central–South seasons.", zh: "为农村土壤编写的建议不适用于 38°C 朝西的混凝土阳台或北方的回南天。我们的指南、计算器和 12 个月日历专门适应容器深度、日照时间以及北部、中部和南部季节。" })}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-serif font-bold flex items-center justify-center shrink-0 border border-teal-200/70 dark:border-teal-800">
                    III
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {tx({ vi: "Ứng dụng AI và Blockchain thực chất, không đầu cơ tài chính", en: "Human-centered AI & Blockchain without financial speculation", zh: "以人为本的 AI 与区块链，无金融投机" })}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {tx({ vi: "Công nghệ phải phục vụ sự sống: AI giúp bắt bệnh lá tức thì để cứu cây bằng thảo mộc hữu cơ; Blockchain hoạt động trên Testnet 0 đồng để định danh nguồn gen, ghi nhận tác quyền sáng chế tái chế và giám hộ rừng tự nhiên.", en: "Technology should serve living ecosystems: 3-second leaf vision diagnostics for timely organic care, and zero-cost Testnet cryptographic passports to honor cultivar provenance, eco-inventions, and 10,000m² forest conservation.", zh: "科技应服务于生活生态：3 秒叶片视觉诊断以实现及时的有机护理，以及零成本的 Testnet 加密护照，以纪念品种来源、生态发明和 10,000 平方米森林保护。" })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Atlas of the 7 Ecological Domains */}
      <section
        id="seven-domains"
        className="py-16 lg:py-24 bg-white dark:bg-charcoal-900 border-y border-forest-100 dark:border-forest-800/80 scroll-mt-20 lg:scroll-mt-32"
      >
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Một hệ sinh thái, bảy chuyên mục tri thức gắn kết tuần hoàn", en: "One ecosystem, seven interconnected botanical & living domains", zh: "一个生态系统，七个互联的植物与生活领域" })}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {tx({ vi: "Chọn từng chuyên mục bên dưới để xem phạm vi biên soạn, các hồ sơ tiêu biểu đang có trên hệ thống và lớp chứng nhận số tương ứng.", en: "Select any domain below to inspect what it covers, sample dossiers in the archive, and how its knowledge is certified on-chain.", zh: "选择以下任何领域以检查其涵盖的内容、档案中的示例档案以及其知识如何在链上得到认证。" })}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Selector Column (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {CATEGORY_SHOWCASE.map((item) => {
                const cfg = ECOSYSTEM_CATEGORIES[item.id];
                const isSelected = selectedCat === item.id;
                const count = categoryCounts[item.id] ?? item.fallbackCount;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedCat(item.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-forest-900 dark:bg-emerald-950/90 text-white border-forest-950 dark:border-emerald-500 shadow-md'
                        : 'bg-cream-100/80 hover:bg-forest-50 dark:bg-charcoal-800/70 dark:hover:bg-charcoal-800 text-forest-950 dark:text-cream-100 border-forest-100 dark:border-forest-800'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xl shrink-0" aria-hidden="true">
                        {cfg.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-sm truncate">
                          {isEn ? cfg.labelEn : cfg.labelVi}
                        </p>
                        <p
                          className={`text-xs truncate ${
                            isSelected
                              ? 'text-emerald-200/90'
                              : 'text-forest-600 dark:text-forest-400'
                          }`}
                        >
                          {isEn ? cfg.summaryEn : cfg.summaryVi}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs px-2.5 py-1 rounded-full shrink-0 ${
                        isSelected
                          ? 'bg-white/15 text-white font-bold'
                          : 'bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border border-forest-200/70 dark:border-forest-700'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Domain Detail Panel (7 cols) */}
            <div className="lg:col-span-7 bg-cream-100 dark:bg-charcoal-950 rounded-3xl p-6 sm:p-8 border border-forest-200/80 dark:border-forest-800 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-forest-200/60 dark:border-forest-800 pb-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-herbal-700 dark:text-emerald-400">
                    <span>{activeCategoryConfig.icon}</span>
                    <span>
                      {categoryCounts[selectedCat] ?? activeCategoryMeta.fallbackCount}{' '}
                      {isEn ? activeCategoryConfig.unitEn : activeCategoryConfig.unitVi}
                    </span>
                    <span>·</span>
                    <span className="font-mono">{activeCategoryConfig.dedicatedPath}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950 dark:text-cream-50">
                    {isEn ? activeCategoryConfig.headingEn : activeCategoryConfig.headingVi}
                  </h3>
                </div>

                <Link
                  to={activeCategoryConfig.dedicatedPath}
                  className="px-4 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition shrink-0"
                >
                  <span>
                    {tx({ vi: "Vào chuyên mục", en: "Open Category", zh: "打开分类" })}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-sm sm:text-base text-forest-800 dark:text-forest-200 leading-relaxed">
                {isEn ? activeCategoryConfig.descriptionEn : activeCategoryConfig.descriptionVi}
              </p>

              {/* Key Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold text-forest-900 dark:text-cream-100">
                  {tx({ vi: "Nội dung trọng tâm trong chuyên mục:", en: "What you will find inside:", zh: "您将在内部找到的内容：" })}
                </h4>
                <ul className="space-y-2">
                  {(isEn ? activeCategoryMeta.highlightsEn : activeCategoryMeta.highlightsVi).map(
                    (point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-forest-800 dark:text-forest-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Representative Dossier Links & Associated NFT Class */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 space-y-2.5">
                  <span className="text-xs font-bold text-forest-900 dark:text-cream-100 block">
                    {tx({ vi: "Hồ sơ tiêu biểu đọc ngay:", en: "Representative Dossiers:", zh: "代表性档案：" })}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCategoryMeta.samples.map((sample) => (
                      <Link
                        key={sample.slug}
                        to={getPlantDetailPath(activeCategoryMeta.id, sample.slug)}
                        className="px-2.5 py-1.5 rounded-xl bg-forest-50 hover:bg-herbal-100 dark:bg-charcoal-800 dark:hover:bg-forest-900 text-xs font-semibold text-forest-900 dark:text-emerald-300 border border-forest-200/70 dark:border-forest-700 transition inline-flex items-center gap-1"
                      >
                        <span>{isEn ? sample.nameEn : sample.nameVi}</span>
                        <ArrowUpRight className="w-3 h-3 opacity-70" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 space-y-1.5">
                  <span className="text-xs font-bold text-forest-900 dark:text-cream-100 flex items-center gap-1.5">
                    <span>{activeNftConfig.icon}</span>
                    <span>
                      {tx({ vi: "Lớp chứng nhận tài sản số:", en: "Linked Digital Certificate:", zh: "链接的数字证书：" })}
                    </span>
                  </span>
                  <p className="text-xs font-semibold text-herbal-700 dark:text-emerald-400">
                    {isEn ? activeNftConfig.nameEn : activeNftConfig.nameVi}
                  </p>
                  <p className="text-[11px] text-forest-600 dark:text-forest-400">
                    {tx({ vi: "Vai trò ghi danh: ", en: "Role: ", zh: "角色：" })}
                    <strong className="text-forest-900 dark:text-cream-100">
                      {isEn ? activeNftConfig.ownerRoleLabelEn : activeNftConfig.ownerRoleLabelVi}
                    </strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Living Toolkit: 6 Interactive Stations (Asymmetric Bento Layout) */}
      <section id="living-toolkit" className="py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-32">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Sáu trạm công cụ thực chiến đồng hành mỗi ngày ngoài ban công", en: "Six specialized stations built for daily balcony practice", zh: "为日常阳台实践构建的六个专业工作站" })}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {tx({ vi: "Không dừng ở một bách khoa thư tĩnh, Yêu Trồng Cây cung cấp trọn bộ công cụ chẩn đoán, lập lịch, tính toán kỹ thuật và kết nối cộng đồng.", en: "Beyond a static encyclopedia, Yeu Trong Cay equips urban growers with diagnostic, scheduling, economic, and community tools.", zh: "YeuTrongCay 不仅是一部静态百科全书，还为城市种植者配备了诊断、调度、经济和社区工具。" })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            {/* Large Bento Card 1: AI Plant Clinic (6 cols) */}
            <div className="lg:col-span-6 bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-xs flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-200/70 dark:border-rose-800/60">
                    <Stethoscope className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-forest-500 dark:text-forest-400">
                    /bac-si-cay-trong
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
                    {tx({ vi: "Hội Quán Bác Sĩ Cây Trồng (Chẩn Đoán Lá AI 3 Giây)", en: "AI Plant Doctor Clinic (3-Second Leaf Diagnostics)", zh: "植物医生 AI 诊所 (3秒叶片诊断)" })}
                  </h3>
                  <p className="text-sm text-forest-700 dark:text-forest-300 mt-2 leading-relaxed">
                    {tx({ vi: "Chụp ảnh lá vàng, xoăn ngọn hay đốm rỉ sắt để nhận diện rệp sáp, nhện đỏ, nấm thán thư hoặc thiếu hụt vi lượng. Kèm thư viện ca bệnh điển hình và phác đồ sinh học hữu cơ an toàn tuyệt đối cho gia đình có trẻ nhỏ.", en: "Snap a photo of yellowing, curled, or spotted leaves to identify fungal blights, mealybugs, spider mites, or NPK deficiencies. Includes a curated case library and privacy-first BYOK support (Gemini, OpenAI, Claude).", zh: "拍摄发黄、卷曲或有斑点的叶片的照片，以识别真菌枯萎病、粉蚧、红蜘蛛或 NPK 缺乏症。包括精选病例库和注重隐私的 BYOK 支持 (Gemini、OpenAI、Claude)。" })}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {tx({ vi: "Phác đồ hữu cơ tại gia", en: "100% Organic Treatment Recipes", zh: "100% 有机治疗配方" })}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {tx({ vi: "Bảo mật khóa AI cục bộ (BYOK)", en: "Local Browser BYOK Key Privacy", zh: "本地浏览器 BYOK 密钥隐私" })}
                  </span>
                </div>
              </div>

              <Link
                to="/bac-si-cay-trong"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 dark:text-rose-400 hover:underline"
              >
                <span>{tx({ vi: "Khám bệnh lá ngay", en: "Open Plant Clinic", zh: "开放植物诊所" })}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Large Bento Card 2: Urban Green Economy & 6 Calculators (6 cols) */}
            <div className="lg:col-span-6 bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-100 dark:border-forest-800 shadow-xs flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center border border-amber-200/70 dark:border-amber-800/60">
                    <Coins className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-forest-500 dark:text-forest-400">
                    /kiem-tien-tu-vuon
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-serif font-bold text-forest-950 dark:text-cream-50">
                    {tx({ vi: "Cổng Kinh Tế Vườn & 6 Máy Tính Kỹ Thuật Nông Sinh Thái", en: "Urban Green Economy Hub & 6 Agro-Engineering Calculators", zh: "绿色经济目录与 6 个农业工程计算器" })}
                  </h3>
                  <p className="text-sm text-forest-700 dark:text-forest-300 mt-2 leading-relaxed">
                    {tx({ vi: "6 chuyên mục độc lập và 24 cẩm nang thực nghiệm: từ vườn ươm nhân giống, chế biến sâu dược liệu, setup ban công, trùn quế tuần hoàn, rau mầm 7 ngày đến tưới tự động điện mặt trời — tích hợp 6 công cụ tính toán trực tiếp và in thẻ thực địa A5.", en: "6 specialized silos and 24 empirical field guides covering micro-nurseries, herbal Brix processing, balcony engineering, vermiculture, 7-day microgreens, and solar drip IoT — complete with Outdoor Sunlight Reading Mode and A5 printable field cards.", zh: "6 个专业领域和 24 个实地指南，涵盖微型苗圃、草药 Brix 加工、阳台工程、蚯蚓养殖、7天微型绿叶菜和太阳能滴灌物联网 — 配备户外阳光阅读模式和 A5 可打印实地卡片。" })}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {tx({ vi: "Tính giá thể · C/N · Độ Brix · Solar", en: "Substrate · C/N · Brix · Solar Engines", zh: "基质 · C/N · Brix · 太阳能引擎" })}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {tx({ vi: "Chế độ đọc ngoài nắng gắt", en: "High-Contrast Sunlight Mode", zh: "高对比度阳光模式" })}
                  </span>
                </div>
              </div>

              <Link
                to="/kiem-tien-tu-vuon"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline"
              >
                <span>{tx({ vi: "Khám phá cổng Kinh Tế Xanh", en: "Explore 6 Economic Silos", zh: "探索 6 个经济领域" })}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Compact Bento Card 3: My Digital Garden (3 cols) */}
            <div className="lg:col-span-3 bg-white dark:bg-charcoal-900 rounded-3xl p-6 border border-forest-100 dark:border-forest-800 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center border border-emerald-200/70 dark:border-emerald-800/60">
                  <Leaf className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Vườn Số Của Tôi", en: "My Digital Garden", zh: "我的数字花园" })}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {tx({ vi: "Quản lý từng chậu cây ban công, nhắc lịch tưới, lưu nhật ký ảnh Trước/Sau và tích lũy điểm Karma xanh.", en: "Track balcony pots, watering reminders, Before/After growth photos, and earn ecological Karma badges.", zh: "追踪阳台花盆、浇水提醒、生长前后对比照片，并赚取生态 Karma 积分。" })}
                </p>
              </div>
              <Link
                to="/vuon-cua-toi"
                className="inline-flex items-center gap-1 text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline"
              >
                <span>{tx({ vi: "Mở Vườn Của Tôi", en: "Manage Garden", zh: "管理我的花园" })}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Compact Bento Card 4: 3-Region Seasonal Calendar (3 cols) */}
            <div className="lg:col-span-3 bg-white dark:bg-charcoal-900 rounded-3xl p-6 border border-forest-100 dark:border-forest-800 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center border border-teal-200/70 dark:border-teal-800/60">
                  <Calendar className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Lịch Nông Vụ 3 Miền", en: "3-Region Calendar", zh: "农事历" })}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {tx({ vi: "Thời khóa biểu gieo hạt, tỉa cành và phòng sâu bệnh 12 tháng chuẩn hóa riêng cho Bắc – Trung – Nam.", en: "12-month sowing, pruning, and seasonal pest timetable tailored for Northern, Central, and Southern Vietnam.", zh: "为越南北部、中部和南部量身定制的12个月播种、修剪和季节性病虫害农事历。" })}
                </p>
              </div>
              <Link
                to="/lich-nong-vu"
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
              >
                <span>{tx({ vi: "Xem lịch gieo trồng", en: "View Timetable", zh: "查看农事历" })}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Compact Bento Card 5: Community Plant Swap Map (3 cols) */}
            <div className="lg:col-span-3 bg-white dark:bg-charcoal-900 rounded-3xl p-6 border border-forest-100 dark:border-forest-800 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center border border-emerald-200/70 dark:border-emerald-800/60">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Trạm Đổi Cây & Hạt", en: "Seed & Cutting Swap", zh: "植物交换站" })}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {tx({ vi: "Bản đồ tương tác kết nối hàng xóm tặng hạt giống, đổi cành giâm với cơ chế ẩn tọa độ nhà riêng an toàn.", en: "Interactive Leaflet map connecting neighbors to gift heirloom seeds and cuttings with district-level privacy.", zh: "连接邻里赠送传家宝种子和插条的交互式叶片地图，并具有区级隐私保护。" })}
                </p>
              </div>
              <Link
                to="/trao-doi-cay"
                className="inline-flex items-center gap-1 text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline"
              >
                <span>{tx({ vi: "Vào bản đồ đổi cây", en: "Open Swap Map", zh: "打开植物交换地图" })}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Compact Bento Card 6: Web3 Plant Passport Sandbox (3 cols) */}
            <div className="lg:col-span-3 bg-white dark:bg-charcoal-900 rounded-3xl p-6 border border-forest-100 dark:border-forest-800 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-400 flex items-center justify-center border border-orange-200/70 dark:border-orange-800/60">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-base font-serif font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Xưởng Hộ Chiếu Số", en: "Web3 Plant Passport", zh: "Web3 植物护照" })}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {tx({ vi: "Đúc hộ chiếu Dynamic NFT, đóng dấu băm ảnh SHA-256 và thực hành AgriDeFi miễn phí trên Testnet.", en: "Mint Dynamic NFT passports, verify SHA-256 photo hashes, and learn AgriDeFi / Escrow free on Testnet.", zh: "在 Testnet 上免费铸造动态 NFT 护照、验证 SHA-256 照片哈希，并学习 AgriDeFi 与托管。" })}
                </p>
              </div>
              <Link
                to="/web3-sandbox"
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 dark:text-orange-400 hover:underline"
              >
                <span>{tx({ vi: "Trải nghiệm Sandbox", en: "Enter Sandbox", zh: "进入沙盒" })}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 5-Class Digital Asset Ledger & Human-Centric Technical Engineering */}
      <section
        id="digital-architecture"
        className="py-16 lg:py-24 bg-white dark:bg-charcoal-900 border-t border-forest-100 dark:border-forest-800/80 scroll-mt-20 lg:scroll-mt-32"
      >
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50">
              {tx({ vi: "Kiến trúc 5 lớp tài sản số & nền tảng kỹ thuật vị nhân sinh", en: "Cryptographic provenance & inclusive web engineering", zh: "密码学溯源与包容性网络工程" })}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {tx({ vi: "Mỗi giá trị sinh thái trên Yêu Trồng Cây — từ giống thảo dược bản địa đến lô rừng bảo tồn 10.000m² — đều được chuẩn hóa qua mô hình Dynamic NFT 3 giai đoạn tiến hóa, vận hành trên kiến trúc web nhẹ, bền bỉ ngay cả khi mất mạng.", en: "Every piece of ecological wisdom — from an heirloom herb to a 10,000m² forest conservation lot — maps to a structured 3-stage Dynamic NFT standard, underpinned by offline-resilient web engineering.", zh: "YeuTrongCay 上的每一份生态智慧——从本土草药到 10,000 平方米的森林保护地——都映射到结构化的 3 阶段动态 NFT 标准，并由离线 resilient 网络工程支撑。" })}
            </p>
          </div>

          {/* 5 NFT Asset Classes Table / Ledger */}
          <div className="overflow-x-auto rounded-3xl border border-forest-200/80 dark:border-forest-800 bg-cream-100/60 dark:bg-charcoal-950">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-forest-200/80 dark:border-forest-800 bg-forest-50/80 dark:bg-charcoal-900 text-forest-900 dark:text-cream-100">
                  <th className="py-3.5 px-4 sm:px-6 font-bold">
                    {tx({ vi: "Lớp Tài Sản Sinh Thái Số", en: "Digital Asset Class", zh: "数字资产类别" })}
                  </th>
                  <th className="py-3.5 px-4 font-bold">
                    {tx({ vi: "Vai Trò Ghi Danh", en: "Recognized Role", zh: "公认角色" })}
                  </th>
                  <th className="py-3.5 px-4 font-bold hidden md:table-cell">
                    {tx({ vi: "3 Cấp Tiến Hóa Dynamic NFT", en: "3-Stage Dynamic Evolution", zh: "3 阶段动态演进" })}
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold">
                    {tx({ vi: "Cơ Chế Cấp Phát", en: "Issuance Mechanism", zh: "发行机制" })}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest-100 dark:divide-forest-800/70">
                {NFT_ASSET_CLASSES_LIST.map((nft) => {
                  const stages = isEn ? nft.stagesEn : nft.stagesVi;
                  return (
                    <tr
                      key={nft.id}
                      className="hover:bg-white dark:hover:bg-charcoal-900/60 transition"
                    >
                      <td className="py-4 px-4 sm:px-6 font-semibold text-forest-950 dark:text-cream-50">
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg shrink-0" aria-hidden="true">
                            {nft.icon}
                          </span>
                          <div>
                            <span className="block">{isEn ? nft.nameEn : nft.nameVi}</span>
                            {nft.onChainPrefix && (
                              <span className="font-mono text-[11px] text-forest-500 dark:text-forest-400">
                                {nft.onChainPrefix}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-forest-800 dark:text-forest-200 font-medium">
                        {isEn ? nft.ownerRoleLabelEn : nft.ownerRoleLabelVi}
                      </td>
                      <td className="py-4 px-4 text-forest-700 dark:text-forest-300 hidden md:table-cell">
                        <span className="text-xs">
                          {stages[0]} → {stages[1]} → <strong>{stages[2]}</strong>
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-white dark:bg-charcoal-800 text-forest-800 dark:text-emerald-300 border border-forest-200/80 dark:border-forest-700">
                          {nft.supplyMode === 'per_lot_10000m2'
                            ? tx({ vi: "Xác thực GPS thực địa · Lô 10.000m²", en: "On-site GPS · Per 10,000m² Lot", zh: "现场 GPS · 每 10,000 平方米地块" })
                            : tx({ vi: "Độc bản 1-of-1 theo hồ sơ", en: "Exclusive 1-of-1 Provenance", zh: "专属 1 对 1 溯源" })}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 4 Engineering Accessibility & Trust Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <WifiOff className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{tx({ vi: "Hoạt động bền bỉ khi mất sóng", en: "Offline-First & 24h GPS Pass", zh: "离线优先与 24 小时 GPS 通行证" })}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {tx({ vi: "Bộ nhớ đệm Service Worker cho phép xem lại cây đã lưu ở vùng lõm sóng, kết hợp vé check-in GPS lưu đệm 24h khi đi rừng quốc gia.", en: "Service Worker caching keeps plant guides accessible on rooftops or rural farms, plus 24-hour local GPS check-in storage for deep forest expeditions.", zh: "Service Worker 缓存使植物指南在屋顶或乡村农场也能访问，外加深林探险的 24 小时本地 GPS 签到存储。" })}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Mic className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{tx({ vi: "Tìm bằng giọng nói thân thiện", en: "Voice Search for Elders", zh: "长者语音搜索" })}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {tx({ vi: "Tích hợp nhận diện giọng nói Tiếng Việt giúp cô chú lớn tuổi hoặc người đang lấm tay làm vườn tra cứu cây mà không cần gõ phím.", en: "Native Web Speech API lets seniors and soil-gloved gardeners speak plant names or symptoms directly without typing.", zh: "原生 Web 语音 API 让长者和沾满泥土的园丁无需打字即可直接说出植物名称或症状。" })}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Globe className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{tx({ vi: "Song ngữ Việt – Anh tức thì", en: "Instant Bilingual VI / EN", zh: "即时中越/英越双语" })}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {tx({ vi: "Chuyển đổi mượt mà Tiếng Việt – Tiếng Anh cùng tên khoa học quốc tế, đưa tri thức thảo mộc bản địa Việt Nam đến bạn bè toàn cầu.", en: "Seamless Vietnamese and English switching introduces indigenous Vietnamese ethnobotany to international researchers and diaspora families.", zh: "无缝的越南语和英语切换将越南本土植物学引入国际研究人员和海外侨民家庭。" })}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Lock className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{tx({ vi: "Chặn nhầm Mainnet & Bảo mật", en: "Mainnet Guard & Privacy", zh: "Mainnet 保护与隐私" })}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {tx({ vi: "Tự động cảnh báo và khóa giao dịch nếu ví đang ở Mainnet tiền thật; vị trí đổi cây chỉ lưu cấp Quận/Huyện tự nguyện.", en: "EIP-1193 wallet guardrails block real-money Mainnet signing; swap maps only use voluntary district labels, never hidden GPS tracking.", zh: "EIP-1193 钱包护栏阻止真实资金的 Mainnet 签名；交换地图仅使用自愿的区级标签，绝不使用隐藏的 GPS 追踪。" })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Community Ethics & Biodiversity Conservation Charter */}
      <section
        id="ethical-charter"
        className="py-16 lg:py-20 bg-forest-950 text-white scroll-mt-20 lg:scroll-mt-32"
      >
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-900 border border-forest-700 text-emerald-300 text-xs font-semibold mb-3">
              <Scale className="w-3.5 h-3.5" />
              <span>
                {tx({ vi: "Ba nguyên tắc đạo đức & pháp lý bất di bất dịch", en: "Non-Negotiable Ecological & Medical Principles", zh: "不可妥协的生态与医疗原则" })}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
              {tx({ vi: "Làm vườn bằng sự tử tế với sức khỏe con người và rừng tự nhiên", en: "Growing with responsibility toward human health and wild forests", zh: "怀着对人类健康和野生森林的责任感进行园艺" })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {tx({ vi: "1. Minh bạch y khoa & An toàn dược liệu", en: "1. Medical Humility & Herbal Safety", zh: "1. 医学谦逊与草药安全" })}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {tx({ vi: "Bài thuốc dân gian là di sản văn hóa quý báu nhưng tuyệt đối không thay thế chẩn đoán hay đơn thuốc chuyên khoa. Mọi hồ sơ đều nêu rõ liều tham khảo, cảnh báo kiêng kỵ và khuyến nghị hỏi ý kiến thầy thuốc.", en: "Traditional remedies preserve cultural wisdom but never replace clinical diagnosis or physician prescriptions. Pregnant women, infants, and chronic patients are always advised to consult licensed doctors first.", zh: "传统疗法保留了文化智慧，但永远不能替代临床诊断或医生处方。始终建议孕妇、婴儿和慢性病患者首先咨询持证医生。" })}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500/15 text-teal-300 flex items-center justify-center border border-teal-400/30">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {tx({ vi: "2. Nói không với săn bắt cây rừng Sách Đỏ", en: "2. Zero Tolerance for Wild Forest Poaching", zh: "2. 对偷猎野生森林零容忍" })}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {tx({ vi: "Nghiêm cấm mọi hành vi khai thác tận diệt, mua bán các loài thực vật hoang dã nguy cấp thuộc Sách Đỏ Việt Nam, Phụ lục CITES và Nghị định 84/2021/NĐ-CP. Yêu cây là bảo vệ cây sống giữa rừng già.", en: "We strictly prohibit trading, uprooting, or listing endangered wild flora protected under the Vietnam Red Data Book, CITES Appendices, and Decree 84/2021/ND-CP. Conservation means keeping wild species thriving in their native habitats.", zh: "We strictly prohibit trading, uprooting, or listing endangered wild flora protected under the Vietnam Red Data Book, CITES Appendices, and Decree 84/2021/ND-CP. Conservation means keeping wild species thriving in their native habitats." })}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-300 flex items-center justify-center border border-amber-400/30">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {tx({ vi: "3. Quy chuẩn cách ly 7 ngày khi đổi giống", en: "3. 7-Day Biosecurity Quarantine in Swaps", zh: "3. 交换中 7 天生物安全检疫" })}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {tx({ vi: "Mọi cành chiết hay bầu cây giao lưu qua Trạm Đổi Cây đều được khuyến cáo cách ly theo dõi 7 ngày trước khi đặt chung vào giàn chính, ngăn chặn rệp sáp và nấm bệnh lây chéo giữa các khu vườn.", en: "Every shared cutting or potted seedling exchanged at community stations is recommended to undergo a 7-day isolation check before joining your main balcony collection to prevent cross-garden pest transmission.", zh: "建议在社区站点交换的每个共享插条或盆栽幼苗在加入您的主要阳台收藏之前接受 7 天的隔离检查，以防止跨花园病虫害传播。" })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. VNEconomics Ecosystem Directory */}
      <section
        id="vneconomics-ecosystem"
        className="py-16 lg:py-24 bg-white dark:bg-charcoal-900 border-b border-forest-100 dark:border-forest-800/80 scroll-mt-20 lg:scroll-mt-32"
      >
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 dark:bg-forest-900/70 border border-forest-200/80 dark:border-forest-700 text-forest-800 dark:text-emerald-300 text-xs font-semibold mb-3">
                <Network className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                <span>
                  {tx({ vi: "Mạng Lưới Tri Thức & Công Nghệ Số VNEconomics", en: "VNEconomics Digital & Knowledge Network", zh: "VNEconomics 数字与知识网络" })}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50">
                {tx({ vi: "Các nền tảng trong hệ sinh thái VNEconomics", en: "Sister platforms across the VNEconomics ecosystem", zh: "VNEconomics 生态系统中的姐妹平台" })}
              </h2>
              <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
                {tx({ vi: "Song hành cùng Yêu Trồng Cây trong lĩnh vực nông nghiệp số và thực vật bản địa, hệ sinh thái VNEconomics kết nối các cổng nghiên cứu kinh tế số, thư viện thực chiến marketing, từ điển học thuật, luyện thi AI và cửa hàng tri thức số.", en: "Alongside Yeu Trong Cay in computational urban agriculture, the VNEconomics ecosystem connects digital-economy research, student marketing labs, academic dictionaries, AI language practice, and digital storefronts.", zh: "除了计算城市农业领域的 YeuTrongCay，VNEconomics 生态系统还连接了数字经济研究、学生营销实验室、学术词典、AI 语言实践和数字店面。" })}
              </p>
            </div>

            <a
              href="https://vneconomics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition shrink-0 self-start lg:self-auto"
            >
              <span>{tx({ vi: "Truy cập VNEconomics.com", en: "Visit VNEconomics.com", zh: "访问 VNEconomics.com" })}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {VNECONOMICS_ECOSYSTEM_SITES.map((site) => {
              const Icon = site.icon;
              return (
                <a
                  key={site.id}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-cream-100/70 hover:bg-white dark:bg-charcoal-950 dark:hover:bg-charcoal-800/90 rounded-3xl p-6 border border-forest-100 hover:border-herbal-400 dark:border-forest-800 dark:hover:border-emerald-500 shadow-2xs hover:shadow-md transition flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${site.iconBgClass}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-charcoal-900 text-forest-800 dark:text-forest-200 border border-forest-200/70 dark:border-forest-700">
                        {isEn ? site.roleEn : site.roleVi}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50 group-hover:text-herbal-700 dark:group-hover:text-emerald-400 transition">
                        {site.name}
                      </h3>
                      <p className="font-mono text-xs text-forest-500 dark:text-forest-400 mt-0.5 truncate">
                        {site.domain}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                      {isEn ? site.descEn : site.descVi}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-forest-100 dark:border-forest-800/80 flex items-center justify-between text-xs font-bold text-herbal-700 dark:text-emerald-400">
                    <span>{tx({ vi: "Mở trang web", en: "Open website", zh: "打开网站" })}</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. FAQ Accordion & Closing Invitation */}
      <section id="about-faq" className="py-16 lg:py-24 scroll-mt-20 lg:scroll-mt-32">
        <div className="max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* FAQ Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-cream-50">
                  {tx({ vi: "Câu hỏi thường gặp về Yêu Trồng Cây", en: "Frequently asked questions", zh: "常见问题" })}
                </h2>
                <p className="text-sm text-forest-700 dark:text-forest-300 mt-1.5">
                  {tx({ vi: "Giải đáp minh bạch về cách vận hành kho nội dung, AI chẩn đoán và cộng đồng.", en: "Clear answers on how our content, AI tools, and community stations operate.", zh: "关于我们的内容、AI 工具和社区站点如何运作的清晰解答。" })}
                </p>
              </div>

              <div className="space-y-3">
                {ABOUT_FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-forest-950 dark:text-cream-50 hover:bg-forest-50/50 dark:hover:bg-charcoal-800/60 transition"
                      >
                        <span>{isEn ? item.qEn : item.qVi}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-forest-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-herbal-600 dark:text-emerald-400' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed border-t border-forest-50 dark:border-forest-800/60">
                          {isEn ? item.aEn : item.aVi}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Community & Official Channels Card (5 cols) */}
            <div className="lg:col-span-5 bg-white dark:bg-charcoal-900 rounded-3xl p-6 sm:p-8 border border-forest-200/80 dark:border-forest-800 shadow-sm space-y-6">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.jpg"
                  alt="Yêu Trồng Cây"
                  className="h-11 w-auto rounded-xl object-contain bg-white p-1 border border-forest-100"
                />
                <div>
                  <h3 className="text-lg font-serif font-bold text-forest-950 dark:text-cream-50">
                    {tx({ vi: "Đồng Hành Cùng Yêu Trồng Cây", en: "Grow With Our Community", zh: "与我们的社区一起成长" })}
                  </h3>
                  <p className="text-xs text-forest-600 dark:text-forest-400">
                    {tx({ vi: "Mạng lưới kết nối: Hà Nội · Đà Nẵng · TP.HCM · Cần Thơ", en: "Hanoi · Da Nang · Ho Chi Minh City · Can Tho", zh: "河内 · 岘港 · 胡志明市 · 芹苴" })}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-forest-800 dark:text-forest-200 leading-relaxed">
                {tx({ vi: "Dù bạn chỉ mới giâm cành húng chanh đầu tiên ngoài ban công 2m², là người nghiên cứu dược thảo dân tộc hay một nhà vườn ươm giống tử tế — Yêu Trồng Cây luôn mở rộng cửa đón bạn cùng vun đắp.", en: "Whether you are planting your very first pot of mint on a 2m² apartment balcony, researching indigenous Vietnamese medicinal flora, or running a sustainable urban nursery — you have a place here.", zh: "无论您是在 2 平方米的公寓阳台上种植您的第一盆薄荷，研究本土越南药用植物，还是经营可持续的城市苗圃——这里都有您的容身之所。" })}
              </p>

              {/* Direct Official Contact Channels */}
              <div className="space-y-2.5 pt-2 border-t border-forest-100 dark:border-forest-800 text-xs sm:text-sm">
                <a
                  href="mailto:yeutrongcay@gmail.com"
                  className="flex items-center justify-between p-3 rounded-2xl bg-cream-100 hover:bg-forest-50 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 transition"
                >
                  <span className="flex items-center gap-2.5 font-semibold text-forest-900 dark:text-cream-100">
                    <Mail className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
                    <span className="font-mono">yeutrongcay@gmail.com</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-forest-500" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <a
                    href="https://www.facebook.com/yeutrongcay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-cream-100 hover:bg-blue-50 dark:bg-charcoal-800 dark:hover:bg-blue-950/40 transition"
                  >
                    <span className="flex items-center gap-2 font-semibold text-forest-900 dark:text-cream-100">
                      <Facebook className="w-4 h-4 text-blue-600" />
                      <span>Facebook</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-forest-500" />
                  </a>

                  <a
                    href="https://www.youtube.com/@yeutrongcay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-cream-100 hover:bg-red-50 dark:bg-charcoal-800 dark:hover:bg-red-950/40 transition"
                  >
                    <span className="flex items-center gap-2 font-semibold text-forest-900 dark:text-cream-100">
                      <Youtube className="w-4 h-4 text-red-600" />
                      <span>YouTube</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-forest-500" />
                  </a>

                  <a
                    href="https://www.tiktok.com/@yeutrongcay_com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-2xl bg-cream-100 hover:bg-gray-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 transition"
                  >
                    <span className="flex items-center gap-2 font-semibold text-forest-900 dark:text-cream-100">
                      <svg className="w-4 h-4 text-gray-900 dark:text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                      <span>TikTok</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-forest-500" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <Link
                  to="/lien-he"
                  className="w-full py-3 px-4 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition"
                >
                  <Sparkles className="w-4 h-4 text-herbal-300 dark:text-white" />
                  <span>{tx({ vi: "Đóng góp & Liên hệ", en: "Contribute / Contact Us", zh: "贡献 / 联系我们" })}</span>
                </Link>

                <Link
                  to="/trao-doi-cay"
                  className="w-full py-3 px-4 rounded-2xl bg-cream-200 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-950 dark:text-cream-100 border border-forest-200 dark:border-forest-700 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <MapPin className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
                  <span>{tx({ vi: "Tham gia Đổi cây", en: "Join Seed Swap", zh: "加入种子交换" })}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
