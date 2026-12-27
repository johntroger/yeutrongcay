import { ArticleFullContent } from '../types';
import { SMART_AGRI_BATCH_ARTICLES } from './smartAgriBatchArticles';
import { SMART_AGRI_OPERATIONS_ARTICLES } from './smartAgriOperationsArticles';
import { SMART_AGRI_MONITORING_ARTICLES } from './smartAgriMonitoringArticles';
import { SMART_AGRI_PRACTICE_ARTICLES } from './smartAgriPracticeArticles';
import { SMART_AGRI_FIELD_ARTICLES } from './smartAgriFieldArticles';
import { SMART_AGRI_RELIABILITY_ARTICLES } from './smartAgriReliabilityArticles';

export const SMART_AGRI_ARTICLES: ArticleFullContent[] = [
  ...SMART_AGRI_RELIABILITY_ARTICLES,
  ...SMART_AGRI_FIELD_ARTICLES,
  ...SMART_AGRI_PRACTICE_ARTICLES,
  ...SMART_AGRI_MONITORING_ARTICLES,
  ...SMART_AGRI_OPERATIONS_ARTICLES,
  ...SMART_AGRI_BATCH_ARTICLES,
  ...[
  {
    "id": "art-smart-pillar",
    "slug": "cam-bien-iot-tu-dong-hoa-ban-cong",
    "categorySlug": "nong-nghiep-thong-minh",
    "titleVi": "Nông nghiệp số cho ban công: lộ trình cảm biến, tưới và theo dõi vườn",
    "titleEn": "Digital balcony gardening: a roadmap for sensing, irrigation and records",
    "subtitleVi": "Bắt đầu nhỏ, kiểm tra dữ liệu và chuẩn bị bảo trì",
    "subtitleEn": "Start small, verify data and plan maintenance",
    "excerptVi": "Lộ trình chọn cảm biến, tưới tự động, ánh sáng và nhật ký cho vườn nhỏ. Thử từng phần, kiểm tra dữ liệu và chuẩn bị bảo trì trước khi mở rộng.",
    "excerptEn": "A roadmap for small-garden sensing, irrigation, lighting and records. Pilot each part, verify data and plan maintenance before expanding.",
    "readTimeMinutes": 6,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": true,
    "coverImage": "/images/editorial/tuoi-tu-dong-hen-gio-hay-cam-bien/cover.webp",
    "coverImageAltVi": "Bộ hẹn giờ và hộp điều khiển cảm biến cạnh các chậu cây có dây tưới nhỏ giọt.",
    "coverImageAltEn": "A timer and enclosed sensor controller beside pots with drip tubing.",
    "coverImageCaptionVi": "Minh họa AI: Bộ hẹn giờ và hộp điều khiển cảm biến cạnh các chậu cây có dây tưới nhỏ giọt. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A timer and enclosed sensor controller beside pots with drip tubing. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Tưới tự động",
      "Bộ hẹn giờ",
      "Cảm biến đất",
      "Vườn ban công"
    ],
    "directAnswerSnippetVi": "Bắt đầu từ một nhu cầu và nhóm chậu thử, chọn thiết bị tương thích nguồn nước và điện, đối chiếu số đo và thử lỗi. Tính đủ chi phí bảo trì và đánh giá kết quả bằng dữ liệu thực; không có cấu hình giá rẻ hoặc thời gian tự chủ chung cho mọi vườn.",
    "directAnswerSnippetEn": "Start with one task and a pilot pot group, match equipment to water and power, verify readings and test failures. Include maintenance costs and assess actual records; there is no universal low-cost configuration or autonomy duration.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Lượng nước mỗi lần",
          "labelEn": "Water per event",
          "value": "L = L/h × h",
          "noteVi": "Tính bằng lưu lượng đo tại đầu tưới và thời gian chạy thực.",
          "noteEn": "Use measured emitter flow and actual runtime."
        },
        {
          "labelVi": "Chi phí sở hữu",
          "labelEn": "Ownership cost",
          "value": "VND / period",
          "noteVi": "Gồm thiết bị, thay pin, bảo trì, nước và công kiểm tra; không phải báo giá.",
          "noteEn": "Include equipment, batteries, maintenance, water and checking labor; not a price quote."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Xác định việc cần làm",
        "description": "Chọn một nhóm chậu và ghi hiện trạng trước khi mua thiết bị."
      },
      {
        "step": 2,
        "title": "Lập cấu hình",
        "description": "Đối chiếu nguồn nước, áp, tải điện và hướng dẫn của từng model."
      },
      {
        "step": 3,
        "title": "Đo và thử có giám sát",
        "description": "Đong lưu lượng, kiểm tra đầu đo và thử cách dừng, mất mạng, khởi động lại."
      },
      {
        "step": 4,
        "title": "Ghi và bảo trì",
        "description": "Lưu lỗi, công kiểm tra và vật tư thay; chỉ mở rộng sau khi thử đạt."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Define the task",
        "description": "Choose a pot group and record its baseline before purchasing."
      },
      {
        "step": 2,
        "title": "Plan the configuration",
        "description": "Check water supply, pressure, electrical loads and exact manuals."
      },
      {
        "step": 3,
        "title": "Measure and supervise trials",
        "description": "Collect flow, verify probes and test shutdown, network loss and restarts."
      },
      {
        "step": 4,
        "title": "Record and maintain",
        "description": "Log faults, checking time and replacements; expand only after successful trials."
      }
    ],
    "deepContentVi": "### Tự động hóa bắt đầu từ việc cần giải quyết\n\nGhi việc đang tốn công: tưới, theo dõi nóng hay lưu lịch chăm. Chọn một nhóm chậu để thử, ghi cây, giá thể, nguồn nước và điều kiện nắng. Không cần mua đồng thời cảm biến, pin mặt trời, camera và máy tính. Mỗi thiết bị cần trả lời một câu hỏi có thể kiểm tra tại vườn.\n\n### Đo, quyết định và tác động là ba phần\n\nĐầu đo cung cấp thông tin tại vị trí của nó. Bộ điều khiển dùng quy tắc đã cài. Bơm và đường ống quyết định nước thực đến đâu. Vì vậy số ẩm trên điện thoại, lệnh bật bơm và nước đến rễ là ba điều khác nhau. Dùng tài liệu đúng model, đo lưu lượng và đối chiếu đầu đo trước khi tự động hóa. Không có một ngưỡng phần trăm áp dụng chung cho mọi giá thể.\n\n### Tính cả nguồn điện và bảo trì\n\nLập danh sách tải, thời gian chạy, tổn hao, hộp bảo vệ, đường cáp và vật tư thay. Không chọn pin chỉ từ dòng ngủ của chip hoặc mặc định tấm pin nhỏ luôn đủ vào mùa mưa. Công cụ tính trên trang là hỗ trợ lập phương án, không phải bản thiết kế điện được nghiệm thu. Giá thực cần báo giá có ngày và cấu hình đầy đủ; bài này không cam kết chi phí dưới một mức cố định.\n\n### Đọc kho bài theo nhu cầu\n\nNhóm Tưới tự động giúp chọn lịch và đo nước; Cảm biến & IoT giúp kiểm tra đầu đo và dự phòng. Ánh sáng & vi khí hậu hướng dẫn khảo sát tại tán. Thủy canh thông minh tập trung đo dung dịch và vận hành. AI & nhật ký vườn giúp giữ hồ sơ và đối chiếu gợi ý. Kiểm tra mất mạng, mất điện và cách dừng trước khi giao hệ cho người khác. Đánh giá hiệu quả bằng dữ liệu của chính khu vườn, không dùng một tỷ lệ tiết kiệm chung.",
    "deepContentEn": "### Begin with a task\n\nIdentify the work that needs help: watering, heat monitoring or care records. Pilot one pot group and document plants, medium, water supply and exposure. Sensors, solar panels and cameras need not be bought together. Each device should answer a question that can be checked in the garden.\n\n### Separate measurement, decisions and delivery\n\nA probe reports local conditions, a controller applies configured rules, and pumps and plumbing determine actual delivery. A phone reading, a pump command and water at roots are different observations. Use exact model documentation, measure flow and verify probes before automation. No moisture percentage suits every medium.\n\n### Include power and maintenance\n\nList loads, runtimes, losses, protection, cables and replacement supplies. Do not size batteries from chip sleep current alone or assume a small panel always suffices during rain. The page calculator supports planning; it is not an approved electrical design. Real prices need dated, complete quotations; this guide makes no fixed low-cost promise.\n\n### Navigate by practical need\n\nAutomatic watering covers schedules and delivery. Sensors & IoT covers verification and fallback behavior. Light & microclimate covers canopy surveys; smart hydroponics covers solution monitoring and operation. AI & garden records covers documentation and checking suggestions. Test network and power loss and stopping procedures before handover. Evaluate your own records rather than adopting a universal savings percentage.",
    "faqsVi": [
      {
        "question": "Có sẵn firmware được kiểm chứng trong bài không?",
        "answer": "Không. Đây là lộ trình lựa chọn và kiểm tra; không tuyên bố có bộ mã hoàn chỉnh đã nghiệm thu cho mọi cấu hình."
      },
      {
        "question": "Có thể để hệ chạy khi đi vắng ngay không?",
        "answer": "Cần thử trong điều kiện thực, có giới hạn và người có thể xử lý sự cố. Không có cam kết vườn tự duy trì trong một số ngày cố định."
      }
    ],
    "faqsEn": [
      {
        "question": "Does this guide supply validated firmware?",
        "answer": "No. It is a selection and verification roadmap, not a claim of fully validated firmware for every setup."
      },
      {
        "question": "Can I immediately leave the system unattended?",
        "answer": "Test actual conditions with operating limits and a responder. There is no guaranteed fixed number of unattended days."
      }
    ],
    "urbanSafetyNoticeVi": "Dùng thiết bị đúng định mức và bảo vệ khỏi nước; phần điện lưới và đấu nối cố định cần người có chuyên môn. Không để đường tràn chảy sang căn hộ bên dưới.",
    "urbanSafetyNoticeEn": "Use correctly rated, protected equipment; mains power and fixed wiring require a qualified person. Keep overflow away from neighboring apartments.",
    "references": [
      {
        "title": "The Do-It-Yourself Guide to Backyard Drip Irrigation",
        "url": "https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation",
        "source": "Utah State University Extension",
        "publishedDate": "2025-06-19"
      },
      {
        "title": "Using Trend Values from Soil Moisture Sensors for Irrigation Decisions",
        "url": "https://extension.okstate.edu/fact-sheets/using-trend-values-from-soil-moisture-sensors-for-irrigation-decisions",
        "source": "Oklahoma State University Extension"
      }
    ],
    "relatedArticleSlugs": [
      "tuoi-nho-giot-chia-vung-do-luu-luong",
      "hieu-chuan-cam-bien-do-am-dat",
      "he-tuoi-du-phong-mat-wifi-can-bon"
    ],
    "interactiveEngineId": "smart-irrigation-solar"
  },
  {
    "id": "art-smart-sub1",
    "slug": "tu-che-cam-bien-do-am-dat-esp32",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "cam-bien-iot",
    "titleVi": "Tự làm bộ theo dõi độ ẩm đất với ESP32: đọc số thô và kiểm tra trước khi tưới",
    "titleEn": "DIY ESP32 soil-moisture monitoring: raw readings and checks before irrigation",
    "subtitleVi": "Chọn đúng board, đầu đo và tài liệu ADC",
    "subtitleEn": "Match the board, probe and ADC documentation",
    "excerptVi": "Kế hoạch thử bộ đọc độ ẩm dùng ESP32: đối chiếu đúng board, kiểm tra đầu vào, lưu số thô và xác minh trong giá thể trước khi thêm điều khiển tưới.",
    "excerptEn": "Plan an ESP32 moisture-monitor prototype: check the exact board, verify inputs, log raw readings and validate in the medium before adding irrigation control.",
    "readTimeMinutes": 6,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/tu-che-cam-bien-do-am-dat-esp32/cover.jpg",
    "coverImageAltVi": "Minh họa cảm biến độ ẩm đất nối với bộ điều khiển trong hộp bảo vệ và điện thoại bên chậu cây ban công.",
    "coverImageAltEn": "Illustration of a soil-moisture probe connected to a protected controller and a phone beside a balcony planter.",
    "coverImageCaptionVi": "Minh họa AI về theo dõi độ ẩm đất bằng cảm biến và điện thoại; không phải sơ đồ đấu nối hoặc ảnh thiết bị đã thử nghiệm.",
    "coverImageCaptionEn": "AI illustration of soil-moisture monitoring with a sensor and phone; not a wiring diagram or a photograph of tested equipment.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Hiệu chuẩn",
      "Độ ẩm đất",
      "Cảm biến dung kháng",
      "IoT"
    ],
    "directAnswerSnippetVi": "Xác định đúng board ESP32 và đầu đo, đối chiếu nguồn và giới hạn ADC trong tài liệu hãng, thử đọc số thô rồi kiểm tra phản ứng trong chậu. Chỉ thêm cảnh báo hoặc điều khiển bơm sau khi thử dữ liệu lỗi và mất kết nối; bài không cung cấp firmware đã nghiệm thu.",
    "directAnswerSnippetEn": "Identify the exact ESP32 board and probe, check supply and ADC limits in manufacturer documents, bench-test raw output and verify response in a pot. Add alerts or pump control only after testing invalid data and disconnection; this guide does not supply validated firmware.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Chỉ số tương đối",
          "labelEn": "Relative index",
          "value": "0–100",
          "noteVi": "Mốc do người dùng quy ước, không ghi thành % VWC khi chưa hiệu chuẩn.",
          "noteEn": "User-defined endpoints; do not label as % VWC without calibration."
        },
        {
          "labelVi": "Độ ẩm thể tích",
          "labelEn": "Volumetric water content",
          "value": "m³/m³",
          "noteVi": "Thể tích nước trên thể tích mẫu đất; phải có phương pháp đo phù hợp.",
          "noteEn": "Water volume per bulk sample volume; requires an appropriate measurement method."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Đọc tài liệu đúng board",
        "description": "Ghi model chip, sơ đồ chân và giới hạn đầu vào trước khi mua đầu đo."
      },
      {
        "step": 2,
        "title": "Thử trên bàn khô",
        "description": "Kiểm tra kết nối và tương thích điện, đọc số thô theo hướng dẫn hãng."
      },
      {
        "step": 3,
        "title": "Đối chiếu trong chậu",
        "description": "Ghi số và vị trí trong đúng giá thể qua chu kỳ khô–ướt."
      },
      {
        "step": 4,
        "title": "Bảo vệ và kiểm tra cảnh báo",
        "description": "Dùng hộp/cáp phù hợp, đánh dấu dữ liệu cũ và thử ngắt kết nối."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Read exact board documentation",
        "description": "Record chip model, pinout and input limits before selecting the probe."
      },
      {
        "step": 2,
        "title": "Bench-test dry",
        "description": "Verify connections and electrical compatibility and read raw values under manufacturer guidance."
      },
      {
        "step": 3,
        "title": "Check in the pot",
        "description": "Log output and location through wetting–drying cycles in the actual medium."
      },
      {
        "step": 4,
        "title": "Protect and test alerts",
        "description": "Use suitable enclosures/cables, flag stale data and test disconnection."
      }
    ],
    "deepContentVi": "### Một bộ theo dõi trước khi thành bộ tưới\n\nESP32 có thể dùng để đọc đầu đo và ghi dữ liệu, nhưng tên ESP32 bao gồm nhiều dòng chip và board khác nhau. Xác định đúng model, sơ đồ chân, giới hạn điện áp và nguồn cấp trong tài liệu chính hãng. Không sao chép chân GPIO của một board sang mọi biến thể. Bài này là kế hoạch lắp thử có kiểm tra, không cung cấp firmware đã thử nghiệm hay thời gian lắp bảo đảm.\n\n### Kiểm tra điện và phần đo riêng\n\nChọn đầu đo có đầu ra tương thích ADC và nguồn cấp của board. Chỉ cấp nguồn sau khi kiểm tra sơ đồ và kết nối; không cho điện áp vượt giới hạn chân. Với một số ESP32, việc dùng Wi-Fi ảnh hưởng tài nguyên ADC, nên phải đối chiếu tài liệu đúng chip. Thử đọc số thô trên bàn khô, quan sát dao động và chỉ đưa đầu cảm biến ra chậu khi phần kết nối được bảo vệ đúng mức.\n\n### Dữ liệu có tên và thời gian\n\nMỗi bản ghi cần mã đầu đo, thời điểm, giá trị thô và trạng thái. Kiểm tra số liệu khi tưới và khô dần trong đúng giá thể. Thang 0–100 tự quy đổi nên ghi là chỉ số tương đối nếu chưa có hiệu chuẩn định lượng. University of Arizona lưu ý bảo trì và đối chiếu thủ công; cảm biến dung kháng không được mặc định bền một số năm hoặc miễn nhiễm độ mặn.\n\n### Kết nối không thay kiểm tra\n\nNếu thêm cảnh báo điện thoại, thử mất mạng, dữ liệu quá hạn và cách giữ kín khóa truy cập. Không nhúng bí mật vào mã công khai. Trước khi nối bơm, cần giới hạn chạy và phép thử lỗi riêng; bộ đọc ẩm hoạt động không chứng minh hệ tưới đã an toàn. Chi phí phụ thuộc board, nguồn, hộp, cáp và dịch vụ sử dụng, không chỉ giá đầu đo.",
    "deepContentEn": "### Build a monitor before a controller\n\nESP32 can read probes and log data, but the family includes different chips and boards. Identify the exact model, pin map, voltage limits and power requirements in official documentation. Do not copy one board's GPIO assignment to every variant. This is a checked prototype plan, not tested firmware or a guaranteed build time.\n\n### Check power and measurement separately\n\nChoose a probe whose output and supply suit the board's ADC. Verify connections before powering up and never exceed input limits. Wi-Fi affects ADC resources on some ESP32 variants; consult the exact chip documentation. Read raw output on a dry bench, inspect variation and deploy only with suitably protected connections.\n\n### Name and timestamp the data\n\nRecord probe ID, timestamp, raw value and state. Check response through watering and drying in the actual medium. Label a rescaled 0–100 output as a relative index unless quantitative calibration supports other units. University of Arizona emphasizes maintenance and manual verification; capacitive probes do not have a universal guaranteed life or salinity immunity.\n\n### Connectivity does not replace verification\n\nFor phone alerts, test network loss and stale data and protect access keys. Keep secrets out of public code. Pump integration needs separate runtime limits and fault tests; a working monitor does not establish safe irrigation. Cost includes board, supply, enclosure, cables and services, not just the probe.",
    "faqsVi": [
      {
        "question": "GPIO 34 có đúng cho mọi ESP32?",
        "answer": "Không. Cần xem pinout và chức năng ADC của đúng biến thể chip và board."
      },
      {
        "question": "Có thể nối bơm ngay khi đọc được độ ẩm?",
        "answer": "Chưa đủ. Phải thiết kế tầng điều khiển, nguồn và bảo vệ phù hợp, rồi kiểm tra giới hạn và tình huống lỗi."
      }
    ],
    "faqsEn": [
      {
        "question": "Is GPIO 34 suitable for every ESP32?",
        "answer": "No. Consult ADC functions and pinout for the exact chip and board variant."
      },
      {
        "question": "Can I attach a pump as soon as readings work?",
        "answer": "That is insufficient. Design suitable control, power and protection, then test limits and failures."
      }
    ],
    "urbanSafetyNoticeVi": "Ngắt nguồn trước khi sửa cáp. Không dùng lò nấu thực phẩm để tự sấy mẫu đất nghi nhiễm hóa chất; hiệu chuẩn định lượng nên dùng quy trình và thiết bị phù hợp.",
    "urbanSafetyNoticeEn": "Disconnect before cable work. Do not dry potentially contaminated soil in food ovens; quantitative calibration needs suitable procedures and equipment.",
    "references": [
      {
        "title": "A Guide to Maintaining and Calibrating Field-Installed Soil and Plant Moisture Sensors",
        "url": "https://www.extension.arizona.edu/publication/guide-maintaining-and-calibrating-field-installed-soil-and-plant-moisture-sensors",
        "source": "University of Arizona Cooperative Extension"
      },
      {
        "title": "Using Trend Values from Soil Moisture Sensors for Irrigation Decisions",
        "url": "https://extension.okstate.edu/fact-sheets/using-trend-values-from-soil-moisture-sensors-for-irrigation-decisions",
        "source": "Oklahoma State University Extension"
      },
      {
        "title": "ESP-IDF Programming Guide — ADC",
        "url": "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/adc/index.html",
        "source": "Espressif Systems"
      }
    ],
    "relatedArticleSlugs": [
      "he-tuoi-du-phong-mat-wifi-can-bon",
      "tuoi-tu-dong-hen-gio-hay-cam-bien"
    ]
  },
  {
    "id": "art-smart-sub2",
    "slug": "den-led-quang-hop-full-spectrum-cho-can-ho",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "anh-sang-vi-khi-hau",
    "titleVi": "Chọn đèn trồng cây trong căn hộ: đọc thông số và kiểm tra tại tán",
    "titleEn": "Choose apartment grow lights: read specifications and verify at canopy level",
    "subtitleVi": "Xem phân bố PPFD, thời gian chiếu và chi phí điện",
    "subtitleEn": "Review PPFD distribution, photoperiod and electricity use",
    "excerptVi": "Chọn đèn theo cây, diện tích và ánh sáng tự nhiên; đọc bản đồ PPFD, bố trí khoảng treo và kiểm tra tại tán thay vì quyết định chỉ từ số watt.",
    "excerptEn": "Select lights for the crop, area and daylight; review PPFD maps, mounting distance and canopy measurements instead of relying on wattage alone.",
    "readTimeMinutes": 6,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/den-led-quang-hop-full-spectrum-cho-can-ho/cover.jpg",
    "coverImageAltVi": "Minh họa đèn LED trắng treo trên các khay rau non và chậu thảo mộc trong căn hộ.",
    "coverImageAltEn": "Illustration of a white LED grow light mounted above young vegetable trays and an indoor herb pot.",
    "coverImageCaptionVi": "Minh họa AI về bố trí đèn trồng cây trong căn hộ; hình ảnh không thể hiện kết quả đo PPFD hoặc DLI.",
    "coverImageCaptionEn": "AI illustration of an apartment grow-light setup; the image does not represent measured PPFD or DLI results.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Ánh sáng ban công",
      "PPFD",
      "DLI",
      "Đèn trồng cây"
    ],
    "directAnswerSnippetVi": "Ghi nhu cầu loài và giai đoạn cây, khảo sát ánh sáng tự nhiên rồi so bản đồ PPFD và điều kiện đo của đèn. Sau lắp, kiểm tra nhiều điểm tại tán, nhiệt và lịch chiếu. Không có một công suất, khoảng treo hoặc số giờ phù hợp cho mọi cấu hình.",
    "directAnswerSnippetEn": "Identify species and growth-stage requirements, survey daylight and compare fixture PPFD maps and test conditions. After installation, check several canopy points, heat and schedule. No single wattage, distance or duration suits every setup.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "PPFD",
          "labelEn": "PPFD",
          "value": "µmol/m²/s",
          "noteVi": "Cường độ photon tức thời tại mặt phẳng đo; không phải lượng cả ngày.",
          "noteEn": "Instantaneous photon density at the measurement plane, not a daily total."
        },
        {
          "labelVi": "DLI với đèn ổn định",
          "labelEn": "DLI under constant light",
          "value": "PPFD × giờ × 0.0036",
          "noteVi": "Ví dụ 150 × 12 × 0,0036 = 6,48 mol/m²/ngày; không phải mục tiêu chung.",
          "noteEn": "Example: 150 × 12 × 0.0036 = 6.48 mol/m²/day; not a universal target."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Khảo sát cây và nắng",
        "description": "Ghi loài, giai đoạn, diện tích và ánh sáng tại vị trí dự kiến."
      },
      {
        "step": 2,
        "title": "So thông số công bố",
        "description": "Đọc bản đồ PPFD, khoảng treo, công suất và điều kiện đo của đèn."
      },
      {
        "step": 3,
        "title": "Đo tại tán",
        "description": "Kiểm tra tâm và mép sau lắp bằng phương pháp phù hợp; lưu đơn vị."
      },
      {
        "step": 4,
        "title": "Theo dõi lịch và nhiệt",
        "description": "Điều chỉnh theo cây và mùa, ghi đáp ứng và điện thực dùng."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Survey crop and daylight",
        "description": "Record species, stage, area and light at the intended site."
      },
      {
        "step": 2,
        "title": "Compare published data",
        "description": "Review PPFD maps, mounting distance, power and test conditions."
      },
      {
        "step": 3,
        "title": "Measure at the canopy",
        "description": "Check center and edges using an appropriate method and retain units."
      },
      {
        "step": 4,
        "title": "Track schedule and heat",
        "description": "Adjust for crop and season, recording response and actual energy."
      }
    ],
    "deepContentVi": "### Xác định cây và diện tích cần chiếu\n\nGhi loài, giai đoạn cây, diện tích tán và ánh sáng tự nhiên trước khi chọn đèn. Không có một khoảng PPFD hoặc số giờ phù hợp cho mọi rau và thảo mộc. Tài liệu Purdue cho thấy ánh sáng gồm cường độ, thời gian và chất lượng phổ; cây không chỉ dùng duy nhất hai bước sóng xanh–đỏ. Màu đèn nhìn bằng mắt không xác nhận hiệu quả quang hợp.\n\n### Đọc bảng đo thay vì chỉ xem watt\n\nYêu cầu phân bố PPFD tại diện tích và khoảng treo được công bố, cùng công suất đầu vào và điều kiện thử. Công suất hoặc tên chip không tự cho biết ánh sáng ở mép khay. Đèn trắng có thể hỗ trợ trồng cây nếu lượng và phân bố phù hợp; không mặc định đèn sinh hoạt luôn vô dụng. Thiết bị cần thông số, độ bền và bảo vệ phù hợp môi trường sử dụng.\n\n### Lịch đèn cần tính ánh sáng tự nhiên\n\nVới PPFD đèn giữ ổn định, DLI từ đèn tính bằng PPFD nhân giờ nhân 0,0036. Ánh sáng tự nhiên thay đổi cần theo dõi theo ngày, không suy từ số giờ nắng duy nhất. Chọn photoperiod theo loài và giai đoạn; không giải thích rằng mọi cây đều hỏng nếu chiếu 24 giờ, cũng không tự khuyến nghị chiếu liên tục. Tăng ánh sáng cần xem đáp ứng cây và nhiệt.\n\n### Kiểm tra sau khi lắp\n\nĐo nhiều điểm tại tán với thiết bị phù hợp, ghi khoảng treo và lịch. Điều chỉnh bố trí để giảm chênh giữa tâm và mép, rồi đo lại. Theo dõi nhiệt và biểu hiện cây, ghi cả điện năng và công chăm. Khoảng cách treo phải theo đèn và yêu cầu cây, không có con số cố định áp cho mọi bộ đèn.",
    "deepContentEn": "### Define the crop and lit area\n\nRecord species, growth stage, canopy area and natural light before choosing a fixture. No PPFD range or daily duration suits every vegetable and herb. Purdue describes intensity, duration and spectral quality; plants do not use only two blue/red wavelengths. Visible lamp color does not establish photosynthetic performance.\n\n### Read measurement maps, not watts alone\n\nRequest PPFD distribution at stated area and mounting distance, input power and test conditions. Wattage or chip branding alone does not specify tray-edge light. White fixtures can support plants when delivery is appropriate; household lighting is not automatically useless. Equipment needs specifications, durability and protection suited to its environment.\n\n### Include daylight in the schedule\n\nFor constant fixture PPFD, DLI contribution equals PPFD × hours × 0.0036. Variable daylight requires daily observation rather than inference from one sun-duration figure. Choose photoperiod for species and stage; do not claim every plant is harmed by 24-hour light or automatically recommend continuous lighting. Consider plant response and heat when increasing light.\n\n### Verify after installation\n\nMeasure several canopy positions with suitable equipment, recording distance and schedule. Adjust layout to reduce center-to-edge differences and repeat measurements. Track heat, plant response, energy and labor. Follow fixture and crop requirements rather than a universal mounting distance.",
    "faqsVi": [
      {
        "question": "Có phải đèn trắng không trồng cây được?",
        "answer": "Không. Cần xét phổ, lượng photon đến tán, thời gian và nhu cầu cây, không kết luận chỉ từ màu nhìn thấy."
      },
      {
        "question": "Mọi cây đều cần cùng số giờ tối?",
        "answer": "Không. Phản ứng với quang chu kỳ khác theo loài và giai đoạn; dùng hướng dẫn phù hợp cây cụ thể."
      }
    ],
    "faqsEn": [
      {
        "question": "Are white lights unsuitable for growing?",
        "answer": "No. Assess spectrum, canopy photons, duration and crop requirements rather than visible color alone."
      },
      {
        "question": "Do all plants require the same dark period?",
        "answer": "No. Photoperiod responses vary by species and stage; use crop-specific guidance."
      }
    ],
    "urbanSafetyNoticeVi": "Cố định đèn chắc chắn, tuân thủ khoảng cách và định mức của hãng, bảo vệ dây khỏi nước và tránh chiếu chói vào căn hộ lân cận.",
    "urbanSafetyNoticeEn": "Secure fixtures, follow manufacturer clearances and ratings, protect wiring from water and avoid glare into neighboring homes.",
    "references": [
      {
        "title": "Measuring Daily Light Integral in a Greenhouse",
        "url": "https://ag.purdue.edu/department/hla/extension/extension-publications-library/ext-pubs/ho-238-w.html",
        "source": "Purdue Extension"
      }
    ],
    "relatedArticleSlugs": [
      "dat-cam-bien-nhiet-do-do-am-vuon",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-sub3",
    "slug": "nhan-dien-sau-benh-bang-ai-bac-si-cay",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "ai-nhat-ky-vuon",
    "titleVi": "AI hỗ trợ quan sát bệnh cây: đọc gợi ý và kiểm tra nguyên nhân",
    "titleEn": "AI-assisted plant health observation: interpret suggestions and check causes",
    "subtitleVi": "Giữ ảnh, lịch chăm và giới hạn của công cụ",
    "subtitleEn": "Keep images, care history and tool limitations together",
    "excerptVi": "Chuẩn bị ảnh toàn cây, hai mặt lá và bối cảnh chăm sóc; đọc gợi ý AI có giới hạn và biết khi nào cần hỏi người chuyên môn.",
    "excerptEn": "Prepare whole-plant and both-side leaf images with care history; interpret AI suggestions cautiously and know when to seek specialist assessment.",
    "readTimeMinutes": 6,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/nhan-dien-sau-benh-bang-ai-bac-si-cay/cover.jpg",
    "coverImageAltVi": "Minh họa điện thoại ghi hình lá cây có đốm vàng bên chậu cây, kính lúp và sổ ghi chép.",
    "coverImageAltEn": "Illustration of a phone framing a yellow-mottled leaf beside a potted plant, magnifying glass and notebook.",
    "coverImageCaptionVi": "Minh họa AI về ghi nhận triệu chứng lá để hỗ trợ đánh giá; không phải kết quả chẩn đoán bệnh cây.",
    "coverImageCaptionEn": "AI illustration of documenting leaf symptoms to support assessment; not a plant-disease diagnosis.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "AI cây trồng",
      "Ảnh triệu chứng",
      "Nhật ký cây",
      "Nhận diện bệnh"
    ],
    "directAnswerSnippetVi": "Chụp toàn cây và vị trí trồng, ảnh triệu chứng rõ nét ở hai mặt lá, thân hoặc rễ khi có thể quan sát mà không gây hại. Ghi loài, thời điểm bắt đầu, phân bố triệu chứng và lịch chăm. AI đưa gợi ý cần đối chiếu, không tự xác nhận tác nhân hay kê cách xử lý từ một ảnh.",
    "directAnswerSnippetEn": "Photograph the whole plant and setting, clear symptoms on both leaf surfaces, and stems or roots where visible without damage. Record species, onset, symptom distribution and care history. Treat AI output as suggestions to check, not confirmation of a cause or a treatment prescription from one image.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Bối cảnh quan sát",
          "labelEn": "Observation context",
          "value": "Toàn cây / Whole plant + cận cảnh / close-up",
          "noteVi": "Chụp thêm hai mặt lá và phân bố triệu chứng; không có số ảnh bảo đảm chẩn đoán.",
          "noteEn": "Include both leaf surfaces and symptom distribution; no image count guarantees diagnosis."
        },
        {
          "labelVi": "Mốc theo dõi",
          "labelEn": "Tracking fields",
          "value": "Ngày / Date + ID",
          "noteVi": "Giữ mã và vị trí chụp để so sánh diễn biến; đây là quy ước hồ sơ.",
          "noteEn": "Retain ID and camera position for follow-up; these are recordkeeping conventions."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Thu hồ sơ",
        "description": "Chụp toàn cây và hai mặt lá, ghi cây, ngày và lịch chăm."
      },
      {
        "step": 2,
        "title": "Xem phạm vi công cụ",
        "description": "Đọc loài và triệu chứng được hỗ trợ; lưu phiên bản và kết quả."
      },
      {
        "step": 3,
        "title": "Đối chiếu giả thuyết",
        "description": "Quan sát rễ khi có thể, giá thể và phân bố; ghi những điều chưa phân biệt được."
      },
      {
        "step": 4,
        "title": "Theo dõi và hỏi chuyên môn",
        "description": "Gửi hồ sơ khi cần, làm theo hướng dẫn lấy mẫu và ghi can thiệp."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Collect a record",
        "description": "Photograph the whole plant and both leaf surfaces; record species, date and care."
      },
      {
        "step": 2,
        "title": "Check tool scope",
        "description": "Check supported species and symptoms; save version and results."
      },
      {
        "step": 3,
        "title": "Compare hypotheses",
        "description": "Check accessible roots, medium and distribution; document unresolved distinctions."
      },
      {
        "step": 4,
        "title": "Follow up and consult",
        "description": "Share records when needed, follow sampling advice and document interventions."
      }
    ],
    "deepContentVi": "### Vai trò phù hợp của ảnh và AI\n\nẢnh có thể ghi triệu chứng và giúp sàng lọc khả năng, nhưng nhiều nguyên nhân tạo biểu hiện giống nhau. Ghi tên cây, lịch chăm và diễn biến cùng ảnh; so cây bị với cây bình thường trong cùng khu vực. Pl@ntNet mô tả kết quả nhận diện như gợi ý sơ bộ trong phạm vi hỗ trợ, không phải xác nhận tác nhân gây bệnh.\n\n### Không chuyển điểm số thành chẩn đoán\n\nTên mô hình, số ảnh huấn luyện và tỷ lệ chính xác phải có tài liệu kiểm định của đúng công cụ mới được công bố. Bài này không khẳng định kiến trúc, nơi chạy suy luận, tốc độ hay độ chính xác của công cụ Yêu Trồng Cây khi chưa có bằng chứng. Nếu giao diện hiển thị điểm số, không mặc định đó là xác suất cây thật sự mắc bệnh.\n\n### Kiểm tra trước can thiệp\n\nVàng lá có thể liên quan rễ, nước, dinh dưỡng hoặc tác nhân sinh học. Xem tuổi lá, phân bố, độ ẩm và lịch thay đổi gần đây; không kết luận chỉ từ một dấu hiệu. Hồ sơ Digital Crop Doc của University of Minnesota dùng ảnh kèm bối cảnh và có thể yêu cầu mẫu. Khi diễn biến nhanh hoặc khó phân biệt, hỏi người chuyên môn về bước kiểm tra tiếp theo.\n\n### Xử lý cần căn cứ riêng\n\nKhông lấy một gợi ý AI để tự kê thuốc. Sản phẩm sinh học cũng phải dùng đúng nhãn và điều kiện, không có cam kết an toàn tuyệt đối cho gia đình hoặc cây. Lưu việc đã làm, chụp lại và đối chiếu. Bài này hướng dẫn đọc kết quả hỗ trợ, không xác nhận tính năng điều trị hay kê đơn của một ứng dụng.",
    "deepContentEn": "### Use images and AI in the right role\n\nPhotos document symptoms and help screen possibilities, but different causes can look alike. Keep species, care history and progression with images; compare affected and normal plants in the same area. Pl@ntNet describes recognition as preliminary suggestions within supported scope, not confirmation of a pathogen.\n\n### Do not turn scores into diagnoses\n\nArchitecture, training counts and accuracy need validation for the actual tool before publication. This article makes no unverified claims about the YeuTrongCay tool's model, inference location, speed or accuracy. A displayed score is not automatically the probability that the plant truly has a disease.\n\n### Check before intervening\n\nYellowing can involve roots, water, nutrition or biological causes. Examine leaf age, distribution, medium moisture and recent changes; one sign is insufficient. University of Minnesota's Digital Crop Doc combines photos with context and may request samples. Seek specialist advice on the next check for rapid progression or unclear cases.\n\n### Treatment needs its own evidence\n\nDo not prescribe pesticides from an AI suggestion. Biological products also require correct label use and conditions; they are not absolutely safe for people or plants. Record interventions and repeat photos. This article explains supportive interpretation, not verified treatment or prescription features of an app.",
    "faqsVi": [
      {
        "question": "Một ảnh đủ xác nhận thiếu dinh dưỡng không?",
        "answer": "Không mặc định. Cần lịch chăm, môi trường rễ và có thể cần phân tích để phân biệt nguyên nhân."
      },
      {
        "question": "Thuốc sinh học luôn an toàn tuyệt đối?",
        "answer": "Không. Phải theo nhãn, đối tượng sử dụng và điều kiện an toàn của sản phẩm; không suy an toàn từ tên gọi."
      }
    ],
    "faqsEn": [
      {
        "question": "Can one photo confirm a nutrient deficiency?",
        "answer": "Not automatically. Care history, root conditions and sometimes analysis are needed to distinguish causes."
      },
      {
        "question": "Are biological treatments always completely safe?",
        "answer": "No. Follow product labels, permitted uses and safety conditions; the name does not establish safety."
      }
    ],
    "urbanSafetyNoticeVi": "Không ăn thử lá nghi bệnh để nhận diện, không tự pha thuốc từ kết quả AI. Loại thông tin cá nhân và vị trí không cần thiết trước khi tải ảnh lên dịch vụ.",
    "urbanSafetyNoticeEn": "Do not taste symptomatic leaves for identification or mix treatments from AI output. Remove unnecessary personal and location information before uploading.",
    "references": [
      {
        "title": "Diseases and pests identification",
        "url": "https://docs.plantnet.org/en/understand/diseases-and-pests-identifcation/",
        "source": "Pl@ntNet documentation"
      },
      {
        "title": "Digital Crop Doc",
        "url": "https://extension.umn.edu/agriculture/crop-production/digital-crop-doc",
        "source": "University of Minnesota Extension"
      }
    ],
    "relatedArticleSlugs": [
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach",
      "hieu-chuan-cam-bien-do-am-dat"
    ]
  }
]
];
