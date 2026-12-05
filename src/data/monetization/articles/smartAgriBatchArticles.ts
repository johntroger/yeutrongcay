import { ArticleFullContent } from '../types';

export const SMART_AGRI_BATCH_ARTICLES: ArticleFullContent[] = [
  {
    "id": "art-smart-tuoi-tu-dong-hen-gio-hay-cam-bien",
    "slug": "tuoi-tu-dong-hen-gio-hay-cam-bien",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "tuoi-tu-dong",
    "titleVi": "Tưới tự động cho ban công: chọn bộ hẹn giờ hay điều khiển bằng cảm biến?",
    "titleEn": "Automatic balcony watering: timer or soil-moisture control?",
    "subtitleVi": "Chọn theo nguồn nước, nhóm chậu và khả năng bảo trì",
    "subtitleEn": "Choose for your water supply, pot groups and maintenance capacity",
    "excerptVi": "So sánh tưới theo lịch và theo độ ẩm, kiểm tra điều kiện lắp đặt và lập bảng yêu cầu trước khi mua bộ điều khiển cho vườn nhỏ.",
    "excerptEn": "Compare scheduled and moisture-based irrigation, check installation constraints and prepare a requirements sheet before buying a small-garden controller.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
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
    "directAnswerSnippetVi": "Bộ hẹn giờ phù hợp khi các chậu có nhu cầu gần nhau và người chăm có thể chỉnh lịch theo thời tiết. Điều khiển bằng cảm biến cần đầu đo đại diện, kiểm tra số đọc và giới hạn thời gian bơm. Cả hai đều cần đường nước phù hợp, kiểm tra thoát nước và phương án xử lý sự cố; không có mức tiết kiệm chung cho mọi ban công.",
    "directAnswerSnippetEn": "A timer suits pots with similar requirements when someone can adjust schedules for weather. Moisture control needs representative probes, checked readings and pump runtime limits. Both require suitable plumbing, drainage checks and a failure plan; there is no universal water-saving percentage.",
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
        "title": "Lập sơ đồ vườn",
        "description": "Ghi từng nhóm chậu, nguồn cấp, vị trí thoát nước và khoảng cách đi ống."
      },
      {
        "step": 2,
        "title": "Đo nước đang dùng",
        "description": "Đong lượng nước cho nhóm thử và ghi điều kiện nắng, mưa để có dữ liệu đối chiếu."
      },
      {
        "step": 3,
        "title": "Đối chiếu bộ điều khiển",
        "description": "Kiểm tra áp đầu vào, loại nguồn điện, số vùng và hành vi khi mất kết nối trong hướng dẫn đúng model."
      },
      {
        "step": 4,
        "title": "Thử rồi mới mở rộng",
        "description": "Quan sát đất, lưu lượng, rò rỉ và thoát nước qua nhiều lần chạy; ghi lỗi và cách dừng hệ."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Map the garden",
        "description": "Record pot groups, water supply, drainage and tubing distances."
      },
      {
        "step": 2,
        "title": "Measure existing watering",
        "description": "Measure water for a pilot group and record sun and rain for comparison."
      },
      {
        "step": 3,
        "title": "Check controller specifications",
        "description": "Check inlet pressure, power, zones and disconnection behavior in the exact model manual."
      },
      {
        "step": 4,
        "title": "Pilot before expanding",
        "description": "Observe media, delivery, leaks and drainage across repeated runs; document faults and stopping procedures."
      }
    ],
    "deepContentVi": "### Bắt đầu từ nguồn nước và nhóm cây\n\nTrước khi chọn tính năng điện thoại, ghi nguồn cấp là vòi có áp hay bồn và bơm. Kiểm tra dải áp làm việc của van, đầu tưới và ống; một van dùng cho vòi nước không mặc nhiên chạy được với bồn đặt thấp. Với đường cấp sinh hoạt, cần phương án chống chảy ngược phù hợp hệ thống thực tế. Chia chậu theo loại giá thể, kích thước, cây và mức nắng, thay vì nối tất cả vào một lịch duy nhất.\n\n### Khi bộ hẹn giờ đủ dùng\n\nHẹn giờ thực hiện lịch đã đặt, không tự biết vùng rễ còn ướt hay khô. Ưu điểm là dễ kiểm tra, bàn giao và sửa lịch. Nó phù hợp với một nhóm chậu tương đối đồng nhất, có người quan sát để chỉnh khi mưa, thay mùa hoặc đổi cây. Trước khi tăng số phút, kiểm tra đầu tưới có tắc và nước có thoát khỏi đáy chậu hay không. Một ứng dụng đẹp không bù được đường ống phân phối không đều.\n\n### Khi nên thêm cảm biến\n\nCảm biến có thể bổ sung thông tin giữa các lần kiểm tra, nhưng một đầu đo chỉ phản ánh vùng quanh nó. Không dùng một chậu râm mát để quyết định cho cả dãy chậu nắng. Tài liệu OSU nhấn mạnh đọc xu hướng và đối chiếu thực tế; số phần trăm chưa được hiệu chuẩn không phải mệnh lệnh tưới. Hệ kết hợp có thể cho phép tưới trong khung giờ rồi bỏ qua khi chậu đại diện còn đủ ẩm, nếu bộ điều khiển hỗ trợ.\n\n### Bảng mua sắm và phép thử nghiệm thu\n\nGhi rõ số vùng, loại nguồn, yêu cầu áp, khả năng chạy khi mất mạng, trạng thái sau mất điện, giới hạn chạy và cách tưới thủ công. Yêu cầu hướng dẫn của đúng model, chi phí phụ kiện và điều kiện bảo hành. Thử trên nhóm chậu nhỏ qua các chu kỳ khô–ướt trước khi mở rộng. So sánh lượng nước đo được, thời gian kiểm tra và tình trạng cây trong điều kiện tương đồng; không gán mọi thay đổi cho bộ điều khiển. Đây là khung lựa chọn biên tập cho vườn nhỏ, không phải kết quả thử thiết bị.",
    "deepContentEn": "### Start with the supply and plant groups\n\nBefore considering phone features, identify a pressurized tap or a tank-and-pump supply. Check the operating pressure range of valves, emitters and tubing; a tap valve may not work from a low gravity tank. A domestic water connection needs backflow protection appropriate to the actual installation. Group pots by medium, size, crop and exposure instead of putting everything on one schedule.\n\n### When a timer is enough\n\nA timer follows a schedule; it does not know whether roots remain wet. Its benefits are straightforward checking, handover and adjustment. It can suit reasonably uniform pots when someone can revise the schedule after rain, seasonal changes or replanting. Before adding minutes, check for blocked emitters and drainage. A polished app cannot correct uneven delivery.\n\n### When sensing helps\n\nA probe adds information between inspections, but measures only its local surroundings. A shaded pot should not control a whole sunny row. OSU emphasizes trends and field checks; an uncalibrated percentage is not a watering command. Where supported, a combined controller can allow irrigation within a time window while skipping it when a representative pot remains moist.\n\n### Purchase requirements and acceptance checks\n\nList zones, supply type, pressure requirements, offline operation, restart behavior, runtime limits and manual watering access. Obtain instructions for the exact model, accessory costs and warranty terms. Start with a small pot group across wetting and drying cycles. Compare measured water use, checking time and plant condition under similar circumstances; do not attribute every change to the controller. This is an editorial decision framework for small gardens, not a product trial.",
    "faqsVi": [
      {
        "question": "Có cần Wi-Fi để tưới tự động không?",
        "answer": "Không phải hệ nào cũng cần. Chọn model lưu lịch hoặc xử lý tại chỗ nếu cần hoạt động khi mất mạng, rồi thử bằng cách ngắt kết nối."
      },
      {
        "question": "Cảm biến có chắc chắn giảm tiền nước không?",
        "answer": "Không. Kết quả phụ thuộc lịch cũ, rò rỉ, độ đại diện của đầu đo và chi phí bảo trì. Cần đo trước và sau trong điều kiện có thể so sánh."
      }
    ],
    "faqsEn": [
      {
        "question": "Does automatic watering require Wi-Fi?",
        "answer": "Not every system does. Select a model with local scheduling or control if offline operation matters, then test by disconnecting the network."
      },
      {
        "question": "Will a sensor definitely reduce water bills?",
        "answer": "No. Results depend on previous scheduling, leaks, probe representativeness and maintenance costs. Measure before and after under comparable conditions."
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
    ]
  },
  {
    "id": "art-smart-tuoi-nho-giot-chia-vung-do-luu-luong",
    "slug": "tuoi-nho-giot-chia-vung-do-luu-luong",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "tuoi-tu-dong",
    "titleVi": "Lắp tưới nhỏ giọt cho nhiều chậu: chia vùng, đo lưu lượng và thử trước khi đi vắng",
    "titleEn": "Drip irrigation for multiple pots: zoning, flow checks and pre-trip testing",
    "subtitleVi": "Đo nước tại đầu tưới thay vì suy từ số phút trên ứng dụng",
    "subtitleEn": "Measure emitter delivery instead of relying on app minutes",
    "excerptVi": "Cách nhóm chậu, kiểm tra áp và lọc, đong nước đầu–cuối tuyến và tìm nguyên nhân khi các chậu nhận lượng nước khác nhau.",
    "excerptEn": "Group pots, check pressure and filtration, collect delivery at different line positions and investigate unequal watering.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/tuoi-nho-giot-chia-vung-do-luu-luong/cover.webp",
    "coverImageAltVi": "Các cốc đong hứng nước từ đầu tưới nhỏ giọt giữa chậu cây ban công.",
    "coverImageAltEn": "Collection cups beneath drip emitters among balcony pots.",
    "coverImageCaptionVi": "Minh họa AI: Các cốc đong hứng nước từ đầu tưới nhỏ giọt giữa chậu cây ban công. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: Collection cups beneath drip emitters among balcony pots. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Tưới nhỏ giọt",
      "Lưu lượng",
      "Chia vùng tưới",
      "Bảo trì"
    ],
    "directAnswerSnippetVi": "Chia vùng theo nhu cầu cây và giá thể, chọn đầu tưới tương thích áp nguồn rồi đong lượng nước trong cùng thời gian ở đầu, giữa và cuối tuyến. Lưu lượng L/giờ bằng số mL thu được chia 1.000, chia thời gian đo tính bằng giờ. Kiểm tra lại sau khi sửa tắc, gập ống hoặc thay đổi số đầu tưới.",
    "directAnswerSnippetEn": "Zone by crop and medium, match emitters to supply pressure, then collect delivery for the same duration at the beginning, middle and end of a line. Flow in L/h is collected mL divided by 1,000 and by collection time in hours. Recheck after clearing blockages, kinks or changing emitter counts.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Quy đổi lưu lượng",
          "labelEn": "Flow conversion",
          "value": "120 mL / 6 min = 1.2 L/h",
          "noteVi": "Ví dụ tính toán giả định, không phải lưu lượng đã thử.",
          "noteEn": "Hypothetical calculation, not a tested flow."
        },
        {
          "labelVi": "Nước một chu kỳ",
          "labelEn": "Water per cycle",
          "value": "1.2 L/h × 0.25 h = 0.30 L",
          "noteVi": "Ví dụ chạy 15 phút; không phải liều tưới khuyến nghị.",
          "noteEn": "Example for a 15-minute run; not a watering recommendation."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Chia vùng và đánh mã",
        "description": "Ghi chậu, cây, giá thể, nắng và vùng điều khiển trên một sơ đồ đơn giản."
      },
      {
        "step": 2,
        "title": "Kiểm tra thông số tuyến",
        "description": "Đối chiếu áp, lọc, đường kính, số đầu và chiều dài với hướng dẫn hãng."
      },
      {
        "step": 3,
        "title": "Đong cùng thời gian",
        "description": "Hứng đầu–giữa–cuối tuyến, ghi mL và phút; đổi sang L/giờ trước khi so sánh."
      },
      {
        "step": 4,
        "title": "Sửa nguyên nhân và thử lại",
        "description": "Vệ sinh lọc, xả tuyến, xử lý gập/rò; đo lại và kiểm tra độ ẩm bầu trước khi chốt lịch."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Zone and label",
        "description": "Record pots, plants, medium, exposure and controller zones on a simple map."
      },
      {
        "step": 2,
        "title": "Check line specifications",
        "description": "Match pressure, filtration, diameter, outlet count and length to manufacturer guidance."
      },
      {
        "step": 3,
        "title": "Collect for equal durations",
        "description": "Collect at the start, middle and end; record mL and minutes and convert to L/h."
      },
      {
        "step": 4,
        "title": "Correct causes and repeat",
        "description": "Clean filters, flush lines and fix kinks/leaks; repeat measurements and inspect root-zone moisture before setting schedules."
      }
    ],
    "deepContentVi": "### Chia vùng trước khi kéo ống\n\nMột hàng rau lá trong thùng lớn và vài chậu hương thảo nhỏ không mặc nhiên dùng cùng lịch. Vẽ sơ đồ, đánh mã chậu rồi nhóm theo nhu cầu nước, khả năng giữ nước của giá thể và nắng gió. Nếu nhu cầu khác nhau rõ, tách vùng có lịch riêng. Điều chỉnh đầu nhỏ giọt trong một vùng vẫn phải đo lại, vì mở thêm đầu có thể thay đổi phân phối.\n\n### Ghép đúng nguồn, lọc và đầu tưới\n\nUSU mô tả vai trò của lọc và điều áp trong hệ nhỏ giọt. Dùng dải áp, chiều dài tuyến và số đầu cho phép của nhà sản xuất, không suy thông số từ màu ống hoặc hình quảng cáo. Đầu bù áp cũng có dải áp hoạt động; không phải đầu nào cũng phù hợp bồn trọng lực. Kiểm tra nguồn nước, vệ sinh lọc và bố trí điểm xả cuối tuyến. Đường cấp sinh hoạt cần chống chảy ngược theo yêu cầu của hệ thực tế.\n\n### Một phép đo dễ lặp lại\n\nĐặt cốc có vạch dưới các đầu đại diện, cho hệ ổn định rồi hứng cùng thời gian. Ghi mã đầu, thời gian, thể tích và tình trạng bồn. Ví dụ giả định: 120 mL trong 6 phút tương đương 1,2 L/giờ; chạy 15 phút cho khoảng 0,30 L nếu lưu lượng giữ ổn định. Đây chỉ là phép quy đổi. Liều tưới còn phụ thuộc chậu, cây và mức ẩm trước tưới. Nếu chênh lớn, tìm tắc, gập, rò, độ cao và áp trước khi tăng lịch cả vùng.\n\n### Nghiệm thu khi vẫn còn người ở nhà\n\nQuan sát vùng ướt quanh rễ và nước thoát đáy sau mỗi lần thử. Nước có thể đi thành dòng ưu tiên qua giá thể khô, nên thấy nước chảy ra chưa chứng minh cả bầu đã ẩm. Kiểm tra thêm vị trí đầu tưới và khả năng thấm. Thử dừng hệ, khởi động lại, bồn gần cạn và đường tràn ở điều kiện kiểm soát. Không tháo đầu tưới khi còn áp. Lưu ảnh bố trí, số đo và ngày vệ sinh; trước chuyến đi cần một người có thể kiểm tra nếu xảy ra lỗi.",
    "deepContentEn": "### Zone before laying tubing\n\nA large leafy-green container and small rosemary pots do not automatically share a schedule. Map and identify pots, grouping by water requirements, medium water retention and exposure. Separate clearly different requirements into independently scheduled zones. Adjustable emitters still require measurements because adding outlets can change distribution.\n\n### Match the supply, filter and emitters\n\nUSU explains filtration and pressure regulation in drip systems. Use the manufacturer's pressure range, line length and outlet limits instead of inferring specifications from tubing color or advertising. Pressure-compensating emitters also have operating ranges and may not suit gravity tanks. Inspect the water source, clean filters and provide line-flushing access. Domestic supplies require backflow protection appropriate to the installation.\n\n### Make the collection test repeatable\n\nPlace graduated cups under representative outlets, let flow settle, then collect for equal durations. Record outlet ID, time, volume and tank condition. Hypothetically, 120 mL in 6 minutes is 1.2 L/h; a 15-minute run delivers about 0.30 L if flow stays constant. This is arithmetic, not a crop recommendation. Dose depends on pot, plant and initial moisture. Investigate blockages, kinks, leaks, elevation and pressure before increasing an entire zone's runtime.\n\n### Commission while someone is home\n\nObserve root-zone wetting and bottom drainage after each trial. Water may channel through dry medium, so runoff alone does not prove uniform wetting. Check outlet placement and infiltration. Under controlled conditions, test stopping, restarting, low tank level and overflow routing. Depressurize before removing outlets. Save layout photos, readings and cleaning dates; arrange a person who can inspect failures before a trip.",
    "faqsVi": [
      {
        "question": "Đầu tưới ghi 2 L/giờ có luôn ra đúng 2 L không?",
        "answer": "Không. Cần xem điều kiện áp công bố, chất lượng nước và tình trạng đầu. Đo tại chỗ là cách kiểm tra lượng nước hệ thực nhận."
      },
      {
        "question": "Có nên tăng thời gian khi cuối tuyến thiếu nước?",
        "answer": "Trước hết kiểm tra áp, gập ống và tắc. Tăng toàn vùng có thể làm chậu đầu tuyến quá ướt; có thể cần rút ngắn hoặc tách tuyến."
      }
    ],
    "faqsEn": [
      {
        "question": "Does a 2 L/h emitter always deliver exactly 2 L/h?",
        "answer": "No. Check the stated pressure conditions, water quality and emitter condition. On-site collection checks actual delivery."
      },
      {
        "question": "Should I increase runtime when the line end is dry?",
        "answer": "First check pressure, kinks and blockages. Extending the whole zone can overwater upstream pots; shortening or splitting lines may be needed."
      }
    ],
    "urbanSafetyNoticeVi": "Cố định ống tránh vấp, kiểm tra nước tràn và giảm áp trước bảo trì. Không đấu trực tiếp bơm điện lưới trong khu vực ướt.",
    "urbanSafetyNoticeEn": "Secure tubing against trip hazards, manage overflow and depressurize before maintenance. Do not wire mains pumps directly in wet areas.",
    "references": [
      {
        "title": "The Do-It-Yourself Guide to Backyard Drip Irrigation",
        "url": "https://extension.usu.edu/yardandgarden/research/the-do-it-yourself-guide-to-backyard-drip-irrigation",
        "source": "Utah State University Extension",
        "publishedDate": "2025-06-19"
      }
    ],
    "relatedArticleSlugs": [
      "tuoi-tu-dong-hen-gio-hay-cam-bien",
      "he-tuoi-du-phong-mat-wifi-can-bon"
    ]
  },
  {
    "id": "art-smart-hieu-chuan-cam-bien-do-am-dat",
    "slug": "hieu-chuan-cam-bien-do-am-dat",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "cam-bien-iot",
    "titleVi": "Hiệu chuẩn cảm biến độ ẩm đất: vì sao con số 30% chưa đủ để quyết định tưới?",
    "titleEn": "Soil-moisture calibration: why a 30% reading is not enough to trigger irrigation",
    "subtitleVi": "Phân biệt chỉ số tương đối, độ ẩm thể tích và ngưỡng vận hành",
    "subtitleEn": "Distinguish relative indices, volumetric water content and operating thresholds",
    "excerptVi": "Kiểm tra đầu đo trong đúng giá thể, đặt ở vùng rễ đại diện và đối chiếu chu kỳ khô–ướt trước khi giao quyền điều khiển bơm.",
    "excerptEn": "Check probes in the actual medium, select representative root-zone positions and compare wetting–drying cycles before enabling pump control.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/hieu-chuan-cam-bien-do-am-dat/cover.webp",
    "coverImageAltVi": "Đầu đo độ ẩm cạnh hai chậu giá thể khô và ẩm cùng sổ ghi chép.",
    "coverImageAltEn": "A moisture probe beside dry and moist media pots and a notebook.",
    "coverImageCaptionVi": "Minh họa AI: Đầu đo độ ẩm cạnh hai chậu giá thể khô và ẩm cùng sổ ghi chép. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A moisture probe beside dry and moist media pots and a notebook. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Hiệu chuẩn",
      "Độ ẩm đất",
      "Cảm biến dung kháng",
      "IoT"
    ],
    "directAnswerSnippetVi": "Hai mốc khô–ướt có thể tạo thang chỉ số tương đối nhưng không tự biến cảm biến thành máy đo phần trăm nước thể tích. Ghi số thô, loại giá thể, vị trí và diễn biến sau tưới; đối chiếu thủ công trước khi đặt ngưỡng. Hiệu chuẩn định lượng cần mẫu tham chiếu và phương pháp phù hợp loại cảm biến.",
    "directAnswerSnippetEn": "Two dry–wet endpoints can create a relative index but do not automatically produce volumetric water content. Record raw output, medium, position and post-irrigation behavior; verify manually before setting thresholds. Quantitative calibration needs reference samples and a method suited to the sensor.",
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
        "title": "Xác định đầu ra",
        "description": "Ghi model, đơn vị, nguồn cấp và hướng dẫn hiệu chuẩn; lưu số thô trước khi đổi thang."
      },
      {
        "step": 2,
        "title": "Cố định vị trí đại diện",
        "description": "Đặt đầu đo trong vùng rễ, tiếp xúc đều với giá thể, ghi ảnh và độ sâu phù hợp chậu."
      },
      {
        "step": 3,
        "title": "Ghi chu kỳ khô–ướt",
        "description": "Đối chiếu số đọc sau tưới và khi khô dần với kiểm tra thủ công; đánh dấu lần thay phân hoặc di chuyển."
      },
      {
        "step": 4,
        "title": "Chạy thử có giới hạn",
        "description": "Cài ngưỡng thử có vùng trễ và thời gian tối đa; kiểm tra phản ứng khi đầu đo không trả dữ liệu."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Identify the output",
        "description": "Record model, units, power and calibration instructions; retain raw output before rescaling."
      },
      {
        "step": 2,
        "title": "Fix a representative position",
        "description": "Place the probe in the root zone with good contact; document depth and location for that pot."
      },
      {
        "step": 3,
        "title": "Log wetting–drying cycles",
        "description": "Compare post-watering and drying readings with manual checks; mark fertilizer changes and movement."
      },
      {
        "step": 4,
        "title": "Run bounded trials",
        "description": "Trial thresholds with hysteresis and maximum runtime; check behavior when the probe stops reporting."
      }
    ],
    "deepContentVi": "### Con số hiển thị thuộc thang nào?\n\nMột mạch đọc điện áp rồi đổi tuyến tính thành 0–100 có thể tạo biểu đồ hữu ích, nhưng ký hiệu phần trăm dễ gây hiểu nhầm. Độ ẩm thể tích là tỷ lệ thể tích nước trong thể tích mẫu. Chỉ số dựa trên hai đầu mút đo trong không khí và nước không tự đại diện cho đại lượng này trong đất. Trước tiên xem tài liệu model: đầu ra là điện áp, số ADC, sức căng nước hay độ ẩm đã được hiệu chuẩn?\n\n### Kiểm tra trong đúng môi trường sử dụng\n\nUniversity of Arizona lưu ý loại đất, độ mặn và nhiệt độ có thể ảnh hưởng số đo; đầu dò còn bị dịch chuyển, hư cáp và trôi theo thời gian. Với vườn chậu, dùng đúng giá thể và mật độ nén đang trồng. Đặt đầu đo tiếp xúc tốt ở vùng rễ đại diện, tránh khoảng rỗng và vị trí luôn nhận tia nước trực tiếp. Ghi vị trí để lần sau không so sánh hai hoàn cảnh khác nhau. Không nhúng phần điện tử hoặc đầu cáp nếu thiết bị không cho phép.\n\n### Từ kiểm tra tương đối đến hiệu chuẩn định lượng\n\nĐể theo dõi xu hướng, ghi số thô sau tưới và thoát nước, rồi theo dõi khi chậu khô dần cùng quan sát thủ công. Không cố làm cây héo để lấy mốc. Muốn báo % VWC đáng tin cần quy trình tham chiếu, chẳng hạn đo mẫu đất với khối lượng và thể tích đã biết theo phương pháp chuyên môn; sấy mẫu có yêu cầu thiết bị và an toàn riêng. Bài này không thay thế phép hiệu chuẩn phòng thí nghiệm và không cung cấp đường cong chung cho mọi giá thể.\n\n### Đặt ngưỡng vận hành có kiểm soát\n\nChỉ cho tự tưới sau khi xác nhận số đọc thay đổi phù hợp thực tế qua nhiều chu kỳ. Ngưỡng bật và ngưỡng dừng cần tách nhau để tránh đóng ngắt liên tục; đồng thời có giới hạn thời gian và xử lý số đọc lỗi. Mọi ngưỡng là cấu hình thử tại chỗ, cần kiểm tra lại khi đổi giá thể, chậu, đầu đo hoặc vị trí. Một số đo ổn định bất thường trong khi chậu khô dần có thể là lỗi, không phải bằng chứng cây đủ nước.",
    "deepContentEn": "### Identify the scale first\n\nConverting a voltage linearly to 0–100 can produce a useful graph, but a percent sign may mislead. Volumetric water content is water volume divided by bulk sample volume. Endpoints measured in air and water do not automatically represent that quantity in soil. Check whether the model outputs voltage, ADC counts, water tension or calibrated moisture.\n\n### Check the actual growing environment\n\nUniversity of Arizona notes that soil type, salinity and temperature affect readings; displaced probes, damaged cables and drift also matter. In containers, use the actual medium and packing density. Ensure contact in a representative root-zone location, avoiding voids and the direct emitter stream. Document position so later comparisons use equivalent conditions. Do not immerse electronics or cable connections unless the manufacturer permits it.\n\n### Relative checks versus quantitative calibration\n\nFor trends, record raw readings after watering and drainage, then follow drying alongside manual observations. Do not force a plant to wilt for an endpoint. Credible % VWC requires a reference protocol, such as professionally measuring samples of known mass and volume; drying samples has equipment and safety requirements. This article does not replace laboratory calibration or supply a universal curve for potting media.\n\n### Set controlled operating thresholds\n\nEnable irrigation only after repeated cycles show that readings track actual conditions. Separate start and stop thresholds to avoid rapid switching, and add runtime limits and invalid-reading handling. Thresholds are site trial settings and need reassessment after changing medium, pot, probe or location. A suspiciously constant signal while the pot dries may indicate failure rather than adequate moisture.",
    "faqsVi": [
      {
        "question": "Tôi có thể dùng cùng ngưỡng cho xơ dừa và đất trộn không?",
        "answer": "Không nên mặc định. Cấu trúc và khả năng giữ nước khác nhau; cần kiểm tra lại số đọc và nhu cầu cây trong từng hỗn hợp."
      },
      {
        "question": "Cảm biến dung kháng có miễn nhiễm độ mặn không?",
        "answer": "Không nên coi là miễn nhiễm. Mức ảnh hưởng tùy thiết kế và môi trường; xem thông số đúng model và kiểm tra sau thay đổi dinh dưỡng."
      }
    ],
    "faqsEn": [
      {
        "question": "Can coco coir and soil mix share one threshold?",
        "answer": "Do not assume so. Structure and water retention differ; recheck readings and crop needs in each mix."
      },
      {
        "question": "Are capacitive probes immune to salinity?",
        "answer": "Do not assume immunity. Effects depend on design and medium; consult exact model specifications and check after nutrient changes."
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
      }
    ],
    "relatedArticleSlugs": [
      "tu-che-cam-bien-do-am-dat-esp32",
      "he-tuoi-du-phong-mat-wifi-can-bon",
      "tuoi-tu-dong-hen-gio-hay-cam-bien"
    ]
  },
  {
    "id": "art-smart-he-tuoi-du-phong-mat-wifi-can-bon",
    "slug": "he-tuoi-du-phong-mat-wifi-can-bon",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "cam-bien-iot",
    "titleVi": "Mất Wi-Fi, cạn bồn, cảm biến lỗi: thiết kế hệ tưới có cơ chế dự phòng",
    "titleEn": "Wi-Fi loss, empty tanks and faulty probes: planning irrigation fallback behavior",
    "subtitleVi": "Giới hạn bơm, kiểm tra tại chỗ và bàn giao xử lý sự cố",
    "subtitleEn": "Bound pump operation, test locally and hand over fault response",
    "excerptVi": "Lập danh sách tình huống lỗi và phép thử cho hệ tưới nhỏ: mất mạng, số đo cũ, bồn thấp, khởi động lại và cảnh báo không đến nơi.",
    "excerptEn": "Build a fault checklist for small irrigation systems: network loss, stale readings, low water, restarts and undelivered alerts.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/he-tuoi-du-phong-mat-wifi-can-bon/cover.webp",
    "coverImageAltVi": "Bồn tưới nhỏ có phao mức, hộp điều khiển kín và điện thoại bên vườn chậu.",
    "coverImageAltEn": "A small irrigation tank with a level float, enclosed controller and nearby phone.",
    "coverImageCaptionVi": "Minh họa AI: Bồn tưới nhỏ có phao mức, hộp điều khiển kín và điện thoại bên vườn chậu. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A small irrigation tank with a level float, enclosed controller and nearby phone. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Tưới dự phòng",
      "Mất Wi-Fi",
      "Cạn bồn",
      "Cảnh báo IoT"
    ],
    "directAnswerSnippetVi": "Tách quyết định tưới tại chỗ khỏi việc gửi thông báo, nếu thiết bị hỗ trợ. Giới hạn mỗi lần bơm và tổng lượng tưới, phát hiện dữ liệu quá hạn, kiểm tra mức bồn và trạng thái sau mất điện. Cảm biến mức không chứng minh nước đang chảy; vẫn cần kiểm tra đầu ra và người xử lý khi hệ dừng.",
    "directAnswerSnippetEn": "Separate local irrigation decisions from notifications where supported. Limit each run and total watering, detect stale data, check tank level and test power-recovery behavior. A level probe does not prove flow; output checks and a person able to respond remain necessary.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Tuổi dữ liệu",
          "labelEn": "Data age",
          "value": "t(now) − t(sample)",
          "noteVi": "Đặt giới hạn theo chu kỳ lấy mẫu đã kiểm tra; không dùng số cũ như số mới.",
          "noteEn": "Set a limit for the verified sampling cycle; do not treat old data as current."
        },
        {
          "labelVi": "Ngân sách tưới",
          "labelEn": "Watering budget",
          "value": "L / day",
          "noteVi": "Giới hạn cấu hình từ lưu lượng đo và nhu cầu vùng; không có một giá trị chung.",
          "noteEn": "Configure from measured flow and zone requirements; no universal limit."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Lập bảng tình huống",
        "description": "Ghi mất mạng, mất điện, cạn bồn, tắc và số đo lỗi; quy định ai kiểm tra."
      },
      {
        "step": 2,
        "title": "Đặt giới hạn",
        "description": "Từ lưu lượng thực đo, đặt thời gian tối đa mỗi lần và ngân sách vùng; thử cách dừng."
      },
      {
        "step": 3,
        "title": "Mô phỏng an toàn",
        "description": "Thử đầu vào và kết nối theo hướng dẫn; không chạy khô bơm hoặc chập đầu đo."
      },
      {
        "step": 4,
        "title": "Bàn giao và thử lại",
        "description": "Lưu sơ đồ, cách khóa nước, nhật ký thử và số liên lạc; kiểm tra lại sau thay đổi."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Create a fault table",
        "description": "List network/power loss, low water, blockages and invalid readings; assign response."
      },
      {
        "step": 2,
        "title": "Set operating limits",
        "description": "Use measured flow to set per-run duration and zone budgets; test shutdown."
      },
      {
        "step": 3,
        "title": "Simulate safely",
        "description": "Test inputs and connectivity as instructed; do not dry-run pumps or short probes."
      },
      {
        "step": 4,
        "title": "Hand over and retest",
        "description": "Save diagrams, shutoff instructions, test logs and contacts; retest after changes."
      }
    ],
    "deepContentVi": "### Bắt đầu bằng bảng lỗi, không bằng ứng dụng\n\nLiệt kê từng sự cố, cách phát hiện, hành động an toàn và người xử lý. Ví dụ: dữ liệu độ ẩm không cập nhật thì đánh dấu quá hạn, dừng điều khiển dựa trên số đó và yêu cầu kiểm tra. Với một số cây, lịch dự phòng có giới hạn có thể thích hợp sau khi đã thử; với hệ khác, dừng và gọi người chăm tốt hơn. Đây là lựa chọn thiết kế cần thử tại chỗ, không phải bảo đảm tự chủ khi chủ nhà vắng mặt.\n\n### Mạng và điện là hai tình huống khác nhau\n\nMất Wi-Fi không đồng nghĩa mất nguồn. Nếu lịch và logic nằm trên bộ điều khiển, thiết bị có thể tiếp tục chạy, nhưng phải xác nhận trong tài liệu và thử thực tế. Sau mất điện, kiểm tra đồng hồ, lịch, trạng thái đầu ra và cách thiết bị khôi phục. Không cho bơm tự bật vô hạn khi khởi động. Không tính dự phòng pin chỉ từ dòng ngủ của chip: bơm, bộ chuyển nguồn, Wi-Fi và tổn hao đều tiêu thụ năng lượng.\n\n### Cạn bồn, tắc ống và đầu đo kẹt\n\nUniversity of Arizona mô tả nhiều nguyên nhân làm hệ đo mất tin cậy, gồm pin, cáp và kết nối. Phép thử biên tập cho vườn nhỏ nên bao gồm số đo đứng yên, mất gói dữ liệu, mức bồn thấp và chạy bơm không có dòng ra. Phao mức có thể ngăn chạy khi thiếu nước nếu được tích hợp đúng, nhưng không phát hiện mọi tắc nghẽn. Đầu ra đóng mặc định và giới hạn thời gian giảm một số rủi ro điều khiển; không thay thế bảo vệ điện hay cơ khí.\n\n### Thử lỗi có kiểm soát và bàn giao\n\nThử ngắt mạng, khởi động lại và mô phỏng mức thấp theo hướng dẫn, không thực sự chạy khô bơm để xem nó có hỏng không. Ghi mong đợi và kết quả từng phép thử. Cảnh báo cần có mã vùng, thời điểm, trạng thái và việc phải làm. Kiểm tra thông báo có đến điện thoại người nhận khi app đóng. Giữ sơ đồ khóa nước, cách tắt nguồn và phương án tưới tay ở nơi dễ tìm. Chạy lại các phép thử sau cập nhật firmware hoặc thay thiết bị.",
    "deepContentEn": "### Start with a fault table\n\nFor each failure, list detection, a safe response and a responsible person. For example, mark missing moisture updates as stale, stop using that reading for control and request inspection. A bounded backup schedule may suit some plants after testing; stopping and calling a caretaker may suit others. These are site-specific design choices, not guarantees of unattended autonomy.\n\n### Network failure differs from power failure\n\nWi-Fi loss does not necessarily remove power. A controller with local scheduling and logic may continue, but verify its documentation and test it. After a power interruption, check the clock, schedules, output state and recovery behavior. A restart must not leave a pump running indefinitely. Battery sizing cannot use chip sleep current alone: pumps, converters, Wi-Fi and losses also draw energy.\n\n### Low water, blockages and stuck readings\n\nUniversity of Arizona describes battery, cable and connection failures that undermine measurements. An editorial small-garden test plan should include frozen readings, missing messages, low water and a pump command without delivery. A correctly integrated float can inhibit low-water operation, but cannot detect every blockage. Default-off outputs and runtime limits reduce some control risks; they do not replace electrical or mechanical protection.\n\n### Test safely and hand over\n\nDisconnect the network, restart and simulate low-level inputs according to instructions; do not deliberately run a pump dry to see whether it fails. Record expected and actual results. Alerts need zone ID, timestamp, state and required action. Confirm delivery while the receiving app is closed. Keep shutoff, isolation and manual-watering instructions accessible. Repeat checks after firmware updates or equipment changes.",
    "faqsVi": [
      {
        "question": "Pin mặt trời có bảo đảm tưới suốt mùa mưa không?",
        "answer": "Không. Cần tính tải toàn hệ, năng lượng thu tại vị trí lắp, dung lượng sử dụng được và thời gian dự phòng; kiểm tra thực tế với cấu hình cụ thể."
      },
      {
        "question": "Tôi nhận tin nhắn nghĩa là bơm đã tưới đủ?",
        "answer": "Không. Tin nhắn có thể chỉ xác nhận lệnh. Muốn xác nhận cấp nước cần quan sát hoặc đo dòng, cùng kiểm tra nước đến từng chậu."
      }
    ],
    "faqsEn": [
      {
        "question": "Does solar power guarantee irrigation through the rainy season?",
        "answer": "No. Account for whole-system load, site energy yield, usable storage and required autonomy; verify the actual setup."
      },
      {
        "question": "Does a notification prove adequate watering?",
        "answer": "No. A message may confirm only a command. Delivery needs observation or flow measurement and checks at the pots."
      }
    ],
    "urbanSafetyNoticeVi": "Dùng thiết bị bảo vệ đúng định mức, hộp và đầu cáp phù hợp môi trường. Nguồn điện lưới, bộ sạc và pin cần lắp đúng hướng dẫn; không tự ghép pin khi thiếu chuyên môn.",
    "urbanSafetyNoticeEn": "Use correctly rated protection, enclosures and cable entries. Install mains supplies, chargers and batteries as instructed; avoid improvised battery assemblies without expertise.",
    "references": [
      {
        "title": "A Guide to Maintaining and Calibrating Field-Installed Soil and Plant Moisture Sensors",
        "url": "https://www.extension.arizona.edu/publication/guide-maintaining-and-calibrating-field-installed-soil-and-plant-moisture-sensors",
        "source": "University of Arizona Cooperative Extension"
      }
    ],
    "relatedArticleSlugs": [
      "hieu-chuan-cam-bien-do-am-dat",
      "tuoi-nho-giot-chia-vung-do-luu-luong",
      "theo-doi-bon-thuy-canh-canh-bao"
    ]
  },
  {
    "id": "art-smart-do-anh-sang-ban-cong-trong-mot-ngay",
    "slug": "do-anh-sang-ban-cong-trong-mot-ngay",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "anh-sang-vi-khi-hau",
    "titleVi": "Đo ánh sáng ban công trong một ngày: lập bản đồ đặt cây trước khi mua đèn",
    "titleEn": "Measure balcony light across a day: map plant positions before buying lights",
    "subtitleVi": "Ghi theo giờ và phân biệt lux, PPFD, DLI",
    "subtitleEn": "Log through the day and distinguish lux, PPFD and DLI",
    "excerptVi": "Khảo sát nắng và bóng đổ tại tán cây, nhận biết giới hạn của điện thoại và tính DLI trong ví dụ ánh sáng ổn định.",
    "excerptEn": "Survey sun and shade at canopy height, understand phone limitations and calculate DLI for a constant-light example.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/do-anh-sang-ban-cong-trong-mot-ngay/cover.webp",
    "coverImageAltVi": "Người dùng máy đo ánh sáng tại tán cây trên ban công có vùng nắng và râm.",
    "coverImageAltEn": "A person using a light meter at canopy height on a partly shaded balcony.",
    "coverImageCaptionVi": "Minh họa AI: Người dùng máy đo ánh sáng tại tán cây trên ban công có vùng nắng và râm. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A person using a light meter at canopy height on a partly shaded balcony. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Ánh sáng ban công",
      "PPFD",
      "DLI",
      "Đèn trồng cây"
    ],
    "directAnswerSnippetVi": "Đo tại vị trí tán cây ở nhiều thời điểm, ghi thiết bị, đơn vị, mây và bóng che. Lux phản ánh độ nhạy mắt người; PPFD đo mật độ photon trong dải quang hợp theo thời gian tức thời; DLI tích lũy theo ngày. Một lần đo giữa trưa không đủ để chọn công suất và lịch đèn.",
    "directAnswerSnippetEn": "Measure at canopy position at several times, recording device, units, clouds and shade. Lux is weighted for human vision; PPFD measures instantaneous photosynthetic photon flux density; DLI accumulates daily photons. A single midday measurement cannot determine lighting power and schedule.",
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
        "title": "Chọn điểm cố định",
        "description": "Đánh mã vị trí, giữ độ cao ngang tán và ghi thiết bị cùng đơn vị."
      },
      {
        "step": 2,
        "title": "Khảo sát theo giờ",
        "description": "Ghi buổi sáng, giữa ngày và chiều cùng bóng che, mây; tăng mật độ đo khi ánh sáng thay đổi nhanh."
      },
      {
        "step": 3,
        "title": "Tổng hợp có giới hạn",
        "description": "Phân biệt quan sát nắng với PPFD và DLI; ghi rõ đâu là số đo, đâu là ước tính."
      },
      {
        "step": 4,
        "title": "Thử bố trí trước mua thêm",
        "description": "Đổi vị trí chậu hoặc đèn, đo lại tại nhiều điểm và tính giờ điện thực dùng."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Choose fixed points",
        "description": "Label positions, keep canopy height and record the device and units."
      },
      {
        "step": 2,
        "title": "Survey through the day",
        "description": "Record morning, midday and afternoon with shade and clouds; sample more often when conditions change quickly."
      },
      {
        "step": 3,
        "title": "Summarize with limitations",
        "description": "Separate sun observations from PPFD and DLI; identify measurements versus estimates."
      },
      {
        "step": 4,
        "title": "Try positioning before expanding",
        "description": "Reposition pots or fixtures, remeasure several points and calculate actual operating hours."
      }
    ],
    "deepContentVi": "### Bản đồ ánh sáng bắt đầu ở tán cây\n\nChọn các vị trí dự định đặt chậu, ghi hướng, độ cao và vật cản. Đo tại mặt phẳng lá dự kiến thay vì trên lan can cao hơn hoặc trên sàn. Giữ hướng đầu đo nhất quán, tránh bóng người và ghi thời điểm. Quan sát cả lúc nắng di chuyển: một góc sáng lúc chụp ảnh có thể chỉ nhận nắng trong khoảng ngắn. Bản đồ của một ngày chưa đại diện cả mùa; cần khảo sát lại khi góc nắng thay đổi.\n\n### Không trộn ba đơn vị\n\nPurdue phân biệt độ sáng theo mắt người với photon dùng trong quang hợp và nhấn mạnh giới hạn của số đo tức thời. Lux không đổi sang PPFD bằng một hệ số chung cho mọi nguồn sáng. PPFD có đơn vị µmol/m²/s, DLI là mol/m²/ngày. Với ánh sáng cố định, DLI = PPFD × số giờ × 0,0036. Ví dụ giả định 150 µmol/m²/s trong 12 giờ cho 6,48 mol/m²/ngày; đây là lượng photon tính toán, không phải khuyến nghị cho mọi cây.\n\n### Điện thoại hữu ích đến đâu?\n\nĐiện thoại có thể giúp so sánh vị trí nếu dùng cùng máy và cùng cách đo, nhưng độ tin cậy phụ thuộc cảm biến, ứng dụng, hiệu chuẩn, bộ khuếch tán và loại nguồn sáng. Không biến số lux thành số PPFD rồi quảng bá là phép đo chuẩn nếu chưa kiểm tra phương pháp. Khi quyết định mua đèn giá trị lớn hoặc cần số định lượng, dùng máy PAR phù hợp và xem thông số sai số. Một bảng ghi tay với đơn vị rõ tốt hơn biểu đồ đẹp nhưng trộn đại lượng.\n\n### Chọn đèn sau khi hiểu phần thiếu\n\nTổng hợp thời gian bị che, vị trí yếu sáng và yêu cầu của loài/giai đoạn cây từ hướng dẫn phù hợp. Nếu lấy mẫu rời rạc, ghi DLI là ước tính và nêu khoảng thời gian đo; máy ghi liên tục tốt hơn cho ánh sáng biến động. Khi có đèn, đo nhiều điểm dưới tán để nhận ra vùng giữa sáng và mép tối. Công suất điện không tự cho biết PPFD tại lá. Điều chỉnh bố trí và đo lại trước khi tăng giờ, đồng thời tính điện và nhiệt bổ sung.",
    "deepContentEn": "### Begin at canopy height\n\nChoose prospective pot positions and record orientation, height and obstructions. Measure where leaves will be, rather than on a higher railing or the floor. Keep sensor orientation consistent, avoid casting your own shadow and record time. Observe moving sunlight: a bright photographic moment may represent only a short interval. One day is not a seasonal survey; repeat when sun angles change.\n\n### Keep three units separate\n\nPurdue distinguishes human-weighted brightness from photosynthetic photon measurements and explains the limits of instantaneous readings. There is no universal lux-to-PPFD factor for every light source. PPFD uses µmol/m²/s and DLI uses mol/m²/day. For constant illumination, DLI = PPFD × hours × 0.0036. A hypothetical 150 µmol/m²/s for 12 hours gives 6.48 mol/m²/day. This is calculated light delivery, not a universal crop recommendation.\n\n### What can a phone do?\n\nA phone can compare positions when the same device and method are used, but reliability depends on sensor, app, calibration, diffuser and light source. Do not present converted lux as a reference PPFD measurement without validating the method. For substantial lighting purchases or quantitative decisions, use a suitable PAR instrument and examine uncertainty. A handwritten log with correct units is better than an attractive graph mixing quantities.\n\n### Choose lighting after identifying the gap\n\nCombine shade duration and weak positions with species- and growth-stage guidance. If using discrete samples, label daily light as an estimate and state sampling intervals; continuous logging better captures variation. With a fixture installed, measure across the canopy to reveal bright centers and dark edges. Electrical wattage alone does not specify leaf-level PPFD. Reposition and remeasure before extending hours, accounting for electricity and added heat.",
    "faqsVi": [
      {
        "question": "Đo lux bằng điện thoại có vô dụng không?",
        "answer": "Không. Chúng có thể hỗ trợ so sánh tương đối, nhưng không mặc nhiên thay máy PAR hoặc phép đo đã hiệu chuẩn."
      },
      {
        "question": "Đèn nhiều watt luôn tốt hơn?",
        "answer": "Không. Cần xét phân bố ánh sáng, khoảng cách, hiệu suất, nhu cầu cây, nhiệt và số giờ chạy; đo tại tán là bước kiểm tra quan trọng."
      }
    ],
    "faqsEn": [
      {
        "question": "Are phone lux readings useless?",
        "answer": "No. They can help relative comparisons, but do not automatically replace a PAR meter or calibrated measurement."
      },
      {
        "question": "Are higher-wattage lights always better?",
        "answer": "No. Consider distribution, distance, efficacy, crop needs, heat and runtime; canopy measurements are an important check."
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
      "den-led-quang-hop-full-spectrum-cho-can-ho",
      "dat-cam-bien-nhiet-do-do-am-vuon",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-dat-cam-bien-nhiet-do-do-am-vuon",
    "slug": "dat-cam-bien-nhiet-do-do-am-vuon",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "anh-sang-vi-khi-hau",
    "titleVi": "Đặt cảm biến nhiệt độ, độ ẩm ở đâu để theo dõi vườn đúng hơn?",
    "titleEn": "Where to place temperature and humidity sensors for useful garden monitoring",
    "subtitleVi": "Đo không khí quanh cây, tránh nhầm với nhiệt tường và nắng chiếu đầu đo",
    "subtitleEn": "Measure air around plants without confusing it with wall heat or sun-heated probes",
    "excerptVi": "Chọn vị trí đại diện, che bức xạ nhưng vẫn thông gió và đọc biểu đồ ngày–đêm trước khi tự động bật quạt hay phun sương.",
    "excerptEn": "Choose representative positions, provide ventilated radiation shielding and review day–night patterns before automating fans or misting.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/dat-cam-bien-nhiet-do-do-am-vuon/cover.webp",
    "coverImageAltVi": "Chụp che bức xạ trắng có khe thông gió cạnh tán cây trong vườn nhỏ.",
    "coverImageAltEn": "A white ventilated radiation shield beside a small garden canopy.",
    "coverImageCaptionVi": "Minh họa AI: Chụp che bức xạ trắng có khe thông gió cạnh tán cây trong vườn nhỏ. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A white ventilated radiation shield beside a small garden canopy. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Vi khí hậu",
      "Nhiệt độ",
      "Độ ẩm không khí",
      "Vị trí cảm biến"
    ],
    "directAnswerSnippetVi": "Đặt đầu đo không khí gần tầng tán cần theo dõi, có che bức xạ và thông khí, tránh tường nóng, nắng chiếu trực tiếp và tia tưới. Ghi vị trí, độ cao và thời gian lấy mẫu. Đầu đo trong hộp kín không đại diện cho không khí quanh lá; nhiệt độ không khí cũng không phải nhiệt độ lá hay dung dịch.",
    "directAnswerSnippetEn": "Place air probes near the canopy of interest in ventilated radiation shielding, away from hot walls, direct sun and spray. Record position, height and sampling times. A sealed box does not represent air around leaves; air temperature also differs from leaf or solution temperature.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Nhiệt độ không khí",
          "labelEn": "Air temperature",
          "value": "°C",
          "noteVi": "Ghi cùng vị trí, che bức xạ và thời điểm; không thay cho nhiệt lá.",
          "noteEn": "Record location, shielding and time; not a substitute for leaf temperature."
        },
        {
          "labelVi": "Độ ẩm tương đối",
          "labelEn": "Relative humidity",
          "value": "% RH",
          "noteVi": "Phụ thuộc nhiệt độ; so sánh cùng nhiệt độ và bối cảnh đo.",
          "noteEn": "Temperature-dependent; interpret with temperature and measurement context."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Xác định vùng theo dõi",
        "description": "Ghi tầng kệ, tán cây và câu hỏi cần trả lời; chọn vị trí có thể giữ cố định."
      },
      {
        "step": 2,
        "title": "Che và thông khí",
        "description": "Dùng chụp phù hợp, tránh tường nóng và tia nước, để khe thông khí không bị lá che."
      },
      {
        "step": 3,
        "title": "Đối chiếu thiết bị",
        "description": "Đặt đầu đo tham chiếu cạnh nhau, chờ ổn định và ghi sai khác cùng thông số hãng."
      },
      {
        "step": 4,
        "title": "Ghi bối cảnh và đánh giá",
        "description": "Theo dõi ngày–đêm, đánh dấu tưới/mưa; thử một thay đổi rồi so sánh điều kiện tương đồng."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Define the monitored zone",
        "description": "Record shelf, canopy and monitoring question; choose a reproducible position."
      },
      {
        "step": 2,
        "title": "Shield and ventilate",
        "description": "Use suitable shielding away from hot walls and spray; keep vents clear of foliage."
      },
      {
        "step": 3,
        "title": "Compare instruments",
        "description": "Colocate a reference, allow stabilization and document differences against specifications."
      },
      {
        "step": 4,
        "title": "Log context and evaluate",
        "description": "Track day and night, mark watering/rain, change one factor and compare similar conditions."
      }
    ],
    "deepContentVi": "### Xác định câu hỏi trước vị trí\n\nNếu muốn biết cây trên kệ có bị nóng, đặt đầu đo đại diện cho tầng tán đó. Nếu muốn so sánh góc sát tường và mép ban công, cần hai vị trí được ghi rõ. Không lấy đầu đo ngoài nắng rồi gọi đó là nhiệt độ không khí toàn vườn. Tài liệu NSW đặt việc thu đúng thông tin trước điều khiển; con số từ vị trí sai có thể khiến quạt hoặc phun sương phản ứng sai mục đích.\n\n### Che nắng không có nghĩa bịt kín\n\nĐầu đo cần tránh bức xạ trực tiếp và trao đổi khí với môi trường. NWS nêu yêu cầu bố trí thiết bị khí tượng; ở vườn chậu, vận dụng nguyên tắc tránh nguồn nhiệt và che bức xạ, không coi một vị trí cạnh tán là trạm thời tiết chuẩn. Dùng chụp phù hợp đầu đo và môi trường, theo hướng dẫn hãng. Hộp điện kín bảo vệ bộ điều khiển có thể tích nhiệt, nên không nhốt đầu đo không khí trong cùng hộp rồi dùng số đó điều khiển cây.\n\n### Đọc chu kỳ thay vì hoảng vì một đỉnh\n\nGhi nhiệt độ và RH cùng thời điểm. Đánh dấu lúc tưới, mưa, mở cửa và di chuyển đầu đo để phân biệt tác động. Xem độ dài giai đoạn nóng, khả năng hạ nhiệt về đêm và sự khác nhau giữa vị trí. RH tăng khi nhiệt giảm không nhất thiết là nước vừa được thêm vào không khí. Khi nghi số đo sai, đặt thiết bị tham chiếu cạnh đầu đo trong cùng điều kiện, chờ ổn định theo hướng dẫn trước khi kết luận.\n\n### Tự động hóa sau khi có đường cơ sở\n\nTheo dõi trước và sau một thay đổi nhỏ như bố trí lại quạt. Đặt giới hạn và vùng trễ theo loài, giai đoạn cây và đặc tính thiết bị; bài này không đề xuất một ngưỡng nhiệt/RH cho mọi vườn. Dữ liệu quá hạn phải hiển thị rõ. Phun sương không tự động là giải pháp cho mọi góc nóng: còn cần xét nước đọng, thời gian lá ướt và ảnh hưởng đến nhà bên cạnh. Giữ thao tác tay và kiểm tra cây thực tế.",
    "deepContentEn": "### Choose a question before a position\n\nTo assess heat on a shelf, select a representative location near that canopy. To compare a wall-side corner with the balcony edge, document two positions. A sun-exposed probe cannot represent the whole garden's air temperature. NSW guidance places information gathering before control; poorly located readings can drive fans or misting for the wrong reason.\n\n### Shade without sealing\n\nAn air sensor needs protection from direct radiation while exchanging air with its surroundings. NWS describes meteorological siting; apply the principles of radiation shielding and avoiding heat sources without claiming that a canopy installation is a standard weather station. Use a shield suitable for the probe and environment, following manufacturer instructions. A sealed electrical enclosure can accumulate heat, so do not place the air probe inside the controller box and treat its readings as plant conditions.\n\n### Read cycles rather than one peak\n\nLog temperature and RH together. Mark watering, rain, open doors and sensor movement to interpret changes. Examine hot-period duration, nighttime cooling and differences between positions. RH rising as temperature falls does not necessarily mean additional water entered the air. If readings seem wrong, colocate a reference device under the same conditions and allow stabilization according to instructions before deciding.\n\n### Establish a baseline before automating\n\nObserve before and after a small change such as fan repositioning. Set bounds and hysteresis for the species, growth stage and equipment; this article does not prescribe universal temperature/RH thresholds. Make stale readings visible. Misting is not automatically the answer to every hot corner: standing water, leaf-wetness duration and neighbors also matter. Retain manual controls and direct plant checks.",
    "faqsVi": [
      {
        "question": "Có thể dùng cảm biến không khí để đo nhiệt bồn nước?",
        "answer": "Chỉ khi thiết bị được thiết kế và cho phép nhúng. Đầu đo không khí thông thường không thay đầu đo dung dịch."
      },
      {
        "question": "Có cần mọi chậu một đầu đo nhiệt độ không?",
        "answer": "Không nhất thiết. Bắt đầu với các vùng vi khí hậu khác nhau, so sánh và tăng điểm đo khi dữ liệu cho thấy khác biệt có ý nghĩa."
      }
    ],
    "faqsEn": [
      {
        "question": "Can an air sensor measure reservoir temperature?",
        "answer": "Only if designed and rated for immersion. An ordinary air sensor is not a substitute for a solution probe."
      },
      {
        "question": "Does every pot need a temperature probe?",
        "answer": "Not necessarily. Start with distinct microclimate zones, compare them and add points when readings reveal useful differences."
      }
    ],
    "urbanSafetyNoticeVi": "Giữ bộ nguồn và kết nối khô, cố định chụp chắc chắn. Không dùng số đo RH để kết luận cây không thể mắc bệnh hoặc rau đã an toàn thực phẩm.",
    "urbanSafetyNoticeEn": "Keep supplies and connections dry and secure shields. RH readings do not prove disease absence or food safety.",
    "references": [
      {
        "title": "Computer control systems, sensors and monitoring equipment in greenhouses",
        "url": "https://www.dpird.nsw.gov.au/agriculture/horticulture/greenhouse/structures-and-technology/computer-control",
        "source": "NSW Department of Primary Industries and Regional Development"
      },
      {
        "title": "Cooperative Weather Observer Program Siting Requirements",
        "url": "https://www.weather.gov/abq/coop_siting",
        "source": "US National Weather Service"
      }
    ],
    "relatedArticleSlugs": [
      "do-anh-sang-ban-cong-trong-mot-ngay",
      "theo-doi-bon-thuy-canh-canh-bao",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-but-ph-ec-thuy-canh-hieu-chuan",
    "slug": "but-ph-ec-thuy-canh-hieu-chuan",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "thuy-canh-thong-minh",
    "titleVi": "Bút pH và EC cho thủy canh tại nhà: chọn, hiệu chuẩn và bảo quản",
    "titleEn": "Home hydroponic pH and EC meters: selection, calibration and storage",
    "subtitleVi": "Hiểu đơn vị và chăm đầu đo trước khi chỉnh dinh dưỡng",
    "subtitleEn": "Understand units and maintain probes before adjusting nutrients",
    "excerptVi": "Phân biệt pH, EC và TDS; kiểm tra bằng dung dịch chuẩn, ghi nhiệt độ và bảo quản đúng loại điện cực để tránh quyết định từ số đọc sai.",
    "excerptEn": "Distinguish pH, EC and TDS; verify with standards, record temperature and store each probe correctly to avoid decisions based on bad readings.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/but-ph-ec-thuy-canh-hieu-chuan/cover.webp",
    "coverImageAltVi": "Hai bút đo đặt cạnh cốc dung dịch chuẩn trên bàn khô, phía sau là rau thủy canh.",
    "coverImageAltEn": "Two meters beside calibration cups on a dry bench with hydroponic greens behind.",
    "coverImageCaptionVi": "Minh họa AI: Hai bút đo đặt cạnh cốc dung dịch chuẩn trên bàn khô, phía sau là rau thủy canh. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: Two meters beside calibration cups on a dry bench with hydroponic greens behind. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "pH",
      "EC",
      "Thủy canh",
      "Hiệu chuẩn bút đo"
    ],
    "directAnswerSnippetVi": "Chọn bút có dải đo, độ chính xác và quy trình hiệu chuẩn được công bố. pH phản ánh tính axit–kiềm, EC phản ánh khả năng dẫn điện của tổng ion, không cho biết đủ từng nguyên tố. Dùng chuẩn phù hợp, tránh nhiễm chéo và bảo quản đầu pH theo hướng dẫn; không dùng một cách cất cho mọi đầu đo.",
    "directAnswerSnippetEn": "Choose a meter with published range, accuracy and calibration procedures. pH indicates acidity/alkalinity; EC reflects conductivity from dissolved ions, not the sufficiency of individual nutrients. Use suitable standards, prevent cross-contamination and store pH probes as instructed; different probe types need different care.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Đơn vị EC",
          "labelEn": "EC units",
          "value": "1 mS/cm = 1000 µS/cm",
          "noteVi": "Đổi đúng đơn vị trước khi so với hướng dẫn cây.",
          "noteEn": "Convert units before comparing with crop guidance."
        },
        {
          "labelVi": "TDS quy đổi",
          "labelEn": "Converted TDS",
          "value": "ppm ≈ EC × k",
          "noteVi": "Hệ số tùy thiết bị và đơn vị EC; ưu tiên ghi EC gốc, không trộn thang ppm.",
          "noteEn": "Factor and EC units depend on the instrument; retain native EC and do not mix ppm scales."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Chọn đúng thông số",
        "description": "Ghi dải, sai số, đơn vị, hệ số TDS và vật tư cần thay của model định mua."
      },
      {
        "step": 2,
        "title": "Chuẩn bị chuẩn riêng",
        "description": "Kiểm tra hạn và điều kiện bảo quản, dùng cốc sạch và không tái nhập dung dịch đã dùng."
      },
      {
        "step": 3,
        "title": "Hiệu chuẩn và xác minh",
        "description": "Làm theo hướng dẫn hãng, ghi kết quả kiểm tra và nhiệt độ trước khi đo bồn."
      },
      {
        "step": 4,
        "title": "Đo và cất đúng cách",
        "description": "Lấy mẫu đã trộn, chờ ổn định, rửa và bảo quản theo loại đầu đo; lưu nhật ký."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Select relevant specifications",
        "description": "Record range, accuracy, units, TDS factor and replacement supplies for the model."
      },
      {
        "step": 2,
        "title": "Prepare separate standards",
        "description": "Check expiry and storage, use clean cups and do not return used standards."
      },
      {
        "step": 3,
        "title": "Calibrate and verify",
        "description": "Follow manufacturer procedures, record verification and temperature before measuring the reservoir."
      },
      {
        "step": 4,
        "title": "Measure and store properly",
        "description": "Sample a mixed solution, allow stabilization, rinse and store for the probe type; keep a log."
      }
    ],
    "deepContentVi": "### Đừng mua theo số chữ số trên màn hình\n\nĐộ phân giải khác độ chính xác. Một bút hiển thị nhiều số lẻ chưa chắc đo sát chuẩn hơn. Kiểm tra dải, sai số công bố, nhiệt độ làm việc, khả năng thay đầu và chi phí dung dịch chuẩn. Bù nhiệt tự động cũng không sửa được điện cực bẩn hoặc chuẩn hết hạn. Nếu bút ghi TDS/ppm, tìm hệ số quy đổi của model; hai bút cùng nhúng có thể khác ppm vì dùng thang khác nhau.\n\n### pH và EC trả lời hai câu hỏi\n\nTài liệu OSU giải thích pH liên quan khả năng cung cấp dinh dưỡng và EC liên quan tổng muối hòa tan. EC không phân tích từng nguyên tố và không chứng minh dung dịch cân bằng. pH nước nguồn cũng không thay cho thông tin độ kiềm. Dùng khoảng mục tiêu phù hợp cây, giai đoạn và hướng dẫn dinh dưỡng; bài này không đưa một công thức chung cho mọi rau. Nước nguồn bất thường hoặc hệ sản xuất cần quyết định chính xác có thể cần xét nghiệm nước.\n\n### Hiệu chuẩn không làm bẩn chuẩn\n\nChuẩn bị cốc sạch riêng cho từng dung dịch, rót lượng đủ dùng và không đổ phần đã dùng lại chai. Theo trình tự, nhiệt độ và số điểm do hãng quy định. Rửa đầu đo giữa các mẫu theo hướng dẫn và chờ ổn định; giữ khoảng nhúng đúng, loại bọt khí bám theo cách được phép. Ghi ngày, loại chuẩn, hạn dùng và kết quả kiểm tra. Nếu không đạt kiểm tra sau hiệu chuẩn, tìm nguyên nhân thay vì liên tục chỉnh bồn theo con số đó.\n\n### Cất đầu đo theo đúng loại\n\nAtlas Scientific phân biệt chăm điện cực pH và độ dẫn. Điện cực pH thủy tinh thường cần dung dịch bảo quản phù hợp, không được chà bóng thủy tinh bằng vật mài; luôn ưu tiên hướng dẫn model. Không mặc định ngâm mọi đầu EC trong dung dịch dành cho pH. Trước khi chỉnh bồn, lấy mẫu đại diện sau khi trộn và xác minh số đọc. Điều chỉnh theo hướng dẫn phân bón, từng bước có kiểm tra, không đổ axit hoặc kiềm đậm đặc dựa vào một phép đo chưa xác nhận.",
    "deepContentEn": "### Display digits are not accuracy\n\nResolution differs from accuracy. Extra decimal places do not prove closer agreement with a standard. Check range, stated error, operating temperature, replaceable probes and calibration-solution costs. Automatic temperature compensation cannot correct dirty electrodes or expired standards. If a meter displays TDS/ppm, find its conversion factor; two meters can disagree in ppm because their scales differ.\n\n### pH and EC answer different questions\n\nOSU explains the relationship between pH and nutrient availability and between EC and dissolved salts. EC does not analyze individual elements or establish nutrient balance. Source-water pH also does not replace alkalinity information. Use targets suited to crop, stage and nutrient instructions; this article gives no universal recipe. Unusual source water or production decisions requiring precision may warrant laboratory analysis.\n\n### Calibrate without contaminating standards\n\nUse separate clean cups, pour only what is needed and never return used solution to its bottle. Follow the manufacturer's sequence, temperature requirements and calibration points. Rinse between samples as instructed, observe immersion depth, allow stabilization and remove bubbles only by permitted methods. Record date, standard, expiry and verification results. If verification fails, investigate rather than repeatedly adjusting the reservoir to an unreliable reading.\n\n### Store each probe correctly\n\nAtlas Scientific distinguishes pH and conductivity probe care. Glass pH electrodes commonly need suitable storage solution and must not be scrubbed with abrasives; exact model instructions take priority. Do not assume every EC probe should soak in pH storage fluid. Before reservoir adjustment, take a representative mixed sample and confirm readings. Follow nutrient instructions with incremental, checked changes; do not add concentrated acid or alkali based on one unverified measurement.",
    "faqsVi": [
      {
        "question": "EC trong khoảng mục tiêu nghĩa là đủ mọi chất?",
        "answer": "Không. EC là chỉ báo tổng độ dẫn của ion, không phải phép phân tích thành phần; cần xét công thức, nước nguồn và tình trạng cây."
      },
      {
        "question": "Có thể cất bút pH trong nước cất không?",
        "answer": "Với điện cực pH thủy tinh thông dụng, dùng dung dịch bảo quản đúng hướng dẫn hãng; nước rửa không mặc nhiên là dung dịch bảo quản."
      }
    ],
    "faqsEn": [
      {
        "question": "Does target EC mean every nutrient is sufficient?",
        "answer": "No. EC indicates total ionic conductivity, not composition; consider the recipe, source water and crop condition."
      },
      {
        "question": "Can I store a pH meter in distilled water?",
        "answer": "For common glass pH electrodes, use the manufacturer-specified storage solution; rinsing water is not automatically a storage medium."
      }
    ],
    "urbanSafetyNoticeVi": "Đeo bảo hộ theo nhãn khi xử lý dung dịch chỉnh pH; cất hóa chất có nhãn ngoài tầm trẻ. Không trộn hóa chất hoặc dung dịch đậm đặc nếu hướng dẫn không cho phép.",
    "urbanSafetyNoticeEn": "Use label-specified protection for pH adjusters; label and store chemicals away from children. Do not mix concentrates or chemicals unless instructions allow it.",
    "references": [
      {
        "title": "Electrical Conductivity and pH Guide for Hydroponics",
        "url": "https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics",
        "source": "Oklahoma State University Extension"
      },
      {
        "title": "The All-in-One Guide to Probe Care",
        "url": "https://atlas-scientific.com/blog/probe-care/",
        "source": "Atlas Scientific — manufacturer guidance"
      }
    ],
    "relatedArticleSlugs": [
      "theo-doi-bon-thuy-canh-canh-bao",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-theo-doi-bon-thuy-canh-canh-bao",
    "slug": "theo-doi-bon-thuy-canh-canh-bao",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "thuy-canh-thong-minh",
    "titleVi": "Theo dõi bồn thủy canh: mực nước, nhiệt độ dung dịch và cảnh báo mất bơm",
    "titleEn": "Monitor a hydroponic reservoir: level, solution temperature and pump-failure alerts",
    "subtitleVi": "Tách trạng thái điều khiển khỏi bằng chứng nước thực sự lưu thông",
    "subtitleEn": "Separate controller status from evidence of actual water circulation",
    "excerptVi": "Thiết lập bảng theo dõi bồn, kiểm tra đầu đo, nhận diện dữ liệu quá hạn và thử cảnh báo trước khi vận hành không có người bên cạnh.",
    "excerptEn": "Build a reservoir log, verify probes, flag stale data and test alerts before leaving the system without nearby supervision.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/theo-doi-bon-thuy-canh-canh-bao/cover.webp",
    "coverImageAltVi": "Bồn thủy canh có nắp, dây đầu đo nhiệt và mức nước nối về hộp điều khiển khô.",
    "coverImageAltEn": "A covered hydroponic reservoir with temperature and level probes leading to a dry controller enclosure.",
    "coverImageCaptionVi": "Minh họa AI: Bồn thủy canh có nắp, dây đầu đo nhiệt và mức nước nối về hộp điều khiển khô. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A covered hydroponic reservoir with temperature and level probes leading to a dry controller enclosure. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Bồn thủy canh",
      "Mực nước",
      "Nhiệt dung dịch",
      "Cảnh báo bơm"
    ],
    "directAnswerSnippetVi": "Theo dõi mức nước và nhiệt dung dịch bằng đầu đo phù hợp, đồng thời kiểm tra dòng nước thực. Lệnh bật hoặc số đo dòng điện của bơm không chứng minh nước đến rễ. Ngưỡng cảnh báo phải theo hệ, cây và thông số thiết bị; cần người xử lý, kiểm tra tay và quy trình khôi phục.",
    "directAnswerSnippetEn": "Monitor level and solution temperature with suitable probes and check actual delivery. A pump-on command or electrical current does not prove water reaches roots. Alert thresholds depend on system, crop and equipment; manual checks, a responsible responder and recovery procedures remain necessary.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Mức nước hữu dụng",
          "labelEn": "Usable water level",
          "value": "L / level",
          "noteVi": "Đo theo hình học bồn và kiểm tra thực; chiều cao không luôn tỷ lệ tuyến tính thể tích.",
          "noteEn": "Verify against tank geometry and measured volume; height is not always linear with volume."
        },
        {
          "labelVi": "Nhiệt dung dịch",
          "labelEn": "Solution temperature",
          "value": "°C",
          "noteVi": "Đầu đo chịu ngâm tại vị trí đại diện; không lấy nhiệt không khí thay thế.",
          "noteEn": "Use an immersion-rated probe at a representative location; do not substitute air temperature."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Vẽ đường nước",
        "description": "Ghi loại hệ, đường cấp/hồi, sục khí và điểm rễ cần kiểm tra."
      },
      {
        "step": 2,
        "title": "Đối chiếu các đầu đo",
        "description": "Đong mức bồn, kiểm tra nhiệt và dòng thực; lưu mốc cùng thông số thiết bị."
      },
      {
        "step": 3,
        "title": "Cài cảnh báo theo hệ",
        "description": "Định nghĩa dữ liệu quá hạn, mức thấp và hành động; không dùng ngưỡng chung cho mọi cây."
      },
      {
        "step": 4,
        "title": "Thử khôi phục",
        "description": "Mô phỏng lỗi an toàn, xác nhận người nhận và kiểm tra nước đến rễ sau khi chạy lại."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Map water paths",
        "description": "Record system type, supply/return, aeration and root delivery checkpoints."
      },
      {
        "step": 2,
        "title": "Verify probes",
        "description": "Measure tank levels and verify temperature and actual flow; record marks and specifications."
      },
      {
        "step": 3,
        "title": "Configure system-specific alerts",
        "description": "Define stale data, low level and responses; avoid universal crop thresholds."
      },
      {
        "step": 4,
        "title": "Test recovery",
        "description": "Simulate safely, confirm responders and verify root delivery after restarting."
      }
    ],
    "deepContentVi": "### Hiểu hệ đang trồng trước khi chọn cảm biến\n\nMột hệ màng dinh dưỡng phụ thuộc dòng tuần hoàn khác với thùng nước sâu hoặc hệ không tuần hoàn. Tài liệu University of Minnesota giới thiệu các cấu hình thủy canh nhỏ; không thể lấy một thời gian mất bơm cho mọi hệ. Vẽ đường nước đi và về, ghi nơi rễ phụ thuộc bơm, loại sục khí và mực vận hành do thiết kế yêu cầu. Đây là cơ sở chọn điểm đo và mức ưu tiên cảnh báo.\n\n### Ba thông tin không thay nhau\n\nMực bồn cho biết dự trữ ở vị trí đo. Nhiệt dung dịch cần đầu đo chịu ngâm và tiếp xúc với dung dịch đại diện. Tín hiệu điều khiển bơm chỉ cho biết lệnh, còn công suất hoặc dòng điện chỉ cho biết một phần trạng thái điện. Muốn biết nước lưu thông cần quan sát hoặc cảm biến dòng phù hợp. Ngay cả dòng tổng bình thường vẫn có thể che một nhánh tắc, nên cần kiểm tra điểm đến ở rễ.\n\n### Thiết lập dữ liệu đáng tin\n\nĐối chiếu phao hoặc thước mức với thể tích đã đong, giữ các mốc đầy và thấp theo hướng dẫn bơm. Kiểm tra đầu nhiệt cạnh thiết bị tham chiếu trong cùng mẫu và chờ ổn định. Ghi thời gian nhận dữ liệu gần nhất; số cũ phải được đánh dấu. Bố trí đầu đo không cản hút bơm, không vướng rễ và có thể vệ sinh. Giữ bồn có nắp phù hợp, quản lý ánh sáng lọt vào và kiểm tra vệ sinh theo hệ.\n\n### Cảnh báo cần dẫn đến hành động\n\nQuy định mức thấp phải kiểm tra rò hay bổ sung nước; nhiệt bất thường cần xác minh đầu đo, che nắng và điều kiện thực tế. pH/EC sau bổ sung cần đo lại theo quy trình dinh dưỡng. Không biến ví dụ ngưỡng trên mạng thành cấu hình mặc định. Thử đầu vào mô phỏng theo hãng, kiểm tra thông báo khi điện thoại khóa và xác nhận cách phục hồi. Có người trực tiếp xử lý khi mất điện hay mất bơm; bộ cảnh báo tự nó không cấp nước hoặc oxy cho cây.",
    "deepContentEn": "### Understand the system before selecting sensors\n\nA nutrient-film system depending on circulation differs from deep-water or non-circulating designs. University of Minnesota introduces small-scale configurations; there is no universal safe pump-outage duration. Map supply and return paths, root dependence on pumping, aeration and design water levels. Use this to choose measurement points and alert priorities.\n\n### Three signals are not interchangeable\n\nReservoir level describes local storage. Solution temperature needs an immersion-rated probe in representative liquid. A pump command describes intent, while electrical current or power describes only part of electrical operation. Confirm circulation by observation or suitable flow measurement. Even normal total flow can conceal a blocked branch, so inspect root delivery points.\n\n### Establish trustworthy data\n\nCompare floats or level marks against measured volumes, retaining full and low limits suited to pump instructions. Compare temperature probes in the same sample with a reference and allow stabilization. Store the last update time and flag stale readings. Position probes clear of pump intakes and roots, with cleaning access. Use a suitable reservoir cover, control light ingress and maintain hygiene for the system.\n\n### Make alerts actionable\n\nDefine whether low level requires a leak check or replenishment; abnormal temperature needs probe verification and investigation of shade and actual conditions. Recheck pH/EC after replenishment under the nutrient protocol. Do not turn online threshold examples into defaults. Simulate inputs as instructed, test notification delivery with the phone locked and verify recovery. Arrange direct response to power or pump failure; an alert itself supplies neither water nor oxygen.",
    "faqsVi": [
      {
        "question": "Có thể bỏ kiểm tra tay khi đã có dashboard?",
        "answer": "Không. Rễ, tắc nhánh, vệ sinh và sai lệch đầu đo vẫn cần quan sát. Dashboard nên hỗ trợ ưu tiên kiểm tra."
      },
      {
        "question": "Bổ sung nước xong có cần đo lại EC không?",
        "answer": "Có, lấy mẫu sau trộn theo quy trình của hệ; đồng thời kiểm tra pH. Không tự tăng phân chỉ từ mức nước giảm."
      }
    ],
    "faqsEn": [
      {
        "question": "Can a dashboard replace manual inspections?",
        "answer": "No. Roots, blocked branches, hygiene and probe drift still need observation. A dashboard should help prioritize inspections."
      },
      {
        "question": "Should EC be checked after adding water?",
        "answer": "Yes, sample after mixing under the system procedure and check pH too. Falling water level alone is not a reason to add fertilizer."
      }
    ],
    "urbanSafetyNoticeVi": "Tách điện khỏi vùng bắn nước, dùng nguồn và đầu đo đúng định mức. Không mở bơm khi còn điện; không chạy khô để thử lỗi. Thiết bị theo dõi không chứng nhận an toàn rau.",
    "urbanSafetyNoticeEn": "Separate electrical equipment from splash, use rated supplies and probes, isolate pumps before opening and never dry-run to test a fault. Monitoring does not certify produce safety.",
    "references": [
      {
        "title": "Small-scale hydroponics",
        "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics",
        "source": "University of Minnesota Extension"
      },
      {
        "title": "Electrical Conductivity and pH Guide for Hydroponics",
        "url": "https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics",
        "source": "Oklahoma State University Extension"
      }
    ],
    "relatedArticleSlugs": [
      "but-ph-ec-thuy-canh-hieu-chuan",
      "he-tuoi-du-phong-mat-wifi-can-bon",
      "dat-cam-bien-nhiet-do-do-am-vuon"
    ]
  },
  {
    "id": "art-smart-chup-anh-cay-ho-tro-ai",
    "slug": "chup-anh-cay-ho-tro-ai",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "ai-nhat-ky-vuon",
    "titleVi": "Chụp ảnh cây để AI hỗ trợ nhận diện: cần ảnh nào và thông tin gì?",
    "titleEn": "Photograph plants for AI-assisted assessment: which images and context matter?",
    "subtitleVi": "Một bộ hồ sơ quan sát tốt hơn một ảnh lá thiếu bối cảnh",
    "subtitleEn": "Build an observation record rather than relying on one isolated leaf",
    "excerptVi": "Chuẩn bị ảnh toàn cây, hai mặt lá và bối cảnh chăm sóc; đọc gợi ý AI có giới hạn và biết khi nào cần hỏi người chuyên môn.",
    "excerptEn": "Prepare whole-plant and both-side leaf images with care history; interpret AI suggestions cautiously and know when to seek specialist assessment.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/chup-anh-cay-ho-tro-ai/cover.webp",
    "coverImageAltVi": "Điện thoại ghi hình lá có đốm bên cây chậu và kính lúp dưới ánh sáng tự nhiên.",
    "coverImageAltEn": "A phone framing a spotted leaf beside a potted plant and magnifier in natural light.",
    "coverImageCaptionVi": "Minh họa AI: Điện thoại ghi hình lá có đốm bên cây chậu và kính lúp dưới ánh sáng tự nhiên. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A phone framing a spotted leaf beside a potted plant and magnifier in natural light. Not a field photograph, installation diagram or test result.",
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
        "title": "Chụp trước can thiệp",
        "description": "Lưu toàn cây, vị trí và cận cảnh triệu chứng; không hái bỏ toàn bộ bằng chứng trước khi hỏi."
      },
      {
        "step": 2,
        "title": "Thêm lịch chăm",
        "description": "Ghi mã cây, ngày bắt đầu, tưới, phân, giá thể và số cây bị ảnh hưởng."
      },
      {
        "step": 3,
        "title": "Đối chiếu gợi ý",
        "description": "Kiểm tra loài có được hỗ trợ, so gợi ý với triệu chứng và lưu điều chưa rõ."
      },
      {
        "step": 4,
        "title": "Theo dõi hoặc gửi chuyên môn",
        "description": "Chụp lại cùng góc, ghi thay đổi; khi diễn biến nhanh, hỏi đơn vị chuyên môn về mẫu cần gửi."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Photograph before intervention",
        "description": "Save whole plant, setting and close symptoms; do not remove all evidence before seeking advice."
      },
      {
        "step": 2,
        "title": "Add care history",
        "description": "Record plant ID, onset, watering, fertilizer, medium and affected count."
      },
      {
        "step": 3,
        "title": "Check suggestions",
        "description": "Check supported species, compare suggestions with symptoms and record uncertainties."
      },
      {
        "step": 4,
        "title": "Follow up or consult",
        "description": "Repeat views and log changes; seek specialist sampling advice for rapid progression."
      }
    ],
    "deepContentVi": "### Chụp để lưu bằng chứng quan sát\n\nTrước khi cắt lá hoặc xử lý, chụp cây tại chỗ để giữ bối cảnh: toàn cây, các chậu lân cận và cách triệu chứng phân bố. Chụp cận cảnh vùng chuyển giữa mô bình thường và bất thường, lấy nét thật thay vì phóng số quá mức. Thêm mặt dưới lá khi quan sát được, kèm vật tham chiếu kích thước không che triệu chứng. Dùng ánh sáng tán xạ và giữ màu tự nhiên; không dùng bộ lọc làm xanh lá.\n\n### Thông tin ảnh không tự nói được\n\nGhi tên cây nếu biết, thời điểm bắt đầu, lá già hay lá non bị trước, bao nhiêu cây bị và triệu chứng tiến triển thế nào. Thêm loại giá thể, lịch tưới, phân gần nhất, thay đổi vị trí và hiện tượng thoát nước. Quy trình Digital Crop Doc của University of Minnesota cho thấy ảnh đi cùng thông tin và có thể vẫn cần gửi mẫu. Bài này vận dụng cách chuẩn bị hồ sơ, không giới thiệu dịch vụ chẩn đoán tại Việt Nam của trường.\n\n### Đọc kết quả AI như giả thuyết\n\nPl@ntNet mô tả tính năng nhận diện bệnh và sâu là gợi ý sơ bộ trong phạm vi loài được hỗ trợ, không thay chẩn đoán chuyên môn. Lá vàng có thể liên quan nhiều nguyên nhân; cần đối chiếu phân bố, rễ, giá thể và lịch chăm. Nếu ứng dụng hiển thị điểm tin cậy, đó không mặc nhiên là xác suất cây mắc bệnh. Không chuyển độ chính xác của một nghiên cứu hoặc ứng dụng sang công cụ khác. Không sử dụng số hiệu năng chưa có kiểm định của chính hệ thống.\n\n### Từ gợi ý đến bước tiếp theo\n\nLưu phiên bản ứng dụng, ảnh gửi và kết quả cùng thời điểm để so sánh. Khi có nhiều khả năng, hỏi cần kiểm tra gì để phân biệt thay vì yêu cầu một tên bệnh chắc chắn. Với cây héo nhanh, tổn thương lan hoặc lô trồng có giá trị, nhờ đơn vị chuyên môn và làm theo cách lấy mẫu họ yêu cầu. Chỉ xử lý khi có cơ sở phù hợp và hướng dẫn hợp lệ; sản phẩm sinh học cũng có điều kiện sử dụng, không được gọi là an toàn tuyệt đối. Sau can thiệp, chụp lại cùng góc và ghi việc đã làm.",
    "deepContentEn": "### Preserve the observation before changing it\n\nBefore pruning or treatment, photograph the plant in place: whole plant, neighboring pots and symptom distribution. Focus on the transition between normal and abnormal tissue rather than relying on digital zoom. Add the leaf underside where accessible and a size reference that does not obscure symptoms. Use diffuse light and natural color without greening filters.\n\n### Supply information the image cannot show\n\nRecord species if known, onset, whether older or younger leaves changed first, affected plant count and progression. Add medium, watering, recent fertilizer, relocation and drainage history. University of Minnesota's Digital Crop Doc process combines photos with context and may still require samples. This article adapts record preparation; it does not advertise that university as a local Vietnamese diagnostic service.\n\n### Treat AI results as hypotheses\n\nPl@ntNet describes disease and pest recognition as preliminary suggestions for supported species, not a replacement for professional diagnosis. Yellow leaves can have multiple causes; compare distribution, roots, medium and care history. A displayed confidence score is not automatically the probability that a plant has a disease. Do not transfer a study's or another app's accuracy to a different tool, or quote unvalidated performance for the system in use.\n\n### Decide the next observation\n\nSave app version, submitted images and dated outputs. With several possibilities, ask what evidence distinguishes them instead of demanding one certain disease name. For rapid wilting, spreading damage or valuable crops, seek a specialist and follow their sampling instructions. Use interventions only with suitable evidence and valid instructions; biological products also have use conditions and are not absolutely safe. Photograph the same views after intervention and log what changed.",
    "faqsVi": [
      {
        "question": "AI báo nấm thì có nên phun ngay?",
        "answer": "Chưa đủ cơ sở. Cần xác minh triệu chứng và nguyên nhân; cách xử lý phải phù hợp cây, tình trạng và hướng dẫn sản phẩm hợp lệ."
      },
      {
        "question": "Ảnh có đủ để phân biệt thiếu phân với úng rễ?",
        "answer": "Không phải lúc nào. Cần thêm lịch chăm, độ ẩm giá thể, tình trạng rễ khi kiểm tra được và có thể cần phân tích hoặc chuyên gia."
      }
    ],
    "faqsEn": [
      {
        "question": "Should I spray immediately when AI suggests fungus?",
        "answer": "That alone is insufficient. Verify symptoms and causes; any intervention must suit the crop, situation and valid product instructions."
      },
      {
        "question": "Can a photo distinguish nutrient deficiency from waterlogged roots?",
        "answer": "Not always. Care history, medium moisture, accessible root observations and sometimes analysis or specialist input are needed."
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
      "nhan-dien-sau-benh-bang-ai-bac-si-cay",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach",
      "hieu-chuan-cam-bien-do-am-dat"
    ]
  },
  {
    "id": "art-smart-nhat-ky-vuon-so-nuoc-dien-thu-hoach",
    "slug": "nhat-ky-vuon-so-nuoc-dien-thu-hoach",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "ai-nhat-ky-vuon",
    "titleVi": "Nhật ký vườn số bằng bảng tính: theo dõi nước, điện, công chăm và thu hoạch",
    "titleEn": "A spreadsheet garden log: track water, electricity, labor and harvest",
    "subtitleVi": "Mẫu cột ghi chép để đánh giá tự động hóa bằng dữ liệu của chính khu vườn",
    "subtitleEn": "A column blueprint for evaluating automation with your own garden records",
    "excerptVi": "Thiết kế bảng nhật ký theo vùng và lô trồng, thống nhất đơn vị, ghi đủ hao hụt và phân biệt thu hoạch dùng nhà với doanh thu thực nhận.",
    "excerptEn": "Design zone and crop-batch logs, standardize units, include losses and distinguish household harvest from actual sales income.",
    "readTimeMinutes": 7,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-05",
    "isPillar": false,
    "coverImage": "/images/editorial/nhat-ky-vuon-so-nuoc-dien-thu-hoach/cover.webp",
    "coverImageAltVi": "Máy tính có bảng ghi vườn cạnh cân thu hoạch rau, bình tưới và đồng hồ điện trên bàn khô.",
    "coverImageAltEn": "A garden-record spreadsheet beside a harvest scale, watering can and energy meter on a dry table.",
    "coverImageCaptionVi": "Minh họa AI: Máy tính có bảng ghi vườn cạnh cân thu hoạch rau, bình tưới và đồng hồ điện trên bàn khô. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A garden-record spreadsheet beside a harvest scale, watering can and energy meter on a dry table. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Nhật ký vườn",
      "Bảng tính",
      "Chi phí vận hành",
      "Đánh giá tự động hóa"
    ],
    "directAnswerSnippetVi": "Mỗi dòng nên gắn ngày, mã vùng/lô, thao tác, nước L, điện kWh, công phút, vật tư và thu hoạch kg. Tách số đo khỏi ước tính, ghi cả bảo trì và hao hụt. So sánh trước–sau trong điều kiện tương đồng; giảm nước chưa chứng minh giảm tổng chi phí hoặc tăng lợi nhuận.",
    "directAnswerSnippetEn": "Link each row to a date, zone/batch, action, water in L, electricity in kWh, labor minutes, inputs and harvest kg. Separate measurements from estimates and include maintenance and losses. Compare similar conditions; lower water use does not itself prove lower total cost or higher profit.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Điện ước tính",
          "labelEn": "Estimated electricity",
          "value": "W × h / 1000 = kWh",
          "noteVi": "Ví dụ giả định 20 W × 2 giờ/ngày × 30 ngày = 1,2 kWh/tháng.",
          "noteEn": "Hypothetical example: 20 W × 2 h/day × 30 days = 1.2 kWh/month."
        },
        {
          "labelVi": "Công chăm",
          "labelEn": "Care labor",
          "value": "min / zone / day",
          "noteVi": "Ghi tưới, kiểm tra, vệ sinh, sửa lỗi và nhập dữ liệu; không chỉ công tưới.",
          "noteEn": "Include watering, checks, cleaning, repairs and data entry, not watering alone."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Tạo mã và cột",
        "description": "Lập danh mục vùng/lô, nhật ký hoạt động và thu–chi; ghi đơn vị ngay trong tiêu đề cột."
      },
      {
        "step": 2,
        "title": "Ghi nguồn số liệu",
        "description": "Phân biệt đo thật, phân bổ và ước tính; đánh dấu dữ liệu thiếu thay vì điền số 0."
      },
      {
        "step": 3,
        "title": "Ghi đủ chi phí và công",
        "description": "Lưu mua sắm, bảo trì, hao hụt và phút kiểm tra/sửa lỗi, cả công của gia đình."
      },
      {
        "step": 4,
        "title": "Đối chiếu theo kỳ",
        "description": "So kỳ có điều kiện gần nhau, tách dùng nội bộ và bán, sao lưu dữ liệu trước khi tổng hợp."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Create IDs and columns",
        "description": "Create zone/batch register, activity and income/expense pages; include units in column labels."
      },
      {
        "step": 2,
        "title": "Record data sources",
        "description": "Distinguish measurements, allocations and estimates; flag missing data rather than entering zero."
      },
      {
        "step": 3,
        "title": "Include costs and labor",
        "description": "Record purchases, maintenance, losses and checking/repair minutes, including family labor."
      },
      {
        "step": 4,
        "title": "Review by period",
        "description": "Compare similar periods, separate household use from sales and back up before aggregation."
      }
    ],
    "deepContentVi": "### Một bảng nhỏ nhưng đủ truy nguyên\n\nTạo trang danh mục gồm mã vùng, mã lô, cây, ngày trồng và thiết bị. Trang nhật ký mỗi dòng có ngày giờ, mã vùng/lô, thao tác, nước L, điện kWh, công phút, vật tư, thu hoạch kg, loại bỏ kg và ghi chú. Trang thu–chi gắn chứng từ, số tiền VND và kỳ sử dụng. Có cột nguồn dữ liệu: đồng hồ, đong thủ công hay ước tính. Để trống và ghi thiếu khi chưa biết; đừng nhập 0 để biểu đồ trông đầy.\n\n### Quy tắc nhập dữ liệu dễ duy trì\n\nDùng một kiểu ngày, đơn vị cố định và danh sách thao tác ngắn. Không trộn mL với L hoặc gam với kg trong cùng cột. Một lần tưới chung nhiều vùng phải có cách phân bổ ghi rõ, không tự gán toàn bộ cho từng vùng. UW–Madison khuyến nghị kết hợp hồ sơ sản xuất và tài chính, kể cả công lao động không trả lương. Với vườn gia đình, ghi thời gian giúp hiểu khối lượng chăm thực, dù chưa định giá giờ công.\n\n### Ví dụ điện năng là giả định\n\nThiết bị 20 W chạy 2 giờ/ngày trong 30 ngày có điện năng danh định 1,2 kWh/tháng. Đây là ví dụ tính toán, không phải kết quả đo hay hóa đơn. Đo bằng thiết bị phù hợp sẽ phản ánh thêm chế độ chờ và tải thay đổi. Muốn ước tính tiền, dùng đơn giá áp dụng trên hóa đơn thực tế và ghi giả định; bài này không đưa giá điện hiện hành. Tính đủ đầu đo, bộ điều khiển, đèn, bơm, vật tư thay và công bảo trì.\n\n### So sánh đúng trước khi gọi là hiệu quả\n\nChọn hai kỳ có số cây, giai đoạn, diện tích và điều kiện gần nhau; ghi mưa và thay đổi giống. Có thể chia nước hoặc công cho số chậu hay kg thu hoạch, nhưng chỉ khi mẫu và thời kỳ được định nghĩa rõ. Nước giảm do thu hẹp lô không phải bằng chứng bộ tưới hiệu quả. Rau ăn trong nhà là sản lượng dùng nội bộ; giá quy đổi giả định phải tách khỏi doanh thu đã thu tiền. Chi phí đầu tư và vận hành cần trình bày riêng; không suy lợi nhuận chỉ từ tổng thu hoạch. Sao lưu định kỳ và giữ dữ liệu gốc khi sửa lỗi nhập.",
    "deepContentEn": "### Keep a small, traceable workbook\n\nCreate a register of zone IDs, batch IDs, crop, planting date and equipment. Each activity row includes timestamp, zone/batch, action, water L, electricity kWh, labor minutes, inputs, harvested kg, discarded kg and notes. Link a separate income/expense page to receipts, VND amounts and usage periods. Add a source field: meter, manual collection or estimate. Leave unknowns blank and flag them; do not enter zero merely to complete a chart.\n\n### Make entry sustainable\n\nUse one date format, fixed units and a short action list. Do not mix mL with L or grams with kg in one column. A shared irrigation event needs an explicit allocation rule instead of assigning the full volume to every zone. UW–Madison recommends combining production and financial records, including unpaid labor. For household gardens, time records reveal actual care work even before an hourly value is assigned.\n\n### Electricity arithmetic is hypothetical\n\nA 20 W device running 2 hours/day for 30 days has nominal consumption of 1.2 kWh/month. This is a calculation example, not a measured result or bill. Suitable metering captures standby and variable loads. To estimate money, use the applicable rate from the actual bill and document assumptions; this article provides no current electricity tariff. Include probes, controllers, lights, pumps, replacements and maintenance labor.\n\n### Compare before declaring efficiency\n\nChoose periods with similar plant counts, stages, area and conditions, noting rain and variety changes. Water or labor per pot or harvested kg can help only when sample and period are clearly defined. Less water from a smaller crop does not demonstrate better irrigation. Home-consumed vegetables are internal output; hypothetical replacement value must remain separate from collected sales revenue. Present investment and operating costs separately and do not infer profit from harvest weight alone. Back up regularly and retain original records when correcting entry errors.",
    "faqsVi": [
      {
        "question": "Chưa có đồng hồ riêng thì làm nhật ký được không?",
        "answer": "Được. Đong hoặc ước tính có ghi phương pháp, giữ nhãn ước tính và không trình bày như số đo chính xác. Cải thiện cách đo dần."
      },
      {
        "question": "Có thể dùng AI tổng hợp nhật ký không?",
        "answer": "Có thể dùng để gợi ý xu hướng sau khi loại thông tin nhạy cảm. Kiểm tra lại tổng, đơn vị, dữ liệu thiếu và kết luận so với bảng gốc; không để AI tự bù số liệu."
      }
    ],
    "faqsEn": [
      {
        "question": "Can I start without dedicated meters?",
        "answer": "Yes. Use collection or estimates with documented methods, label estimates and avoid presenting them as precise measurements. Improve gradually."
      },
      {
        "question": "Can AI summarize the log?",
        "answer": "It can suggest trends after sensitive information is removed. Verify totals, units, missing data and conclusions against source records; do not let AI invent missing values."
      }
    ],
    "urbanSafetyNoticeVi": "Đồng hồ điện phải phù hợp tải và môi trường; nhờ người có chuyên môn với mạch cố định. Không tải thông tin khách hàng hoặc hóa đơn chứa dữ liệu cá nhân lên dịch vụ công cộng khi chưa có cơ sở phù hợp.",
    "urbanSafetyNoticeEn": "Energy meters must suit the load and environment; fixed circuits require qualified work. Avoid uploading customer details or personal billing data to public services without an appropriate basis.",
    "references": [
      {
        "title": "Recordkeeping for your food or farm business",
        "url": "https://farms.extension.wisc.edu/articles/recordkeeping-for-your-food-or-farm-business/",
        "source": "University of Wisconsin–Madison Division of Extension"
      }
    ],
    "relatedArticleSlugs": [
      "tuoi-tu-dong-hen-gio-hay-cam-bien",
      "do-anh-sang-ban-cong-trong-mot-ngay",
      "chup-anh-cay-ho-tro-ai"
    ]
  }
];
