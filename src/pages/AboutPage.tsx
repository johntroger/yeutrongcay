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

  const seoTitle = isEn
    ? 'About Yeu Trong Cay | Native Botanical Archive, AI Plant Clinic & Digital Ecology'
    : 'Giới Thiệu Yêu Trồng Cây | Kho Tri Thức Cây Bản Địa, Bác Sĩ Cây 3s & Nông Nghiệp Số';

  const seoDesc = isEn
    ? 'Learn about Yeu Trong Cay (yeutrongcay.com): Vietnam’s open botanical platform uniting 310+ native plant & ecological dossiers, 3-second AI leaf diagnostics, 3-region farming calendars, neighborhood seed swaps, and zero-risk Web3 plant passports.'
    : 'Khám phá sứ mệnh, kiến trúc 7 chuyên mục sinh thái, bộ công cụ Bác Sĩ Cây AI 3s, Lịch Nông Vụ 3 Miền, Kinh Tế Vườn và Hộ Chiếu Cây Số minh bạch của Yêu Trồng Cây (yeutrongcay.com).';

  const jsonLdSchemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isEn ? 'Home' : 'Trang chủ',
            item: 'https://yeutrongcay.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isEn ? 'About Yeu Trong Cay' : 'Giới thiệu Yêu Trồng Cây',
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
        inLanguage: isEn ? 'en' : 'vi-VN',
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
              {isEn ? 'About Yeu Trong Cay' : 'Giới thiệu Yêu Trồng Cây'}
            </span>
          </nav>

          {/* Split Monograph Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Narrative Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-50 dark:bg-forest-900/70 border border-forest-200/80 dark:border-forest-700 text-forest-800 dark:text-emerald-300 text-xs font-semibold">
                <Sprout className="w-3.5 h-3.5 text-herbal-600 dark:text-emerald-400" />
                <span>
                  {isEn
                    ? 'yeutrongcay.com · Open Botanical & Urban Agro-Ecology Platform'
                    : 'yeutrongcay.com · Hệ Sinh Thái Thực Vật Bản Địa & Nông Nghiệp Số'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.95rem] font-serif font-bold text-forest-950 dark:text-cream-50 leading-[1.16] tracking-tight max-w-3xl">
                {isEn
                  ? 'Where Vietnamese herbal heritage meets urban balconies and transparent computation.'
                  : 'Nơi tri thức cây thuốc Việt gặp gỡ ban công phố thị và sổ cái số minh bạch.'}
              </h1>

              <p className="text-base sm:text-lg text-forest-800 dark:text-forest-200/90 leading-relaxed max-w-2xl">
                {isEn
                  ? 'Yeu Trong Cay was built so anyone living in a concrete city apartment can identify native medicinal herbs safely, grow clean fruit in pots, diagnose leaf diseases in seconds, share cuttings with neighbors, and preserve Vietnam’s living genetic heritage.'
                  : 'Yêu Trồng Cây ra đời để bất kỳ gia đình nào giữa phố thị bê tông cũng có thể tra cứu đúng một nhành thuốc nam, tự tay hái trái sạch trong chậu nhỏ, bắt bệnh lá sau 3 giây, đổi hạt giống cùng láng giềng và góp phần gìn giữ nguồn gen bản địa Việt Nam.'}
              </p>

              {/* Primary Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/"
                  className="px-5 py-3 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-sm font-bold shadow-sm transition inline-flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4 text-herbal-300 dark:text-white" />
                  <span>
                    {isEn ? 'Explore Botanical Archive' : 'Khám phá kho tri thức cây trồng'}
                  </span>
                </Link>

                <Link
                  to="/bac-si-cay-trong"
                  className="px-5 py-3 rounded-2xl bg-white hover:bg-forest-50 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-900 dark:text-cream-100 border border-forest-200 dark:border-forest-700 text-sm font-semibold transition inline-flex items-center gap-2"
                >
                  <Stethoscope className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  <span>
                    {isEn ? 'Try 3s AI Plant Doctor' : 'Thử Bác Sĩ Cây AI 3 giây'}
                  </span>
                </Link>
              </div>

              {/* Section Anchor Jump Pills */}
              <div className="pt-3 flex flex-wrap items-center gap-2 text-xs text-forest-700 dark:text-forest-300">
                <span className="font-semibold text-forest-500 dark:text-forest-400 mr-1">
                  {isEn ? 'On this page:' : 'Mục lục nhanh:'}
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
                      {isEn
                        ? 'Interactive Demo · How 1 Plant Lives Across 3 Layers'
                        : 'Mô phỏng trực quan · Cách 1 loài cây hiển thị qua 3 tầng giá trị'}
                    </p>
                    <h2 className="text-base sm:text-lg font-serif font-bold truncate mt-0.5">
                      {isEn ? 'Indian Borage (Húng Chanh)' : 'Húng Chanh · Tần Dày Lá'}
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-forest-900 text-emerald-200 border border-forest-700 shrink-0 italic">
                    Plectranthus amboinicus
                  </span>
                </div>

                {/* Lens Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label={isEn ? 'Botanical layers' : 'Ba lớp dữ liệu thực vật'}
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
                    {isEn ? '1. Folk Wisdom' : '1. Dược tính'}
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
                    {isEn ? '2. Balcony & AI' : '2. Trồng phố & AI'}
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
                    {isEn ? '3. NFT Passport' : '3. Hộ chiếu số'}
                  </button>
                </div>

                {/* Dynamic Lens Body */}
                <div className="p-5 sm:p-6 space-y-4 min-h-[268px] flex flex-col justify-between">
                  {activeLens === 'monograph' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-herbal-700 dark:text-emerald-400">
                          {isEn ? 'Family: Lamiaceae (Mint)' : 'Họ thực vật: Lamiaceae (Hoa môi)'}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-herbal-50 dark:bg-emerald-950/60 text-herbal-700 dark:text-emerald-300 border border-herbal-200/60 dark:border-emerald-800/60 font-medium">
                          {isEn ? 'Safe Folk Monograph' : 'Hồ sơ Nam dược chuẩn hóa'}
                        </span>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-800 text-xs space-y-2">
                        <p className="font-bold text-forest-950 dark:text-cream-50">
                          {isEn
                            ? 'Active Essential Oils: Carvacrol & Thymol'
                            : 'Hoạt chất chủ đạo: Tinh dầu Carvacrol & Thymol'}
                        </p>
                        <p className="text-forest-800 dark:text-forest-200 leading-relaxed">
                          {isEn
                            ? 'Steamed double-boiler recipe: 5 fresh leaves + 2 green kumquats + 20g rock sugar for soothing seasonal throat irritation.'
                            : 'Bài thuốc dân gian: 5 lá tươi + 2 quả quất xanh + 20g đường phèn chưng cách thủy 20 phút giúp dịu họng, tiêu đờm.'}
                        </p>
                      </div>

                      <div className="p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/50 text-xs text-amber-950 dark:text-amber-200">
                        <span className="font-bold">
                          {isEn ? 'Safety & Look-alike Check: ' : 'Cảnh báo an toàn & nhầm lẫn: '}
                        </span>
                        {isEn
                          ? 'Velvety thick succulent leaves with lemon-oregano aroma; infants under 6 months use rock sugar instead of honey.'
                          : 'Lá dày mọng nước phủ lông nhung thơm mùi chanh sả; trẻ dưới 6 tháng dùng đường phèn tự nhiên, không dùng mật ong.'}
                      </div>
                    </div>
                  )}

                  {activeLens === 'urban_ai' && (
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {isEn ? 'Sunlight' : 'Ánh sáng'}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50">4–6h / ngày</strong>
                        </div>
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {isEn ? 'Soil pH' : 'Độ pH đất'}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50 font-mono">6.0 – 7.0</strong>
                        </div>
                        <div className="p-2.5 rounded-2xl bg-cream-100 dark:bg-charcoal-800 border border-forest-100 dark:border-forest-800">
                          <span className="block text-[11px] text-forest-600 dark:text-forest-400">
                            {isEn ? 'First Harvest' : 'Thu tỉa lá'}
                          </span>
                          <strong className="text-forest-950 dark:text-cream-50">20–25 ngày</strong>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-800/50 text-xs space-y-1.5">
                        <p className="font-bold text-rose-950 dark:text-rose-200 flex items-center gap-1.5">
                          <Stethoscope className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                          <span>
                            {isEn
                              ? 'AI Clinic Common Balcony Alert: Root Rot'
                              : 'Bác Sĩ Cây AI cảnh báo bệnh thường gặp: Thối nhũn gốc'}
                          </span>
                        </p>
                        <p className="text-rose-900/90 dark:text-rose-200/80 leading-relaxed">
                          {isEn
                            ? 'Succulent stems rot quickly if overwatered in rainy months. Mix 30% perlite/rice husk ash and elevate pots for rapid drainage.'
                            : 'Thân mọng nước dễ úng khi mưa dầm. Phác đồ hữu cơ: trộn 30% trấu hun/đá perlite thoát nước và kê cao đáy chậu.'}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeLens === 'passport' && (
                    <div className="space-y-3.5">
                      <div className="p-3.5 rounded-2xl bg-forest-950 text-cream-100 border border-forest-800 space-y-2.5 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-emerald-300 font-semibold">
                            {isEn ? 'Botanical Dynamic NFT (1-of-1)' : 'Hộ Chiếu Thực Vật Độc Bản (1-of-1)'}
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
                            {isEn ? '1. Seedling' : '1. Mầm non'}
                          </span>
                          <span className="py-1 px-1.5 rounded bg-forest-900 text-forest-300">
                            {isEn ? '2. Vegetative' : '2. Thân lá'}
                          </span>
                          <span className="py-1 px-1.5 rounded bg-emerald-600 text-white font-bold">
                            {isEn ? '3. Mature' : '3. Thu hoạch'}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                        {isEn
                          ? 'Cryptographically anchors native cultivar origin and organic care milestones on public Testnets with zero real-money fees.'
                          : 'Lưu dấu vân tay mật mã nguồn gốc giống cây và nhật ký canh tác hữu cơ trên sổ cái Testnet — 100% miễn phí học tập.'}
                      </p>
                    </div>
                  )}

                  {/* Footer link to actual Húng Chanh specimen */}
                  <div className="pt-3 border-t border-forest-100 dark:border-forest-800 flex items-center justify-between text-xs">
                    <span className="text-forest-600 dark:text-forest-400">
                      {isEn ? 'Real profile ID: herb-01' : 'Mã hồ sơ thực tế: herb-01'}
                    </span>
                    <Link
                      to="/thao-duoc/hung-chanh"
                      className="font-bold text-herbal-700 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{isEn ? 'Open live Húng Chanh profile' : 'Mở hồ sơ Húng Chanh thật'}</span>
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
                {isEn
                  ? 'Curated plant, recipe & blueprint dossiers'
                  : 'Hồ sơ cây trồng, bản vẽ & bí phương bản địa'}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                7
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {isEn
                  ? 'Dedicated ecological & urban farming domains'
                  : 'Chuyên ngành sinh thái & nông nghiệp phố'}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                24 · 6
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {isEn
                  ? 'Masterclass SOP guides & 6 live calculators'
                  : 'Cẩm nang kinh tế vườn & 6 máy tính kỹ thuật'}
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                5
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {isEn
                  ? 'Dynamic NFT asset classes on 5 free Testnets'
                  : 'Lớp tài sản số Dynamic NFT trên 5 mạng Testnet'}
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-2xl sm:text-3xl font-serif font-bold text-forest-950 dark:text-white">
                3 {isEn ? 'Regions' : 'Miền'}
              </p>
              <p className="text-xs text-forest-700 dark:text-forest-300 mt-0.5">
                {isEn
                  ? 'North · Central · South climate adaptation'
                  : 'Phân hóa lịch gieo trồng Bắc · Trung · Nam'}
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
                    isEn
                      ? 'Verdant Clarity — Luminous living sprout in crystalline geometry'
                      : 'Triết lý Ánh Sáng Sinh Thái — Mầm sống thực vật giao thoa lăng kính số minh bạch'
                  }
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="pt-3 px-1 flex items-start justify-between gap-4 text-xs text-forest-700 dark:text-forest-300">
                <div>
                  <strong className="text-forest-950 dark:text-cream-100 block">
                    {isEn
                      ? 'Design Ethos: Verdant Clarity (Ánh Sáng Sinh Thái)'
                      : 'Triết lý thiết kế: Ánh Sáng Sinh Thái (Verdant Clarity)'}
                  </strong>
                  <span>
                    {isEn
                      ? 'Chlorophyll vitality bathed in open morning light and verifiable digital trust.'
                      : 'Đặt mầm sống diệp lục và thuật toán minh bạch dưới ánh sáng ban mai thoáng đạt, dễ tiếp cận cho mọi thế hệ.'}
                  </span>
                </div>
              </figcaption>
            </figure>

            {/* Editorial Story & 3 Real Problems Solved (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50 leading-tight">
                {isEn
                  ? 'Bridging three quiet gaps in modern Vietnamese city life'
                  : 'Hàn gắn ba khoảng trống thầm lặng của đời sống đô thị Việt Nam'}
              </h2>

              <p className="text-sm sm:text-base text-forest-800 dark:text-forest-200 leading-relaxed max-w-3xl">
                {isEn
                  ? 'Across Hanoi, Da Nang, Ho Chi Minh City, and Can Tho, millions of families live on high-rise balconies yet carry deep affection for native herbs and homegrown fruit. However, urban growers repeatedly encounter three barriers that Yeu Trong Cay was purpose-built to solve:'
                  : 'Từ Hà Nội, Đà Nẵng đến TP. Hồ Chí Minh và Cần Thơ, hàng triệu gia đình chuyển lên những căn hộ chung cư cao tầng nhưng vẫn giữ trọn niềm thương với khóm tía tô, chậu ổi sân thượng hay bát nước sâm mát gan. Thế nhưng người trồng phố thường vấp phải ba rào cản lớn mà Yêu Trồng Cây quyết tâm tháo gỡ:'}
              </p>

              <div className="space-y-4 pt-1">
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-herbal-50 dark:bg-emerald-950/70 text-herbal-700 dark:text-emerald-300 font-serif font-bold flex items-center justify-center shrink-0 border border-herbal-200/70 dark:border-emerald-800">
                    I
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {isEn
                        ? 'Fragmented folk herbal knowledge vs. scientific safety'
                        : 'Tri thức cây thuốc truyền miệng thiếu đối chiếu an toàn khoa học'}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {isEn
                        ? 'Social media remedies often omit botanical Latin names, toxic look-alikes, or pregnancy contraindications. We standardize every profile with clear taxonomy, active biochemistry, and explicit safety boundaries.'
                        : 'Nhiều mẹo dân gian trên mạng thiếu tên khoa học, dễ gây nhầm lẫn cây hoang có độc hoặc bỏ sót cảnh báo cho trẻ nhỏ, phụ nữ mang thai. Chúng tôi chuẩn hóa từng hồ sơ với định danh thực vật học và ranh giới an toàn minh bạch.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-serif font-bold flex items-center justify-center shrink-0 border border-amber-200/70 dark:border-amber-800">
                    II
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {isEn
                        ? 'Harsh balcony microclimates and regional weather shifts'
                        : 'Khắc nghiệt vi khí hậu ban công & khác biệt thời tiết 3 miền'}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {isEn
                        ? 'Advice written for rural soil fails on a 38°C west-facing concrete balcony or during Northern drizzle (nồm ẩm). Our guides, calculators, and 12-month calendar adapt specifically to container depth, sun hours, and North–Central–South seasons.'
                        : 'Kỹ thuật trồng đất vườn rộng không thể áp nguyên xi lên ban công hướng Tây 38°C hay mùa nồm ẩm miền Bắc. Toàn bộ lịch nông vụ, bản vẽ không gian và máy tính giá thể tại đây đều thiết kế riêng cho trồng chậu đô thị 3 miền.'}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-forest-800 flex gap-4">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-serif font-bold flex items-center justify-center shrink-0 border border-teal-200/70 dark:border-teal-800">
                    III
                  </div>
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-forest-950 dark:text-cream-50">
                      {isEn
                        ? 'Human-centered AI & Blockchain without financial speculation'
                        : 'Ứng dụng AI và Blockchain thực chất, không đầu cơ tài chính'}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 mt-1 leading-relaxed">
                      {isEn
                        ? 'Technology should serve living ecosystems: 3-second leaf vision diagnostics for timely organic care, and zero-cost Testnet cryptographic passports to honor cultivar provenance, eco-inventions, and 10,000m² forest conservation.'
                        : 'Công nghệ phải phục vụ sự sống: AI giúp bắt bệnh lá tức thì để cứu cây bằng thảo mộc hữu cơ; Blockchain hoạt động trên Testnet 0 đồng để định danh nguồn gen, ghi nhận tác quyền sáng chế tái chế và giám hộ rừng tự nhiên.'}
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
              {isEn
                ? 'One ecosystem, seven interconnected botanical & living domains'
                : 'Một hệ sinh thái, bảy chuyên mục tri thức gắn kết tuần hoàn'}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {isEn
                ? 'Select any domain below to inspect what it covers, sample dossiers in the archive, and how its knowledge is certified on-chain.'
                : 'Chọn từng chuyên mục bên dưới để xem phạm vi biên soạn, các hồ sơ tiêu biểu đang có trên hệ thống và lớp chứng nhận số tương ứng.'}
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
                    {isEn ? 'Open Category' : 'Vào chuyên mục'}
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
                  {isEn ? 'What you will find inside:' : 'Nội dung trọng tâm trong chuyên mục:'}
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
                    {isEn ? 'Representative Dossiers:' : 'Hồ sơ tiêu biểu đọc ngay:'}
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
                      {isEn ? 'Linked Digital Certificate:' : 'Lớp chứng nhận tài sản số:'}
                    </span>
                  </span>
                  <p className="text-xs font-semibold text-herbal-700 dark:text-emerald-400">
                    {isEn ? activeNftConfig.nameEn : activeNftConfig.nameVi}
                  </p>
                  <p className="text-[11px] text-forest-600 dark:text-forest-400">
                    {isEn ? 'Role: ' : 'Vai trò ghi danh: '}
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
              {isEn
                ? 'Six specialized stations built for daily balcony practice'
                : 'Sáu trạm công cụ thực chiến đồng hành mỗi ngày ngoài ban công'}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {isEn
                ? 'Beyond a static encyclopedia, Yeu Trong Cay equips urban growers with diagnostic, scheduling, economic, and community tools.'
                : 'Không dừng ở một bách khoa thư tĩnh, Yêu Trồng Cây cung cấp trọn bộ công cụ chẩn đoán, lập lịch, tính toán kỹ thuật và kết nối cộng đồng.'}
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
                    {isEn
                      ? 'AI Plant Doctor Clinic (3-Second Leaf Diagnostics)'
                      : 'Hội Quán Bác Sĩ Cây Trồng (Chẩn Đoán Lá AI 3 Giây)'}
                  </h3>
                  <p className="text-sm text-forest-700 dark:text-forest-300 mt-2 leading-relaxed">
                    {isEn
                      ? 'Snap a photo of yellowing, curled, or spotted leaves to identify fungal blights, mealybugs, spider mites, or NPK deficiencies. Includes a curated case library and privacy-first BYOK support (Gemini, OpenAI, Claude).'
                      : 'Chụp ảnh lá vàng, xoăn ngọn hay đốm rỉ sắt để nhận diện rệp sáp, nhện đỏ, nấm thán thư hoặc thiếu hụt vi lượng. Kèm thư viện ca bệnh điển hình và phác đồ sinh học hữu cơ an toàn tuyệt đối cho gia đình có trẻ nhỏ.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {isEn ? '100% Organic Treatment Recipes' : 'Phác đồ hữu cơ tại gia'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {isEn ? 'Local Browser BYOK Key Privacy' : 'Bảo mật khóa AI cục bộ (BYOK)'}
                  </span>
                </div>
              </div>

              <Link
                to="/bac-si-cay-trong"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-700 dark:text-rose-400 hover:underline"
              >
                <span>{isEn ? 'Open Plant Clinic' : 'Khám bệnh lá ngay'}</span>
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
                    {isEn
                      ? 'Urban Green Economy Hub & 6 Agro-Engineering Calculators'
                      : 'Cổng Kinh Tế Vườn & 6 Máy Tính Kỹ Thuật Nông Sinh Thái'}
                  </h3>
                  <p className="text-sm text-forest-700 dark:text-forest-300 mt-2 leading-relaxed">
                    {isEn
                      ? '6 specialized silos and 24 empirical field guides covering micro-nurseries, herbal Brix processing, balcony engineering, vermiculture, 7-day microgreens, and solar drip IoT — complete with Outdoor Sunlight Reading Mode and A5 printable field cards.'
                      : '6 chuyên mục độc lập và 24 cẩm nang thực nghiệm: từ vườn ươm nhân giống, chế biến sâu dược liệu, setup ban công, trùn quế tuần hoàn, rau mầm 7 ngày đến tưới tự động điện mặt trời — tích hợp 6 công cụ tính toán trực tiếp và in thẻ thực địa A5.'}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {isEn ? 'Substrate · C/N · Brix · Solar Engines' : 'Tính giá thể · C/N · Độ Brix · Solar'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-cream-100 dark:bg-charcoal-800 text-forest-800 dark:text-forest-200 border border-forest-100 dark:border-forest-700">
                    {isEn ? 'High-Contrast Sunlight Mode' : 'Chế độ đọc ngoài nắng gắt'}
                  </span>
                </div>
              </div>

              <Link
                to="/kiem-tien-tu-vuon"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-400 hover:underline"
              >
                <span>{isEn ? 'Explore 6 Economic Silos' : 'Khám phá cổng Kinh Tế Xanh'}</span>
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
                  {isEn ? 'My Digital Garden' : 'Vườn Số Của Tôi'}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {isEn
                    ? 'Track balcony pots, watering reminders, Before/After growth photos, and earn ecological Karma badges.'
                    : 'Quản lý từng chậu cây ban công, nhắc lịch tưới, lưu nhật ký ảnh Trước/Sau và tích lũy điểm Karma xanh.'}
                </p>
              </div>
              <Link
                to="/vuon-cua-toi"
                className="inline-flex items-center gap-1 text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline"
              >
                <span>{isEn ? 'Manage Garden' : 'Mở Vườn Của Tôi'}</span>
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
                  {isEn ? '3-Region Calendar' : 'Lịch Nông Vụ 3 Miền'}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {isEn
                    ? '12-month sowing, pruning, and seasonal pest timetable tailored for Northern, Central, and Southern Vietnam.'
                    : 'Thời khóa biểu gieo hạt, tỉa cành và phòng sâu bệnh 12 tháng chuẩn hóa riêng cho Bắc – Trung – Nam.'}
                </p>
              </div>
              <Link
                to="/lich-nong-vu"
                className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
              >
                <span>{isEn ? 'View Timetable' : 'Xem lịch gieo trồng'}</span>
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
                  {isEn ? 'Seed & Cutting Swap' : 'Trạm Đổi Cây & Hạt'}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {isEn
                    ? 'Interactive Leaflet map connecting neighbors to gift heirloom seeds and cuttings with district-level privacy.'
                    : 'Bản đồ tương tác kết nối hàng xóm tặng hạt giống, đổi cành giâm với cơ chế ẩn tọa độ nhà riêng an toàn.'}
                </p>
              </div>
              <Link
                to="/trao-doi-cay"
                className="inline-flex items-center gap-1 text-xs font-bold text-herbal-700 dark:text-emerald-400 hover:underline"
              >
                <span>{isEn ? 'Open Swap Map' : 'Vào bản đồ đổi cây'}</span>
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
                  {isEn ? 'Web3 Plant Passport' : 'Xưởng Hộ Chiếu Số'}
                </h3>
                <p className="text-xs sm:text-sm text-forest-700 dark:text-forest-300 leading-relaxed">
                  {isEn
                    ? 'Mint Dynamic NFT passports, verify SHA-256 photo hashes, and learn AgriDeFi / Escrow free on Testnet.'
                    : 'Đúc hộ chiếu Dynamic NFT, đóng dấu băm ảnh SHA-256 và thực hành AgriDeFi miễn phí trên Testnet.'}
                </p>
              </div>
              <Link
                to="/web3-sandbox"
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 dark:text-orange-400 hover:underline"
              >
                <span>{isEn ? 'Enter Sandbox' : 'Trải nghiệm Sandbox'}</span>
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
              {isEn
                ? 'Cryptographic provenance & inclusive web engineering'
                : 'Kiến trúc 5 lớp tài sản số & nền tảng kỹ thuật vị nhân sinh'}
            </h2>
            <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
              {isEn
                ? 'Every piece of ecological wisdom — from an heirloom herb to a 10,000m² forest conservation lot — maps to a structured 3-stage Dynamic NFT standard, underpinned by offline-resilient web engineering.'
                : 'Mỗi giá trị sinh thái trên Yêu Trồng Cây — từ giống thảo dược bản địa đến lô rừng bảo tồn 10.000m² — đều được chuẩn hóa qua mô hình Dynamic NFT 3 giai đoạn tiến hóa, vận hành trên kiến trúc web nhẹ, bền bỉ ngay cả khi mất mạng.'}
            </p>
          </div>

          {/* 5 NFT Asset Classes Table / Ledger */}
          <div className="overflow-x-auto rounded-3xl border border-forest-200/80 dark:border-forest-800 bg-cream-100/60 dark:bg-charcoal-950">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-forest-200/80 dark:border-forest-800 bg-forest-50/80 dark:bg-charcoal-900 text-forest-900 dark:text-cream-100">
                  <th className="py-3.5 px-4 sm:px-6 font-bold">
                    {isEn ? 'Digital Asset Class' : 'Lớp Tài Sản Sinh Thái Số'}
                  </th>
                  <th className="py-3.5 px-4 font-bold">
                    {isEn ? 'Recognized Role' : 'Vai Trò Ghi Danh'}
                  </th>
                  <th className="py-3.5 px-4 font-bold hidden md:table-cell">
                    {isEn ? '3-Stage Dynamic Evolution' : '3 Cấp Tiến Hóa Dynamic NFT'}
                  </th>
                  <th className="py-3.5 px-4 sm:px-6 font-bold">
                    {isEn ? 'Issuance Mechanism' : 'Cơ Chế Cấp Phát'}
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
                            ? isEn
                              ? 'On-site GPS · Per 10,000m² Lot'
                              : 'Xác thực GPS thực địa · Lô 10.000m²'
                            : isEn
                            ? 'Exclusive 1-of-1 Provenance'
                            : 'Độc bản 1-of-1 theo hồ sơ'}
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
                <h3>{isEn ? 'Offline-First & 24h GPS Pass' : 'Hoạt động bền bỉ khi mất sóng'}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {isEn
                  ? 'Service Worker caching keeps plant guides accessible on rooftops or rural farms, plus 24-hour local GPS check-in storage for deep forest expeditions.'
                  : 'Bộ nhớ đệm Service Worker cho phép xem lại cây đã lưu ở vùng lõm sóng, kết hợp vé check-in GPS lưu đệm 24h khi đi rừng quốc gia.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Mic className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{isEn ? 'Voice Search for Elders' : 'Tìm bằng giọng nói thân thiện'}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {isEn
                  ? 'Native Web Speech API lets seniors and soil-gloved gardeners speak plant names or symptoms directly without typing.'
                  : 'Tích hợp nhận diện giọng nói Tiếng Việt giúp cô chú lớn tuổi hoặc người đang lấm tay làm vườn tra cứu cây mà không cần gõ phím.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Globe className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{isEn ? 'Instant Bilingual VI / EN' : 'Song ngữ Việt – Anh tức thì'}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {isEn
                  ? 'Seamless Vietnamese and English switching introduces indigenous Vietnamese ethnobotany to international researchers and diaspora families.'
                  : 'Chuyển đổi mượt mà Tiếng Việt – Tiếng Anh cùng tên khoa học quốc tế, đưa tri thức thảo mộc bản địa Việt Nam đến bạn bè toàn cầu.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-cream-100 dark:bg-charcoal-950 border border-forest-100 dark:border-forest-800 space-y-2">
              <div className="flex items-center gap-2 text-forest-900 dark:text-emerald-300 font-bold text-sm">
                <Lock className="w-4 h-4 text-herbal-600 dark:text-emerald-400 shrink-0" />
                <h3>{isEn ? 'Mainnet Guard & Privacy' : 'Chặn nhầm Mainnet & Bảo mật'}</h3>
              </div>
              <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed">
                {isEn
                  ? 'EIP-1193 wallet guardrails block real-money Mainnet signing; swap maps only use voluntary district labels, never hidden GPS tracking.'
                  : 'Tự động cảnh báo và khóa giao dịch nếu ví đang ở Mainnet tiền thật; vị trí đổi cây chỉ lưu cấp Quận/Huyện tự nguyện.'}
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
                {isEn
                  ? 'Non-Negotiable Ecological & Medical Principles'
                  : 'Ba nguyên tắc đạo đức & pháp lý bất di bất dịch'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white">
              {isEn
                ? 'Growing with responsibility toward human health and wild forests'
                : 'Làm vườn bằng sự tử tế với sức khỏe con người và rừng tự nhiên'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-300 flex items-center justify-center border border-emerald-400/30">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {isEn
                  ? '1. Medical Humility & Herbal Safety'
                  : '1. Minh bạch y khoa & An toàn dược liệu'}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {isEn
                  ? 'Traditional remedies preserve cultural wisdom but never replace clinical diagnosis or physician prescriptions. Pregnant women, infants, and chronic patients are always advised to consult licensed doctors first.'
                  : 'Bài thuốc dân gian là di sản văn hóa quý báu nhưng tuyệt đối không thay thế chẩn đoán hay đơn thuốc chuyên khoa. Mọi hồ sơ đều nêu rõ liều tham khảo, cảnh báo kiêng kỵ và khuyến nghị hỏi ý kiến thầy thuốc.'}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500/15 text-teal-300 flex items-center justify-center border border-teal-400/30">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {isEn
                  ? '2. Zero Tolerance for Wild Forest Poaching'
                  : '2. Nói không với săn bắt cây rừng Sách Đỏ'}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {isEn
                  ? 'We strictly prohibit trading, uprooting, or listing endangered wild flora protected under the Vietnam Red Data Book, CITES Appendices, and Decree 84/2021/NĐ-CP. Conservation means keeping wild species thriving in their native habitats.'
                  : 'Nghiêm cấm mọi hành vi khai thác tận diệt, mua bán các loài thực vật hoang dã nguy cấp thuộc Sách Đỏ Việt Nam, Phụ lục CITES và Nghị định 84/2021/NĐ-CP. Yêu cây là bảo vệ cây sống giữa rừng già.'}
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-forest-900/70 border border-forest-800 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/15 text-amber-300 flex items-center justify-center border border-amber-400/30">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-white">
                {isEn
                  ? '3. 7-Day Biosecurity Quarantine in Swaps'
                  : '3. Quy chuẩn cách ly 7 ngày khi đổi giống'}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {isEn
                  ? 'Every shared cutting or potted seedling exchanged at community stations is recommended to undergo a 7-day isolation check before joining your main balcony collection to prevent cross-garden pest transmission.'
                  : 'Mọi cành chiết hay bầu cây giao lưu qua Trạm Đổi Cây đều được khuyến cáo cách ly theo dõi 7 ngày trước khi đặt chung vào giàn chính, ngăn chặn rệp sáp và nấm bệnh lây chéo giữa các khu vườn.'}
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
                  {isEn
                    ? 'VNEconomics Digital & Knowledge Network'
                    : 'Mạng Lưới Tri Thức & Công Nghệ Số VNEconomics'}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-forest-950 dark:text-cream-50">
                {isEn
                  ? 'Sister platforms across the VNEconomics ecosystem'
                  : 'Các nền tảng trong hệ sinh thái VNEconomics'}
              </h2>
              <p className="text-sm sm:text-base text-forest-700 dark:text-forest-300 mt-2.5 leading-relaxed">
                {isEn
                  ? 'Alongside Yeu Trong Cay in computational urban agriculture, the VNEconomics ecosystem connects digital-economy research, student marketing labs, academic dictionaries, AI language practice, and digital storefronts.'
                  : 'Song hành cùng Yêu Trồng Cây trong lĩnh vực nông nghiệp số và thực vật bản địa, hệ sinh thái VNEconomics kết nối các cổng nghiên cứu kinh tế số, thư viện thực chiến marketing, từ điển học thuật, luyện thi AI và cửa hàng tri thức số.'}
              </p>
            </div>

            <a
              href="https://vneconomics.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-2xl bg-forest-900 hover:bg-forest-950 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition shrink-0 self-start lg:self-auto"
            >
              <span>{isEn ? 'Visit VNEconomics.com' : 'Truy cập VNEconomics.com'}</span>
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
                    <span>{isEn ? 'Open website' : 'Mở trang web'}</span>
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
                  {isEn ? 'Frequently asked questions' : 'Câu hỏi thường gặp về Yêu Trồng Cây'}
                </h2>
                <p className="text-sm text-forest-700 dark:text-forest-300 mt-1.5">
                  {isEn
                    ? 'Clear answers on how our content, AI tools, and community stations operate.'
                    : 'Giải đáp minh bạch về cách vận hành kho nội dung, AI chẩn đoán và cộng đồng.'}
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
                    {isEn ? 'Grow With Our Community' : 'Đồng Hành Cùng Yêu Trồng Cây'}
                  </h3>
                  <p className="text-xs text-forest-600 dark:text-forest-400">
                    {isEn
                      ? 'Hanoi · Da Nang · Ho Chi Minh City · Can Tho'
                      : 'Mạng lưới kết nối: Hà Nội · Đà Nẵng · TP.HCM · Cần Thơ'}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-forest-800 dark:text-forest-200 leading-relaxed">
                {isEn
                  ? 'Whether you are planting your very first pot of mint on a 2m² apartment balcony, researching indigenous Vietnamese medicinal flora, or running a sustainable urban nursery — you have a place here.'
                  : 'Dù bạn chỉ mới giâm cành húng chanh đầu tiên ngoài ban công 2m², là người nghiên cứu dược thảo dân tộc hay một nhà vườn ươm giống tử tế — Yêu Trồng Cây luôn mở rộng cửa đón bạn cùng vun đắp.'}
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
                  <span>{isEn ? 'Contribute / Contact Us' : 'Đóng góp & Liên hệ'}</span>
                </Link>

                <Link
                  to="/trao-doi-cay"
                  className="w-full py-3 px-4 rounded-2xl bg-cream-200 hover:bg-forest-100 dark:bg-charcoal-800 dark:hover:bg-charcoal-700 text-forest-950 dark:text-cream-100 border border-forest-200 dark:border-forest-700 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition"
                >
                  <MapPin className="w-4 h-4 text-herbal-600 dark:text-emerald-400" />
                  <span>{isEn ? 'Join Seed Swap' : 'Tham gia Đổi cây'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
