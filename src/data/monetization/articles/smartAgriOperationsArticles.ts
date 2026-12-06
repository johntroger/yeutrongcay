import { ArticleFullContent } from '../types';

export const SMART_AGRI_OPERATIONS_ARTICLES: ArticleFullContent[] = [
  {
    "id": "art-smart-ops-he-tuoi-nho-giot-yeu-tac-ro-ri",
    "slug": "he-tuoi-nho-giot-yeu-tac-ro-ri",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "tuoi-tu-dong",
    "titleVi": "Hệ tưới nhỏ giọt yếu dần: kiểm tra lọc, tắc đầu tưới hay rò đường ống?",
    "titleEn": "Drip irrigation losing flow: check filters, blocked emitters or leaking tubing?",
    "subtitleVi": "Tìm nguyên nhân theo dấu hiệu và đối chiếu với mốc lưu lượng ban đầu",
    "subtitleEn": "Trace symptoms and compare delivery with a recorded baseline",
    "excerptVi": "Một quy trình tìm lỗi cho vườn chậu: xác định vùng bị ảnh hưởng, đo lại nước đến đầu tưới, kiểm tra lọc và tuyến ống rồi thử sau sửa.",
    "excerptEn": "A container-garden fault-finding procedure: locate affected zones, remeasure emitter delivery, inspect filters and lines, and verify repairs.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/he-tuoi-nho-giot-yeu-tac-ro-ri/cover.webp",
    "coverImageAltVi": "Lọc tưới và đầu nhỏ giọt đã tháo rời trên bàn khô, cạnh cốc đong và chậu thảo mộc.",
    "coverImageAltEn": "A disconnected irrigation filter and emitter on a dry bench beside collection cups and herbs.",
    "coverImageCaptionVi": "Minh họa AI: Lọc tưới và đầu nhỏ giọt đã tháo rời trên bàn khô, cạnh cốc đong và chậu thảo mộc. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A disconnected irrigation filter and emitter on a dry bench beside collection cups and herbs. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Bảo trì tưới",
      "Tắc đầu nhỏ giọt",
      "Lọc nước",
      "Rò đường ống"
    ],
    "directAnswerSnippetVi": "Không tăng thời gian tưới ngay khi thấy chậu khô. Xác định một đầu, một nhánh hay cả hệ bị yếu, so lưu lượng với mốc cũ trong cùng điều kiện nguồn rồi kiểm tra van, lọc, gập ống và rò rỉ. Sau vệ sinh hoặc thay phụ kiện, đo lại và xác nhận vùng rễ được tưới phù hợp.",
    "directAnswerSnippetEn": "Do not immediately extend runtime when a pot is dry. Determine whether one outlet, one branch or the whole system is affected, compare delivery under the same supply conditions, and inspect valves, filters, kinks and leaks. Remeasure after maintenance and verify root-zone wetting.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Lưu lượng đầu tưới",
          "labelEn": "Emitter flow",
          "value": "L/h",
          "noteVi": "Đo cùng thời gian hứng và cùng trạng thái nguồn trước khi so sánh.",
          "noteEn": "Compare equal collection durations and equivalent supply conditions."
        },
        {
          "labelVi": "Biến động so mốc",
          "labelEn": "Change from baseline",
          "value": "(Q − Q₀) / Q₀ × 100%",
          "noteVi": "Q₀ phải lớn hơn 0; đây là phép so sánh, không phải ngưỡng thay thiết bị.",
          "noteEn": "Q₀ must exceed zero; this is a comparison, not an equipment replacement threshold."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Ghi phạm vi lỗi",
        "description": "Đánh dấu chậu và nhánh, mức nguồn, thời điểm và thay đổi gần nhất; kiểm tra bầu trước khi tăng lịch."
      },
      {
        "step": 2,
        "title": "Đo và so điều kiện tương đồng",
        "description": "Hứng các đầu đại diện cùng thời gian, tính L/giờ và đối chiếu Q₀ có ghi bối cảnh."
      },
      {
        "step": 3,
        "title": "Bảo trì theo hướng dẫn",
        "description": "Cô lập nguồn và giảm áp trước tháo lọc hoặc đầu; kiểm tra van, gập, cặn và rò rồi sửa đúng phụ kiện."
      },
      {
        "step": 4,
        "title": "Xác nhận và lưu hồ sơ",
        "description": "Chạy thử, đo lại, xem vùng ướt và lưu trước–sau; lên lần kiểm tra tiếp theo theo mức rủi ro."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Record the affected area",
        "description": "Mark pots and branches, supply level, time and recent changes; inspect the root ball before extending runtime."
      },
      {
        "step": 2,
        "title": "Measure under comparable conditions",
        "description": "Collect representative outlets for equal durations, calculate L/h and compare with a contextual baseline."
      },
      {
        "step": 3,
        "title": "Maintain under instructions",
        "description": "Isolate and depressurize before removing filters or outlets; inspect valves, kinks, deposits and leaks and use appropriate parts."
      },
      {
        "step": 4,
        "title": "Verify and document",
        "description": "Test, remeasure, inspect wetting and retain before/after records; set the next check according to risk."
      }
    ],
    "deepContentVi": "### Nhìn bản đồ chậu trước khi tháo bộ điều khiển\n\nMột chậu khô trong dãy có thể liên quan đầu tưới, vị trí giọt hoặc giá thể; cả một nhánh khô gợi ý cần kiểm tra đoạn cấp chung. Hãy đánh mã chậu và ghi vùng bị ảnh hưởng, lúc phát hiện, mức bồn, lịch chạy và thay đổi gần đây. Quan sát cây cùng đất trong bầu: héo không tự chứng minh thiếu nước, vì rễ có vấn đề cũng có thể làm cây héo. Kiểm tra trực tiếp trước khi kéo dài lịch, tránh làm các chậu còn bình thường nhận quá nhiều nước.\n\n### Tái lập điều kiện của lần đo ban đầu\n\nHứng nước tại đầu, giữa và cuối nhánh trong cùng khoảng thời gian, với mức bồn hoặc nguồn cấp tương đương lần trước. Ghi thể tích và thời gian riêng thay vì chỉ viết “chảy yếu”. Nếu không có mốc cũ, đo các đầu cùng loại đang hoạt động bình thường để tham khảo, nhưng không coi chúng là chuẩn đã kiểm định. Ví dụ giả định, một đầu từ 1,2 còn 0,9 L/giờ giảm 25%; phép tính này chỉ xác nhận thay đổi, chưa xác định nguyên nhân hay mức cần thay.\n\n### Kiểm tra theo đường nước đi\n\nBắt đầu từ nguồn, van có mở đủ, mực nước, lọc rồi lần theo ống đến đầu cuối. Tìm chỗ gập, đầu nối lỏng, điểm rò và đoạn bị chèn ép. Rutgers phân biệt cặn hạt và chất kết tủa trong nguyên nhân tắc; lọc bẩn không phải khả năng duy nhất. Vệ sinh hoặc thay lõi đúng hướng dẫn của model. Giảm áp và ngắt nguồn bơm trước tháo lắp; khi cần chạy để đo, chỉ thao tác theo quy trình cho phép và đứng tránh nước bắn.\n\n### Xả tuyến và xử lý cặn đúng phạm vi\n\nSau sửa ống, xả qua điểm được thiết kế cho việc này, thu nước về nơi phù hợp rồi đóng kín và thử lại. Không chọc vật nhọn làm rộng lỗ đầu tưới vì có thể đổi lưu lượng. Nếu cặn xuất hiện lặp lại dù lọc được bảo trì, giữ mẫu nước và hỏi đơn vị phân tích hoặc nhà cung cấp về nguyên nhân. Không tự pha axit, chlorine hay chất tẩy để thông tuyến đang tưới cây: hóa chất cần tương thích vật liệu, quy trình riêng và kiểm soát an toàn.\n\n### Chốt sửa bằng số đo và hồ sơ\n\nĐo lại các đầu đã chọn, kiểm tra rò và quan sát vùng ướt trong chậu; chỉ điều chỉnh lịch sau khi biết đường nước đã hoạt động ra sao. Lưu ngày, mã nhánh, Q trước–sau, việc đã làm và phụ kiện thay. Tần suất kiểm tra nên dựa vào chất lượng nước, số lần chạy và lịch sử lỗi, không áp một lịch cứng cho mọi vườn. Đây là quy trình sàng lọc cho hệ nhỏ, không thay bản thiết kế hoặc hướng dẫn bảo trì thiết bị.",
    "deepContentEn": "### Map affected pots before opening the controller\n\nOne dry pot can involve an emitter, outlet position or growing medium; a whole dry branch suggests checking its shared supply. Label pots and record the affected area, discovery time, tank level, schedule and recent changes. Inspect plants together with the root ball: wilting alone does not establish water shortage because root problems can also cause it. Check directly before extending schedules and overwatering unaffected pots.\n\n### Reproduce the baseline measurement\n\nCollect delivery at the beginning, middle and end of a branch for equal durations, using tank levels or supply conditions comparable with earlier measurements. Retain volume and time instead of merely writing “weak flow.” Without an earlier baseline, working outlets of the same type provide a comparison, not a verified reference. Hypothetically, a decline from 1.2 to 0.9 L/h is 25%; that arithmetic establishes change but neither its cause nor a replacement threshold.\n\n### Follow the water path\n\nStart at the supply, valve opening, level and filter, then trace tubing downstream. Look for kinks, loose fittings, leaks and crushed sections. Rutgers distinguishes particulate deposits from chemical precipitation; dirty filtration is not the only possible cause. Clean or replace filter elements under model instructions. Depressurize and isolate pump power before dismantling; operating measurements must follow permitted procedures with protection from spray.\n\n### Flush within the system's limits\n\nAfter pipe repairs, use designed flushing points, collect discharge appropriately, reseal and retest. Do not enlarge outlet openings with sharp tools, which can alter delivery. For recurring deposits despite maintenance, retain a water sample and consult a laboratory or supplier. Do not improvise acid, chlorine or detergent treatments through a planted system: chemicals need material compatibility, a separate procedure and safety controls.\n\n### Close the repair with measurements and records\n\nRemeasure selected outlets, inspect leaks and check pot wetting before revising schedules. Record date, branch ID, before/after Q, work and replacements. Inspection frequency should reflect water quality, operating frequency and fault history rather than a universal timetable. This small-system screening procedure does not replace equipment design or maintenance instructions.",
    "faqsVi": [
      {
        "question": "Một đầu yếu có phải thay cả bộ tưới?",
        "answer": "Chưa. Cần phân biệt lỗi cục bộ với vấn đề nguồn chung; thay đúng phụ kiện chỉ sau kiểm tra tương thích và nguyên nhân."
      },
      {
        "question": "Nước nhìn trong có thể gây tắc không?",
        "answer": "Có thể có chất hòa tan tạo cặn trong điều kiện phù hợp. Nhìn trong không thay xét nghiệm nước khi tắc tái diễn."
      },
      {
        "question": "Xả xong có cần chỉnh thời gian tưới?",
        "answer": "Đo lại lưu lượng trước. Nếu cấp nước phục hồi, lịch đã tăng để bù lỗi có thể trở thành quá dài."
      }
    ],
    "faqsEn": [
      {
        "question": "Does one weak emitter require replacing the whole system?",
        "answer": "Not necessarily. Distinguish a local failure from a shared supply problem and replace compatible parts after investigation."
      },
      {
        "question": "Can clear-looking water cause blockage?",
        "answer": "Dissolved substances can form deposits under suitable conditions. Visual clarity does not replace analysis for recurring blockage."
      },
      {
        "question": "Must I change runtime after flushing?",
        "answer": "Remeasure first. Once delivery recovers, a schedule previously extended to compensate can be excessive."
      }
    ],
    "urbanSafetyNoticeVi": "Giảm áp, ngắt bơm trước tháo lắp; không tự pha chất thông tắc cho hệ đang trồng. Thu nước xả, tránh sàn trơn và nước chảy sang nhà bên dưới.",
    "urbanSafetyNoticeEn": "Depressurize and isolate the pump before dismantling; do not improvise chemical unclogging in planted systems. Collect discharge and prevent slips or runoff to neighboring homes.",
    "references": [
      {
        "title": "Drip Irrigation Inspection Checklist for Agriculture",
        "url": "https://extension.rutgers.edu/fs1292",
        "source": "Rutgers Cooperative Extension"
      },
      {
        "title": "Drip Irrigation for Home Gardens",
        "url": "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/",
        "source": "Colorado State University Extension"
      }
    ],
    "relatedArticleSlugs": [
      "tuoi-nho-giot-chia-vung-do-luu-luong",
      "tuoi-bon-trong-luc-hay-bom",
      "he-tuoi-du-phong-mat-wifi-can-bon"
    ]
  },
  {
    "id": "art-smart-ops-tuoi-bon-trong-luc-hay-bom",
    "slug": "tuoi-bon-trong-luc-hay-bom",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "tuoi-tu-dong",
    "titleVi": "Tưới từ bồn trọng lực hay dùng bơm: chọn theo điều kiện ban công",
    "titleEn": "Gravity tank or pump irrigation: choose for your balcony conditions",
    "subtitleVi": "Đối chiếu nguồn cấp, tổn thất đường ống và dải làm việc của phụ kiện",
    "subtitleEn": "Match supply, pipe losses and component operating ranges",
    "excerptVi": "So hai phương án cấp nước cho vườn chậu bằng bảng yêu cầu và phép thử lưu lượng; tránh chọn van hoặc đầu tưới chỉ từ hình quảng cáo.",
    "excerptEn": "Compare two pot-garden water supplies using requirements and delivery tests rather than selecting valves or emitters from advertising images.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/tuoi-bon-trong-luc-hay-bom/cover.webp",
    "coverImageAltVi": "Bồn có nắp và bơm điện áp thấp đặt trên sàn cạnh vườn chậu nhỏ.",
    "coverImageAltEn": "A covered tank and enclosed low-voltage pump standing on the floor beside a small pot garden.",
    "coverImageCaptionVi": "Minh họa AI: Bồn có nắp và bơm điện áp thấp đặt trên sàn cạnh vườn chậu nhỏ. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A covered tank and enclosed low-voltage pump standing on the floor beside a small pot garden. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Bồn trọng lực",
      "Bơm tưới",
      "Áp nước",
      "Chọn thiết bị"
    ],
    "directAnswerSnippetVi": "Bồn trọng lực cần đủ chênh cao và phụ kiện làm việc được ở áp thực tế; bơm cần đáp ứng đồng thời lưu lượng và cột áp của cả tuyến. Cả hai phải được thử khi mức bồn thấp, có lọc và phương án khóa nước. Không nâng bồn nặng lên kệ hoặc lan can chỉ để tăng áp.",
    "directAnswerSnippetEn": "Gravity requires adequate head and components that work at actual pressure; a pump must meet flow and head together for the complete line. Test both at low tank level with filtration and shutoff arrangements. Do not raise heavy tanks onto racks or railings simply to increase pressure.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Nhu cầu lưu lượng vùng",
          "labelEn": "Zone flow requirement",
          "value": "Q = Σqᵢ",
          "noteVi": "Cộng các đầu chạy đồng thời trong đúng điều kiện áp, không chỉ đọc lưu lượng cực đại của bơm.",
          "noteEn": "Add simultaneous outlet flows at the required pressure, rather than using pump maximum flow alone."
        },
        {
          "labelVi": "Điểm làm việc",
          "labelEn": "Operating point",
          "value": "Q + H",
          "noteVi": "Đối chiếu đường đặc tính bơm và tổn thất tuyến; không đồng thời lấy hai giá trị cực đại trên nhãn.",
          "noteEn": "Match the pump curve and system losses; do not combine two label maxima as one operating condition."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Lập bảng điều kiện",
        "description": "Ghi mức bồn đầy/thấp, cao độ, tuyến ống, số đầu và phương án thu nước, không tự kê bồn nặng."
      },
      {
        "step": 2,
        "title": "Đối chiếu phụ kiện",
        "description": "Yêu cầu dải áp của van, lọc, đầu và đường đặc tính bơm nếu dùng; xác nhận tương thích nguồn."
      },
      {
        "step": 3,
        "title": "Thử hai trạng thái bồn",
        "description": "Hứng cùng thời gian tại đầu/cuối với mức đầy và thấp được phép; kiểm tra nước sau lệnh tắt."
      },
      {
        "step": 4,
        "title": "Chọn phương án có thể bảo trì",
        "description": "Tính đủ điện, lọc, bảo vệ và công; giữ kết quả thử cùng cách khóa nước và lịch kiểm tra."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "List conditions",
        "description": "Record full/low levels, elevation, tubing, outlets and runoff arrangements without improvising elevated heavy storage."
      },
      {
        "step": 2,
        "title": "Match components",
        "description": "Request valve/filter/emitter ranges and pump curves where relevant and confirm supply compatibility."
      },
      {
        "step": 3,
        "title": "Test two tank levels",
        "description": "Collect equally at upstream/downstream points under full and permitted low levels; check flow after shutdown."
      },
      {
        "step": 4,
        "title": "Choose a maintainable setup",
        "description": "Include power, filters, protection and labor; retain trial results, shutoff instructions and inspection plans."
      }
    ],
    "deepContentVi": "### Viết điều kiện cấp nước trước khi chọn sản phẩm\n\nGhi vị trí bồn, mức đầy và thấp, điểm cao nhất của ống, số đầu chạy cùng lúc và khoảng cách đến chậu xa nhất. Thêm nơi bổ sung nước, đường tràn, khả năng khóa và người kiểm tra. Một tuyến ngắn trên sàn khác với tuyến lên nhiều tầng kệ. Bảng này giúp nhà cung cấp xác nhận tương thích; một bộ được quảng cáo “tưới ban công” chưa chứng minh dùng được với nguồn của bạn. Không lấy số chậu tối đa trên hộp làm bản thiết kế.\n\n### Trọng lực đơn giản nhưng áp không cố định\n\nÁp có được từ chênh cao giữa mặt nước và điểm cấp; mức bồn hạ thì điều kiện cấp thay đổi. Van, lọc và đầu tưới đều có yêu cầu làm việc riêng. Đầu bù áp vẫn cần nằm trong dải áp công bố, không phải tự tạo áp cho tuyến. Vì vậy cần tài liệu đúng model và phép hứng nước khi bồn gần mức thấp cho phép. Nếu không đủ nước cuối tuyến, không mặc định tăng độ cao bằng cách kê bồn lên giá không được đánh giá tải.\n\n### Bơm phải đáp ứng Q và H cùng lúc\n\nLưu lượng cực đại thường không phải lưu lượng khi đã đẩy qua chiều cao, lọc, van và ống thực tế. Xem đường đặc tính và hướng dẫn bơm để chọn điểm làm việc; nếu không có, yêu cầu dữ liệu hoặc chọn bộ được nhà cung cấp xác nhận cho cấu hình cụ thể. Ghi cả khả năng hút, yêu cầu mồi, giới hạn chạy và bảo vệ thiếu nước. Không để một bộ hẹn giờ bật bơm khi van đóng nếu thiết kế không cho phép hoạt động như vậy.\n\n### So sánh tổng việc phải duy trì\n\nTrọng lực giảm phần phụ thuộc bơm nhưng vẫn cần bổ sung nước, vệ sinh và kiểm tra dòng ra. Phương án bơm thêm nguồn điện, tiếng ồn, nhiệt và vật tư bảo trì. So hai phương án bằng yêu cầu cùng một vùng cây, không bỏ hộp, cáp, lọc hoặc van khóa khỏi bảng chi phí. Colorado State University nhấn mạnh các lỗi bố trí như tuyến quá dài và quá nhiều đầu; thay nguồn cấp không tự sửa được một mạng ống phân phối sai.\n\n### Nghiệm thu bằng tình huống thực\n\nĐong nước ở đầu và cuối, tại mức bồn đầy rồi mức thấp, kiểm tra dừng/chạy lại và khả năng còn chảy sau lệnh tắt. Dòng tự chảy hoặc siphon có thể tiếp tục tùy cấu hình, nên cần xác nhận cách ngắt nước của bộ được chọn. Thu nước về nơi an toàn, kiểm tra chậu và ghi kết quả trước khi giao hệ chạy không có người bên cạnh. Nếu hai phương án đều không đạt, thu nhỏ vùng hoặc đổi cấu hình cùng người có chuyên môn thay vì cố ép một bộ rẻ làm việc ngoài định mức.",
    "deepContentEn": "### Write supply requirements before choosing hardware\n\nRecord tank position, full and low levels, highest tubing point, simultaneous outlets and distance to the farthest pot. Include refill access, overflow, shutoff and a responsible checker. A short floor-level line differs from shelves at several heights. This sheet helps suppliers verify compatibility; a “balcony watering” label is not proof of suitability. A maximum pot count on packaging is not a system design.\n\n### Gravity is simple but pressure varies\n\nAvailable head comes from the difference between water surface and delivery point, and changes as the tank empties. Valves, filters and emitters have individual operating requirements. Pressure-compensating outlets still need their published range; they do not create pressure. Obtain exact model documents and collect delivery near the permitted low level. Do not solve poor downstream delivery by placing a heavy tank on an unassessed rack.\n\n### Pumps must meet flow and head together\n\nMaximum flow is generally not flow through the actual elevation, filters, valves and pipes. Use the pump curve and instructions to identify an operating point. If unavailable, request data or a supplier-confirmed configuration. Record suction capability, priming, operating limits and low-water protection. Do not let a timer run a pump against a closed valve unless the design permits it.\n\n### Compare maintenance as a whole\n\nGravity avoids pump dependence but still requires refilling, cleaning and delivery checks. Pumping adds power, noise, heat and replacement supplies. Compare equivalent crop zones and include enclosure, cables, filters and shutoff costs. Colorado State University highlights long lines and too many outlets as common layout problems; changing the supply does not automatically correct poor distribution.\n\n### Commission under actual conditions\n\nCollect upstream and downstream delivery at full and low levels, test stopping/restarting and check for continued flow after shutoff. Gravity or siphoning can continue depending on arrangement, so verify how the selected system interrupts water. Collect discharge safely, inspect pots and record results before unattended use. If neither option meets requirements, reduce the zone or revise the configuration with competent help rather than forcing low-cost equipment beyond its ratings.",
    "faqsVi": [
      {
        "question": "Đầu bù áp có chạy được với mọi bồn đặt thấp?",
        "answer": "Không. Cần dải áp đúng model và số đo tại tuyến; khả năng bù áp không tạo thêm áp cấp."
      },
      {
        "question": "Bơm ghi lưu lượng lớn có tưới được nhiều chậu hơn không?",
        "answer": "Không đủ để kết luận. Cần lưu lượng ở cột áp thực và khả năng phân phối của tuyến, cùng giới hạn chạy."
      },
      {
        "question": "Tắt bơm mà nước vẫn ra thì sao?",
        "answer": "Dừng thử và kiểm tra cấu hình với hướng dẫn hãng; có thể cần biện pháp ngắt dòng phù hợp. Không để hệ tiếp tục chạy khi chưa kiểm soát được nước."
      }
    ],
    "faqsEn": [
      {
        "question": "Will compensating emitters work with every low tank?",
        "answer": "No. Check the model range and actual line conditions; compensation does not add supply pressure."
      },
      {
        "question": "Does a high-flow label guarantee more pots?",
        "answer": "Not by itself. Check flow at actual head, distribution and operating limits."
      },
      {
        "question": "What if water continues after the pump stops?",
        "answer": "Stop testing and review the arrangement with manufacturer guidance; suitable flow interruption may be needed. Do not leave uncontrolled delivery operating."
      }
    ],
    "urbanSafetyNoticeVi": "Bồn đầy tạo tải lớn và cần được đặt tại vị trí đã đánh giá phù hợp; không gắn lên lan can. Phần điện lưới, bảo vệ và đấu nối cố định cần người có chuyên môn.",
    "urbanSafetyNoticeEn": "Full tanks impose substantial loads and need an assessed location; do not mount them on railings. Mains power, protection and fixed wiring require competent professional work.",
    "references": [
      {
        "title": "Drip Irrigation for Home Gardens",
        "url": "https://extension.colostate.edu/resource/drip-irrigation-for-home-gardens/",
        "source": "Colorado State University Extension"
      },
      {
        "title": "Drip Irrigation Inspection Checklist for Agriculture",
        "url": "https://extension.rutgers.edu/fs1292",
        "source": "Rutgers Cooperative Extension"
      }
    ],
    "relatedArticleSlugs": [
      "tuoi-tu-dong-hen-gio-hay-cam-bien",
      "tuoi-nho-giot-chia-vung-do-luu-luong",
      "tinh-nguon-dien-tuoi-nang-luong-mat-troi"
    ]
  },
  {
    "id": "art-smart-ops-tinh-nguon-dien-tuoi-nang-luong-mat-troi",
    "slug": "tinh-nguon-dien-tuoi-nang-luong-mat-troi",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "cam-bien-iot",
    "titleVi": "Tính nguồn điện cho hệ tưới năng lượng mặt trời: bắt đầu từ tải thực",
    "titleEn": "Size solar power for irrigation: start with actual loads",
    "subtitleVi": "Phân biệt công suất, điện năng, dung lượng và khả năng khởi động bơm",
    "subtitleEn": "Separate power, energy, capacity and pump-start requirements",
    "excerptVi": "Lập ngân sách điện cho bơm, bộ điều khiển và kết nối; tính dung lượng khả dụng, kiểm tra bóng che và nêu giới hạn của ví dụ dự phòng.",
    "excerptEn": "Budget pump, controller and connectivity energy; account for usable storage, shading and the limits of autonomy examples.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/tinh-nguon-dien-tuoi-nang-luong-mat-troi/cover.webp",
    "coverImageAltVi": "Tấm pin nhỏ, pin đóng hộp, bộ điều khiển và bơm tưới đặt trên bàn khô cùng sổ tính điện.",
    "coverImageAltEn": "A small solar panel, enclosed battery, controller and irrigation pump on a dry bench with an energy notebook.",
    "coverImageCaptionVi": "Minh họa AI: Tấm pin nhỏ, pin đóng hộp, bộ điều khiển và bơm tưới đặt trên bàn khô cùng sổ tính điện. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A small solar panel, enclosed battery, controller and irrigation pump on a dry bench with an energy notebook. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Nguồn điện tưới",
      "Năng lượng mặt trời",
      "Wh và Ah",
      "Pin dự phòng"
    ],
    "directAnswerSnippetVi": "Tính Wh/ngày cho toàn hệ từ công suất và thời gian chạy, cộng phần chờ và xét tổn hao. Chọn pin theo năng lượng sử dụng được cùng tải khởi động; chọn nguồn sạc từ điều kiện nắng thực và giới hạn điện của thiết bị. Tấm pin ghi bao nhiêu W không chứng minh hệ tự tưới được bao nhiêu ngày.",
    "directAnswerSnippetEn": "Calculate whole-system Wh/day from power and runtime, including standby and losses. Size storage for usable energy and startup load, and charging for actual sunlight and equipment electrical limits. Panel wattage alone does not establish unattended watering duration.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Điện năng tại tải",
          "labelEn": "Load energy",
          "value": "Σ(W × h) = Wh/day",
          "noteVi": "Ghi cả chờ, cảm biến, truyền dữ liệu và phụ kiện; tách số đo với giả định.",
          "noteEn": "Include standby, sensors, communication and accessories; distinguish measurements from assumptions."
        },
        {
          "labelVi": "Ví dụ năng lượng nguồn",
          "labelEn": "Illustrative source energy",
          "value": "6.8 / 0.8 = 8.5 Wh/day",
          "noteVi": "Giả định tải 6,8 Wh/ngày và hiệu suất tổng 80%; không phải cấu hình đã thử.",
          "noteEn": "Assumes a 6.8 Wh/day load and 80% overall efficiency; not a tested configuration."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Lập bảng tải",
        "description": "Ghi W, giờ/ngày, điện áp, số lần chạy và nguồn số liệu cho mọi phần; đánh dấu số ước tính."
      },
      {
        "step": 2,
        "title": "Tính Wh và phần khả dụng",
        "description": "Cộng Wh tại tải, xét tổn hao và mức xả theo đúng bộ pin; kiểm tra cả dòng khởi động."
      },
      {
        "step": 3,
        "title": "Đối chiếu sạc và vị trí",
        "description": "Kiểm tra bóng che theo ngày, mùa và giới hạn của bộ sạc; yêu cầu cấu hình tương thích được xác nhận."
      },
      {
        "step": 4,
        "title": "Theo dõi rồi mới giao vận hành",
        "description": "Đo thu–dùng, thử pin thấp trong định mức và ghi cách chuyển sang chăm thủ công khi thiếu điện."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Build the load table",
        "description": "List W, hours/day, voltage, events and data sources for every component; flag estimates."
      },
      {
        "step": 2,
        "title": "Calculate energy and usable capacity",
        "description": "Sum load Wh, account for losses and permitted discharge, and check startup current."
      },
      {
        "step": 3,
        "title": "Match charging and site",
        "description": "Assess daily/seasonal shade and charger limits; obtain a confirmed compatible configuration."
      },
      {
        "step": 4,
        "title": "Log before handover",
        "description": "Measure generation/use, test low battery within ratings and document manual care when power is insufficient."
      }
    ],
    "deepContentVi": "### Đừng bắt đầu bằng kích thước tấm pin\n\nHãy lập bảng gồm thiết bị, công suất hoặc số đo, số giờ hoạt động, điện áp và nguồn dữ liệu. Bộ điều khiển còn tiêu thụ khi chờ, cảm biến có chu kỳ đo, kết nối có các lần thức dậy và bơm có những đợt chạy ngắn. Dòng ngủ trong tài liệu chip không đại diện cho cả board có bộ ổn áp, đèn báo và phụ kiện. Nếu chưa đo được, ghi “giả định” cạnh từng giá trị và kiểm tra lại sau lắp; đừng cộng số danh định rồi gọi đó là mức tiêu thụ đã xác nhận.\n\n### Một ví dụ chỉ để hiểu phép tính\n\nGiả định bộ điều khiển tiêu thụ trung bình 0,2 W trong 24 giờ, còn bơm dùng 12 W tổng cộng 10 phút/ngày. Hai tải này dùng 4,8 + 2 = 6,8 Wh/ngày tại tải. Nếu giả định hiệu suất tổng đường cấp là 80%, năng lượng nguồn cần là 8,5 Wh/ngày. Ví dụ chưa đại diện mọi phụ kiện, nhiệt độ hay tuổi pin; thời gian bơm cũng không phải liều tưới cho mọi cây. Nó minh họa vì sao phải thống nhất W, giờ và Wh trước khi so sản phẩm.\n\n### Dung lượng pin không chỉ là con số mAh\n\nSo dung lượng phải biết điện áp danh định, mức xả được phép và quy định của bộ pin. Wh danh định gần bằng V danh định nhân Ah; dung lượng thực còn phụ thuộc điều kiện và thiết bị bảo vệ. Cùng một số mAh nhưng khác điện áp không có nghĩa cùng năng lượng. Ngoài Wh, bộ pin và bộ chuyển đổi phải chịu được dòng lúc bơm khởi động. Chọn bộ pin, sạc và bảo vệ tương thích theo hướng dẫn, không tự ghép cell vì thấy tổng Wh trên giấy đã đủ.\n\n### Tính nguồn sạc theo nơi lắp thật\n\nVictron trình bày cách bắt đầu từ tải rồi xét lưu trữ và thu năng lượng; tài liệu nguồn dành cho xe du lịch, bài này chỉ dùng nguyên tắc cân bằng năng lượng, không bê nguyên cấu hình sang ban công. Bóng tòa nhà, hướng lắp, bẩn và mùa ảnh hưởng năng lượng thu. Số giờ có ánh sáng không đồng nghĩa số giờ nắng đỉnh. Đối chiếu giới hạn điện áp, dòng và loại pin của bộ sạc; số W lớn hơn không tự chứng minh một tổ hợp điện là tương thích.\n\n### Nghiệm thu trước khi tuyên bố dự phòng\n\nGhi điện năng thu, năng lượng dùng, trạng thái pin và số lần tưới qua điều kiện có nắng lẫn ít nắng. Thử hành vi khi pin thấp và khôi phục theo hãng, không cố xả quá giới hạn để “đo dung lượng”. Hệ có thể mất liên lạc dù bơm còn chạy, hoặc ngược lại, nên xác nhận riêng từng chức năng. Lưu cách cô lập nguồn và người xử lý khi không sạc đủ. Đây là hướng dẫn lập ngân sách và kiểm tra, không phải sơ đồ điện, chứng nhận an toàn hay cam kết số ngày tự chủ.",
    "deepContentEn": "### Do not start with panel size\n\nList each device, power or measurement, operating hours, voltage and data source. Controllers consume standby energy, sensors sample periodically, communication wakes repeatedly and pumps run in short bursts. Chip sleep current does not represent a whole board with regulators, indicators and accessories. Label unmeasured values as assumptions and verify after installation rather than calling a sum of ratings confirmed consumption.\n\n### An example for arithmetic only\n\nAssume a controller averages 0.2 W for 24 hours and a 12 W pump runs for 10 minutes/day. Those loads use 4.8 + 2 = 6.8 Wh/day at the load. Assuming 80% overall supply-path efficiency, source energy is 8.5 Wh/day. The example does not represent every accessory, temperature or battery age, and pump duration is not a universal irrigation dose. It illustrates consistent use of W, hours and Wh before comparing products.\n\n### Battery capacity is more than mAh\n\nComparison requires nominal voltage, permitted discharge and battery instructions. Nominal Wh is approximately nominal V × Ah; actual capacity also depends on conditions and protection. Equal mAh at different voltages does not imply equal energy. In addition to Wh, storage and conversion equipment must support startup current. Use compatible battery, charger and protection assemblies rather than improvising cells merely because paper capacity appears sufficient.\n\n### Size charging for the actual location\n\nVictron starts with loads and then considers storage and generation. Its source concerns recreational vehicles; this article borrows energy-balance principles, not an RV configuration for balconies. Building shade, orientation, dirt and season affect yield. Daylight duration is not the same as peak sun hours. Match charger voltage/current limits and battery chemistry; a higher wattage does not establish electrical compatibility.\n\n### Verify before claiming autonomy\n\nRecord harvested energy, consumption, battery state and irrigation events through sunnier and cloudier conditions. Test low-battery and recovery behavior within manufacturer limits; do not overdischarge to measure capacity. Communication can fail while pumping continues, or vice versa, so verify each function separately. Keep isolation instructions and a responder for inadequate charging. This is a budgeting and verification guide, not a wiring design, safety certification or fixed autonomy promise.",
    "faqsVi": [
      {
        "question": "Tấm pin 20 W có luôn tạo 20 W không?",
        "answer": "Không. Công suất nhãn ứng với điều kiện thử, còn năng lượng thực phụ thuộc nắng và cách lắp. Cần dữ liệu tại vị trí sử dụng."
      },
      {
        "question": "mAh lớn hơn có luôn dự phòng lâu hơn?",
        "answer": "Chỉ so được khi biết điện áp, phần năng lượng dùng được và cùng tải. Cần xét thêm tổn hao và giới hạn dòng."
      },
      {
        "question": "Có dùng ví dụ 8,5 Wh/ngày để mua pin ngay không?",
        "answer": "Không nên. Đây là giả định minh họa; thay bằng tải và điều kiện hệ của bạn, rồi kiểm tra tương thích, bảo vệ và kết quả thực."
      }
    ],
    "faqsEn": [
      {
        "question": "Does a 20 W panel always produce 20 W?",
        "answer": "No. Nameplate power refers to test conditions; actual energy depends on sunlight and installation. Use site data."
      },
      {
        "question": "Does a larger mAh number always mean longer autonomy?",
        "answer": "Only with voltage, usable energy and equivalent loads known; losses and current limits also matter."
      },
      {
        "question": "Can I buy storage using the 8.5 Wh/day example?",
        "answer": "No. It is illustrative; substitute your loads and conditions, then verify compatibility, protection and actual performance."
      }
    ],
    "urbanSafetyNoticeVi": "Không tự ghép pin, bỏ bảo vệ hoặc thử ngắn mạch. Thiết kế dây, cầu chì, sạc, vị trí pin và cố định tấm pin cần theo hãng và người có chuyên môn; DC vẫn có nguy cơ cháy.",
    "urbanSafetyNoticeEn": "Do not improvise battery assemblies, bypass protection or short-circuit test. Follow manufacturer and competent guidance for wiring, fuses, chargers, battery location and panel mounting; DC can still cause fire.",
    "references": [
      {
        "title": "How to size a solar system for your RV",
        "url": "https://www.victronenergy.com/knowledge-articles/2026/5/4/how-to-size-rv-solar-system",
        "source": "Victron Energy — manufacturer guidance",
        "publishedDate": "2026-05-04"
      }
    ],
    "relatedArticleSlugs": [
      "he-tuoi-du-phong-mat-wifi-can-bon",
      "tuoi-bon-trong-luc-hay-bom",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-ops-bao-ve-bo-dieu-khien-ngoai-troi",
    "slug": "bao-ve-bo-dieu-khien-ngoai-troi",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "cam-bien-iot",
    "titleVi": "Bảo vệ bộ điều khiển ngoài trời: hộp kín, đầu cáp, nhiệt và ngưng tụ",
    "titleEn": "Protect outdoor controllers: enclosures, cable entries, heat and condensation",
    "subtitleVi": "Đánh giá cả cụm lắp đặt thay vì chỉ nhìn chỉ số trên hộp",
    "subtitleEn": "Assess the complete installation rather than the box label alone",
    "excerptVi": "Bảng kiểm vị trí đặt, gioăng, đầu cáp và nhiệt trong hộp cho hệ vườn nhỏ; phân biệt che mưa với khả năng bảo vệ của cụm đã lắp.",
    "excerptEn": "A location, gasket, cable-entry and enclosure-temperature checklist for small gardens; distinguish rain shelter from complete assembly protection.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/bao-ve-bo-dieu-khien-ngoai-troi/cover.webp",
    "coverImageAltVi": "Hộp điều khiển kín dưới mái che nhỏ với đầu cáp hướng xuống và dây có đoạn võng thoát nước.",
    "coverImageAltEn": "A closed controller under a small rain hood with downward cable entries and cable drip loops.",
    "coverImageCaptionVi": "Minh họa AI: Hộp điều khiển kín dưới mái che nhỏ với đầu cáp hướng xuống và dây có đoạn võng thoát nước. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A closed controller under a small rain hood with downward cable entries and cable drip loops. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Hộp điều khiển",
      "Đầu cáp",
      "Ngưng tụ",
      "Bảo vệ IoT"
    ],
    "directAnswerSnippetVi": "Chọn hộp và phụ kiện theo môi trường, giữ gioăng và đầu cáp đúng quy cách, quản lý nước theo đường dây và kiểm tra nhiệt khi vận hành. Khoan thêm lỗ, thay đầu cáp hoặc mở thông gió có thể ảnh hưởng mức bảo vệ. Hộp kín vẫn cần đánh giá nhiệt và ngưng tụ; không tự coi nhãn IP là bảo đảm cả hệ ngoài trời.",
    "directAnswerSnippetEn": "Choose enclosures and accessories for the environment, fit seals and cable entries correctly, manage water along cables and check operating temperature. Extra holes, substituted glands or ventilation can affect protection. Closed boxes still need heat and condensation assessment; an IP label does not guarantee the entire outdoor system.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Nhiệt trong và ngoài hộp",
          "labelEn": "Inside and ambient temperature",
          "value": "Tᵢ / Tₐ (°C)",
          "noteVi": "Đo cùng thời điểm và tải, đối chiếu giới hạn của linh kiện thực lắp.",
          "noteEn": "Measure together under actual load and compare with installed-component limits."
        },
        {
          "labelVi": "Phạm vi bảo vệ",
          "labelEn": "Protection scope",
          "value": "Enclosure + entries + assembly",
          "noteVi": "Hộp, gioăng, đầu cáp và cách lắp phải tương thích; không suy từ một phụ kiện.",
          "noteEn": "Enclosure, gaskets, entries and assembly must be compatible; one part is insufficient."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Khảo sát phơi nhiễm",
        "description": "Đánh dấu mưa, nắng, nước tưới và điểm tiếp cận; chọn chỗ đặt tránh dòng nước và có thể khóa nguồn."
      },
      {
        "step": 2,
        "title": "Đối chiếu cả cụm",
        "description": "Ghi model hộp, gioăng, đầu cáp và nút bịt; kiểm tra cỡ cáp và hướng dẫn lắp của hãng."
      },
      {
        "step": 3,
        "title": "Kiểm tra nhiệt và ẩm an toàn",
        "description": "Theo dõi nhiệt trong/ngoài bằng phương án phù hợp; nếu thấy ẩm, cô lập nguồn và yêu cầu kiểm tra nguyên nhân."
      },
      {
        "step": 4,
        "title": "Lưu ảnh và lịch kiểm tra",
        "description": "Chụp cụm đã đóng, ghi thay đổi và bàn giao cách dừng; kiểm tra sau mưa, sửa chữa hoặc đổi cáp."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Survey exposure",
        "description": "Map rain, sun, spray and access; choose a site away from runoff with accessible isolation."
      },
      {
        "step": 2,
        "title": "Check the assembly",
        "description": "Record enclosure, gasket, gland and plug models; check cable sizes and manufacturer instructions."
      },
      {
        "step": 3,
        "title": "Check heat and moisture safely",
        "description": "Monitor internal/ambient temperatures appropriately; isolate and investigate when moisture appears."
      },
      {
        "step": 4,
        "title": "Retain photos and checks",
        "description": "Photograph the closed assembly, record changes and hand over shutdown instructions; recheck after rain, repairs or cable changes."
      }
    ],
    "deepContentVi": "### Mô tả môi trường trước khi chọn hộp\n\nGhi nơi có mưa tạt, nắng trực tiếp, nước tưới, bụi, hơi ẩm và khả năng bị va chạm. Điểm dưới mái che vẫn có thể nhận nước từ dây hoặc bề mặt phía trên. Tách nơi đặt nguồn, bộ điều khiển và đầu đo theo nhiệm vụ: đầu đo không khí không nên bị nhốt trong hộp điện kín rồi dùng số đó đại diện cho tán cây. Chọn vị trí có thể tiếp cận để khóa nguồn, kiểm tra và bảo trì, không chỉ nơi khuất mắt nhất.\n\n### Mức bảo vệ thuộc về cụm được lắp đúng\n\nXem tài liệu của hộp và phụ kiện, điều kiện lắp, vật liệu, giới hạn nhiệt và cách đóng nắp. Đầu cáp cần phù hợp kích thước cáp cùng phương pháp lắp được hãng chỉ định; kéo ép nhiều dây qua một chỗ không được thiết kế có thể không kín. Bịt các lỗ không dùng bằng phụ kiện phù hợp, giữ gioăng sạch và kiểm tra nắp không kẹp dây. Một mái che bổ sung không thay thế các yêu cầu của bộ hộp.\n\n### Nhiệt là bài toán riêng với nước\n\nHammond trình bày nhiều cách kiểm soát nhiệt và lưu ý thông gió có thể ảnh hưởng cấp bảo vệ. Với hệ nhỏ, trước tiên ghi nhiệt môi trường và trong hộp khi tải hoạt động theo cách đo an toàn, đối chiếu giới hạn linh kiện. Không coi thành hộp sờ thấy mát là phép kiểm tra đủ. Tự khoan lỗ hoặc gắn quạt có thể đưa bụi và nước vào; giải pháp cần phù hợp thiết kế, không đơn giản đổi một vấn đề nhiệt lấy một vấn đề ẩm.\n\n### Quan sát ngưng tụ và đường nước vào\n\nThay đổi nhiệt có thể làm hơi ẩm đọng trên bề mặt lạnh; hộp đóng nắp không tự chứng minh bên trong luôn khô. Ghi thời điểm xuất hiện nước, điều kiện đêm–sáng, gioăng và điểm đi cáp, rồi nhờ người có chuyên môn xác định nguyên nhân. Phân biệt nước xâm nhập với ẩm đọng vì hai tình huống cần cách xử lý khác nhau. Không mở hộp còn điện để lau, không tùy tiện thêm chất hút ẩm, lỗ thoát hay bộ sưởi nếu chưa có hướng dẫn và đánh giá phù hợp.\n\n### Đưa việc kiểm tra vào bàn giao\n\nSau khi lắp theo hãng, kiểm tra bằng mắt đường cáp, nắp, vị trí thu nước và chức năng ngắt; phép thử bảo vệ phải đúng quy trình, không tự phun vòi mạnh lên mạch đang cấp điện. Lưu model hộp, phụ kiện, ảnh trạng thái ban đầu và lần thay đổi. Kiểm tra lại sau di chuyển, thay cáp, mưa lớn hoặc sửa chữa. Minh họa trong bài không phải sơ đồ kỹ thuật hay bằng chứng cụm lắp đã đạt cấp IP; mục tiêu là biết phần nào cần được xác nhận.",
    "deepContentEn": "### Describe exposure before choosing a box\n\nRecord wind-driven rain, direct sun, irrigation spray, dust, humidity and impact risk. A sheltered spot can still receive water along cables or from surfaces above. Separate supplies, controllers and sensing points by function: an air probe inside a sealed electrical box does not represent canopy air. Choose a location accessible for isolation, inspection and maintenance rather than simply hiding equipment.\n\n### Protection depends on correct assembly\n\nRead enclosure and accessory instructions, mounting conditions, materials, temperature limits and closure procedures. Cable entries must suit cable size and the specified installation method; forcing multiple wires through an unsuitable opening can compromise sealing. Close unused openings with compatible parts, keep gaskets clean and avoid trapping wires in the lid. An extra rain hood does not replace enclosure requirements.\n\n### Heat and water are separate design problems\n\nHammond outlines temperature-control options and notes that ventilation can affect protection ratings. For a small system, safely record ambient and internal temperature under operation and compare with component limits. A cool-feeling outer wall is not a complete check. Drilling holes or adding fans can admit dirt and water; solutions must suit the design rather than trading heat problems for moisture problems.\n\n### Investigate condensation and water paths\n\nTemperature changes can cause moisture on cold surfaces; a closed lid does not establish permanent dryness. Record occurrence time, overnight conditions, gaskets and entries, then seek competent assessment. Distinguish ingress from condensation because responses differ. Do not open energized equipment to wipe it, or improvise desiccants, drains or heaters without instructions and assessment.\n\n### Include inspection in handover\n\nAfter manufacturer-compliant assembly, visually inspect cables, closure, runoff routing and isolation. Protection tests must follow suitable procedures; do not hose energized electronics. Retain enclosure and accessory models, baseline photos and modification records. Recheck after relocation, cable changes, severe rain or repair. The illustration is neither an engineering drawing nor evidence of an IP-rated assembly; the aim is to identify what needs verification.",
    "faqsVi": [
      {
        "question": "Hộp có nhãn IP tốt thì tự khoan thêm lỗ được không?",
        "answer": "Chỉ theo cấu hình và phụ kiện được hướng dẫn. Khoan hoặc lắp khác thiết kế có thể ảnh hưởng mức bảo vệ của cụm."
      },
      {
        "question": "Có nên đặt cảm biến nhiệt không khí trong hộp để khỏi ướt?",
        "answer": "Không nếu mục tiêu là đo không khí quanh cây. Cần đầu đo, chụp che và vị trí phù hợp nhiệm vụ, tách khỏi nhiệt của bộ điện."
      },
      {
        "question": "Hút ẩm có sửa được mọi hiện tượng nước trong hộp?",
        "answer": "Không. Trước hết xác định ngưng tụ hay xâm nhập, rồi xử lý đúng thiết kế. Vật hút ẩm không thay thế gioăng hoặc đầu cáp phù hợp."
      }
    ],
    "faqsEn": [
      {
        "question": "Can I drill extra holes in a well-rated box?",
        "answer": "Only under the specified configuration and accessories. Unspecified drilling or assembly can affect protection."
      },
      {
        "question": "Should I put an air-temperature probe inside to keep it dry?",
        "answer": "Not when measuring air around plants. Use a suitable probe, shield and location separate from electrical heat."
      },
      {
        "question": "Will desiccant solve every wet enclosure?",
        "answer": "No. Identify condensation versus ingress and address the design; desiccant does not replace suitable gaskets or cable entries."
      }
    ],
    "urbanSafetyNoticeVi": "Cô lập nguồn trước mở hộp; pin và tụ có thể còn năng lượng sau tắt. Đấu nối, thử bảo vệ và xử lý điện ngoài trời cần người có chuyên môn, không làm theo ảnh minh họa.",
    "urbanSafetyNoticeEn": "Isolate before opening; batteries and capacitors can retain energy. Outdoor wiring, protection testing and repairs require competent work, not instructions inferred from an illustration.",
    "references": [
      {
        "title": "Climate Control Products — General Information",
        "url": "https://www.hammfg.com/electrical/products/climate/cooling-information",
        "source": "Hammond Manufacturing — manufacturer guidance"
      },
      {
        "title": "Liquid-Tight Cordgrips (Nylon) — 1427NCG Series",
        "url": "https://www.hammfg.com/electronics/small-case/accessories/1427ncg",
        "source": "Hammond Manufacturing — product documentation"
      }
    ],
    "relatedArticleSlugs": [
      "tu-che-cam-bien-do-am-dat-esp32",
      "dat-cam-bien-nhiet-do-do-am-vuon",
      "tinh-nguon-dien-tuoi-nang-luong-mat-troi"
    ]
  },
  {
    "id": "art-smart-ops-quat-dao-gio-hay-quat-hut-goc-trong",
    "slug": "quat-dao-gio-hay-quat-hut-goc-trong",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "anh-sang-vi-khi-hau",
    "titleVi": "Quạt đảo gió hay quạt hút: chọn đúng việc cho góc trồng kín",
    "titleEn": "Circulation or exhaust fans: choose the right job for an enclosed growing area",
    "subtitleVi": "Phân biệt trộn không khí quanh tán với đưa khí ra khỏi không gian",
    "subtitleEn": "Distinguish canopy air mixing from exchanging air with the surroundings",
    "excerptVi": "Khảo sát điểm bí gió, đường khí vào–ra và dữ liệu nhiệt/ẩm để chọn cách thông gió; kiểm tra đáp ứng cây thay vì chỉ tăng tốc quạt.",
    "excerptEn": "Survey stagnant areas, inlet/outlet paths and temperature/humidity records to choose ventilation and check plant response rather than simply increasing fan speed.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/quat-dao-gio-hay-quat-hut-goc-trong/cover.webp",
    "coverImageAltVi": "Quạt có lồng bảo vệ đặt trên tầng tán trong góc trồng, có cửa thông gió riêng phía trên.",
    "coverImageAltEn": "A guarded circulation fan above a growing canopy with a separate upper ventilation opening.",
    "coverImageCaptionVi": "Minh họa AI: Quạt có lồng bảo vệ đặt trên tầng tán trong góc trồng, có cửa thông gió riêng phía trên. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A guarded circulation fan above a growing canopy with a separate upper ventilation opening. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Quạt đảo gió",
      "Thông gió",
      "Vi khí hậu",
      "Vườn trong nhà"
    ],
    "directAnswerSnippetVi": "Quạt đảo gió chủ yếu trộn không khí bên trong; quạt hút cần đường khí bù để trao đổi với bên ngoài. Muốn chọn đúng, xác định vấn đề là phân bố không đều hay tích nhiệt/ẩm, đo trong và ngoài rồi kiểm tra sau thay đổi. Quạt không tự bảo đảm hạ nhiệt, giảm RH hoặc phòng hết bệnh trong mọi điều kiện.",
    "directAnswerSnippetEn": "Circulation fans mainly mix internal air; exhaust fans need replacement-air paths to exchange it with the surroundings. Identify uneven conditions versus accumulated heat/moisture, measure inside and outside and check changes. Fans do not guarantee cooling, lower RH or disease prevention in every situation.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Nhiệt không khí đối chiếu",
          "labelEn": "Compared air temperatures",
          "value": "Tᵢ / Tₒ (°C)",
          "noteVi": "Đo có che bức xạ, cùng thời điểm; không dùng số khí nóng sát quạt thay nhiệt cả vùng.",
          "noteEn": "Measure with radiation shielding at the same time; a local hot reading does not represent the entire area."
        },
        {
          "labelVi": "Nhiệt và ẩm đi cùng nhau",
          "labelEn": "Temperature and humidity together",
          "value": "°C + % RH",
          "noteVi": "RH thay đổi theo nhiệt; ghi cả hai trước diễn giải giảm ẩm.",
          "noteEn": "RH depends on temperature; retain both before interpreting moisture reduction."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Khoanh vùng vấn đề",
        "description": "Ghi điểm nóng/bí gió, cửa vào–ra, đèn và mật độ tán; chọn vài điểm đo đại diện."
      },
      {
        "step": 2,
        "title": "Đo cùng bối cảnh",
        "description": "Ghi nhiệt và RH trong/ngoài cùng thời gian, đánh dấu mưa, tưới và giờ đèn."
      },
      {
        "step": 3,
        "title": "Thử một thay đổi",
        "description": "Bố trí quạt hoặc mở đường khí theo điều kiện cho phép, giữ các yếu tố khác gần tương đồng và kiểm tra cây."
      },
      {
        "step": 4,
        "title": "Kiểm tra điều khiển",
        "description": "Nếu tự động, thử ngưỡng, vùng trễ, đầu đo lỗi và cách tắt tay; ghi kết quả cùng tiếng ồn."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Define the problem area",
        "description": "Map hot/stagnant areas, openings, lights and canopy density; select representative measurement points."
      },
      {
        "step": 2,
        "title": "Measure with context",
        "description": "Record inside/outside temperature and RH together and mark rain, watering and lighting."
      },
      {
        "step": 3,
        "title": "Trial one change",
        "description": "Reposition fans or permitted openings while keeping other factors comparable and inspecting plants."
      },
      {
        "step": 4,
        "title": "Verify controls",
        "description": "If automated, test thresholds, hysteresis, probe failures and manual shutdown; retain results and noise observations."
      }
    ],
    "deepContentVi": "### Chọn câu hỏi trước khi chọn quạt\n\nMột góc kệ nóng hơn phần còn lại, lá lâu khô và không khí toàn phòng nóng là ba vấn đề có thể cần cách xử lý khác nhau. Ghi vị trí cây, cửa, tường nóng, đèn và nguồn nước; quan sát lúc bật đèn, buổi trưa và ban đêm. Không lấy một đầu đo ở sát cửa rồi kết luận mọi tầng tán đã thông thoáng. Đánh dấu điểm cần cải thiện và kết quả mong muốn, như giảm chênh giữa hai tầng kệ, thay vì chỉ đặt mục tiêu “gió mạnh hơn”.\n\n### Đảo gió không đồng nghĩa đưa khí ẩm ra ngoài\n\nTài liệu UAF phân biệt dòng khí tuần hoàn với trao đổi khí. Quạt đảo giúp trộn khí trong vùng nhưng không tự tạo đường thoát cho nhiệt và hơi nước. Quạt hút cần khí bù đi vào được; nếu các lối bị chặn, lưu lượng thực khác thông số ở điều kiện thử. Một quạt chỉ chạy vòng trong phòng kín không thay chức năng hút/xả. Ngược lại, hút khí ở một góc chưa chắc giải quyết điểm tù đọng trong tầng lá dày.\n\n### Đọc điều kiện ngoài và trong cùng lúc\n\nKhông khí ngoài có thể nóng hoặc mang nhiều hơi nước; không thể mặc định hút vào luôn hạ nhiệt hay làm khô. RH còn phụ thuộc nhiệt, nên so RH đơn lẻ dễ dẫn đến kết luận sai về lượng ẩm. Ghi nhiệt độ và RH cùng thời gian ở các điểm đại diện bằng phương pháp phù hợp. Ban công hở khác nhà kính hoặc phòng có điều hòa; bài này chỉ dùng nguyên tắc luồng khí từ tài liệu nhà kính, không chuyển nguyên định mức quạt hay số lần trao đổi khí sang căn hộ.\n\n### Bố trí để kiểm tra được tác dụng\n\nChọn thiết bị đúng môi trường, có lồng bảo vệ và cách cố định chắc chắn theo hãng. Giữ luồng không khí không bị đồ đạc, rèm hoặc tán dày chặn; tránh thổi liên tục mạnh vào một nhóm cây non. Không dùng khói đốt, hương hay hóa chất để tự kiểm tra đường khí trong phòng trồng. Thử một thay đổi mỗi lần, giữ lịch tưới và đèn tương đương, theo dõi cây cùng số đo. Ghi cả tiếng ồn và ảnh hưởng đến người sử dụng, vì đây là thiết bị trong không gian sống.\n\n### Tự động hóa sau khảo sát, không trước\n\nNếu có bộ điều khiển, đặt giới hạn theo cây, môi trường và thiết bị; dùng vùng trễ hoặc thời gian tối thiểu phù hợp để tránh bật tắt liên tục. Kiểm tra dữ liệu quá hạn và cách chuyển sang tay khi đầu đo lỗi. Đừng diễn giải một đồ thị RH đẹp thành bằng chứng bệnh cây đã được loại trừ. Sau khi di chuyển kệ hoặc thay mật độ tán, khảo sát lại đường khí. Kết quả cần thể hiện điều kiện đo và phần chưa giải quyết, không chỉ ảnh quạt đang quay.",
    "deepContentEn": "### Choose a question before a fan\n\nA hot shelf corner, persistent leaf wetness and an overheated room are different problems. Map plants, openings, hot walls, lights and water, observing lamp-on periods, midday and night. One probe near a doorway cannot establish airflow throughout the canopy. Define a useful outcome, such as reducing differences between shelves, rather than simply demanding stronger wind.\n\n### Mixing does not necessarily remove moisture\n\nUAF distinguishes internal circulation from air exchange. A circulation fan mixes air but does not itself provide an outlet for heat or water vapor. Exhaust requires replacement air; blocked inlets change actual flow from test specifications. A fan recirculating a sealed room cannot replace extraction. Conversely, extracting at one corner may leave dense foliage stagnant.\n\n### Read indoor and outdoor conditions together\n\nOutside air can be hot or moisture-laden, so exchange does not always cool or dry the space. RH also depends on temperature; comparing RH alone can misrepresent moisture changes. Record temperature and RH simultaneously at representative points with appropriate methods. Open balconies differ from greenhouses or conditioned rooms. This guide borrows airflow principles, not greenhouse fan ratings or prescribed exchange rates for apartments.\n\n### Arrange a testable intervention\n\nUse environment-rated equipment with guards and secure manufacturer-approved mounting. Keep furniture, curtains and dense foliage from blocking paths, and avoid prolonged strong airflow directly onto seedlings. Do not use smoke, incense or chemicals to visualize air paths. Change one factor at a time while keeping lighting and watering comparable, and observe plants as well as sensors. Include noise and effects on occupants because this is a living space.\n\n### Automate after surveying\n\nFor controllers, set bounds for the crop, environment and equipment, with suitable hysteresis or minimum intervals to prevent rapid switching. Check stale-data handling and manual operation after sensor failure. A neat RH graph does not prove disease absence. Resurvey after moving shelves or changing canopy density. Report measurement conditions and unresolved issues rather than only a photograph of a spinning fan.",
    "faqsVi": [
      {
        "question": "Bật quạt có chắc giảm nhiệt không khí?",
        "answer": "Không. Quạt tuần hoàn không phải máy lạnh; kết quả phụ thuộc trao đổi khí, nguồn nhiệt và môi trường ngoài."
      },
      {
        "question": "RH giảm là đã lấy bớt nước khỏi không khí?",
        "answer": "Chưa chắc. RH có thể giảm khi nhiệt tăng; cần xem cả nhiệt độ và điều kiện đo trước kết luận."
      },
      {
        "question": "Có dùng cùng công suất quạt cho mọi kệ không?",
        "answer": "Không nên mặc định. Hình học vùng, tán, vật cản và đường khí khác nhau; chọn theo hướng dẫn và khảo sát thực."
      }
    ],
    "faqsEn": [
      {
        "question": "Will a fan definitely lower air temperature?",
        "answer": "No. A circulation fan is not refrigeration; results depend on air exchange, heat sources and outside conditions."
      },
      {
        "question": "Does lower RH prove moisture was removed?",
        "answer": "Not necessarily. RH can fall as temperature rises; consider temperature and measurement conditions."
      },
      {
        "question": "Can every shelf use the same fan rating?",
        "answer": "Do not assume so. Geometry, canopy, obstacles and paths differ; use guidance and actual checks."
      }
    ],
    "urbanSafetyNoticeVi": "Không đặt quạt/nguồn không phù hợp nơi ướt; cố định chắc và bảo vệ cánh. Thay đổi cửa, ống xuyên tường hay hệ thông gió tòa nhà cần được đánh giá riêng.",
    "urbanSafetyNoticeEn": "Keep unsuitable fans/supplies away from wet areas, secure equipment and guard blades. Building openings, wall penetrations and shared ventilation need separate assessment.",
    "references": [
      {
        "title": "Controlling the Greenhouse Environment",
        "url": "https://www.uaf.edu/ces/publications/database/gardening/controlling-greenhouse-environment.php",
        "source": "University of Alaska Fairbanks Cooperative Extension"
      },
      {
        "title": "Greenhouse: ventilation and shading",
        "url": "https://www.rhs.org.uk/garden-features/ventilation-and-shading-greenhouses",
        "source": "Royal Horticultural Society"
      }
    ],
    "relatedArticleSlugs": [
      "dat-cam-bien-nhiet-do-do-am-vuon",
      "luoi-che-nang-do-nhiet-anh-sang",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-ops-luoi-che-nang-do-nhiet-anh-sang",
    "slug": "luoi-che-nang-do-nhiet-anh-sang",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "anh-sang-vi-khi-hau",
    "titleVi": "Chọn lưới che nắng bằng số đo: cân bằng giảm nóng và đủ sáng",
    "titleEn": "Choose shade mesh with measurements: balance heat protection and useful light",
    "subtitleVi": "So sánh tại tán, cùng bối cảnh, trước khi chọn tỷ lệ che",
    "subtitleEn": "Compare at canopy height under comparable conditions before choosing shading",
    "excerptVi": "Một cách thử che trên diện tích nhỏ: đo ánh sáng và nhiệt, ghi thời gian nắng và theo dõi cây; không chọn lưới chỉ theo phần trăm trên nhãn.",
    "excerptEn": "Trial shading over a small area by measuring light and temperature, recording sun duration and observing plants rather than choosing from a label percentage alone.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/luoi-che-nang-do-nhiet-anh-sang/cover.webp",
    "coverImageAltVi": "Các chậu cây dưới lưới che được đỡ gọn, cạnh máy đo sáng và chụp cảm biến nhiệt.",
    "coverImageAltEn": "Potted plants beneath neatly supported shade mesh beside a light meter and shielded air sensor.",
    "coverImageCaptionVi": "Minh họa AI: Các chậu cây dưới lưới che được đỡ gọn, cạnh máy đo sáng và chụp cảm biến nhiệt. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: Potted plants beneath neatly supported shade mesh beside a light meter and shielded air sensor. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Lưới che nắng",
      "PPFD",
      "Nhiệt tại tán",
      "Thử che nắng"
    ],
    "directAnswerSnippetVi": "Xác định cây và giai đoạn, khảo sát ánh sáng cả ngày rồi thử che một phần với vị trí đo cố định. So sáng và nhiệt trong điều kiện tương đồng, giữ đường thông khí và theo dõi cây trước khi mở rộng. Phần trăm che trên nhãn không tự cho biết DLI tại tán hoặc số độ sẽ giảm.",
    "directAnswerSnippetEn": "Identify species and stage, survey daily light, then trial partial shading with fixed measurement positions. Compare light and heat under comparable conditions, preserve airflow and observe plants before expanding. A shading percentage does not specify canopy DLI or a guaranteed temperature reduction.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Giảm ánh sáng biểu kiến",
          "labelEn": "Apparent light reduction",
          "value": "(1 − Pₛ / Pᵣ) × 100%",
          "noteVi": "Pₛ và Pᵣ phải đo với phương pháp, thời điểm và bối cảnh so sánh được; không phải chứng nhận nhãn lưới.",
          "noteEn": "Pₛ and Pᵣ need comparable methods, timing and conditions; not a certification of the mesh label."
        },
        {
          "labelVi": "DLI",
          "labelEn": "Daily light integral",
          "value": "mol/m²/day",
          "noteVi": "Cần thông tin cả ngày; một lần đo PPFD không thay thế lượng photon tích lũy.",
          "noteEn": "Requires daily information; one PPFD sample does not replace accumulated photons."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Ghi cây và lịch nắng",
        "description": "Xác định loài/giai đoạn, nước vùng rễ, giờ nắng và vị trí tham chiếu trước khi chọn tỷ lệ che."
      },
      {
        "step": 2,
        "title": "Thử diện tích nhỏ",
        "description": "Lắp tạm theo phương án an toàn đã xác nhận, giữ thông khí và vị trí đo ngang tán."
      },
      {
        "step": 3,
        "title": "Đo có đối chiếu",
        "description": "Ghi PPFD hoặc đơn vị thực dùng, nhiệt và điều kiện mây ở hai vùng; nêu hạn chế khi không đo đồng thời."
      },
      {
        "step": 4,
        "title": "Đánh giá rồi điều chỉnh",
        "description": "Xem sáng cả ngày cùng đáp ứng cây, đổi một yếu tố mỗi lần và đo lại sau thay mùa hoặc đổi bố trí."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Record crops and exposure",
        "description": "Identify species/stage, root-zone water, sunlight timing and a reference area before selecting shade."
      },
      {
        "step": 2,
        "title": "Trial a small area",
        "description": "Use a verified safe temporary arrangement with airflow and fixed canopy-level measurements."
      },
      {
        "step": 3,
        "title": "Measure with a reference",
        "description": "Log actual light units, temperature and clouds in both areas; note non-simultaneous sampling limits."
      },
      {
        "step": 4,
        "title": "Evaluate and adjust",
        "description": "Review daily light and crop response, change one factor at a time and remeasure after seasonal or layout changes."
      }
    ],
    "deepContentVi": "### Xác định vấn đề thật sự của cây\n\nLá héo giữa trưa, chậu nóng và cháy lá không tự dẫn đến cùng một giải pháp. Kiểm tra nước vùng rễ, điều kiện thoát nước, thay đổi vị trí và khả năng thích nghi của cây trước khi kết luận nắng quá mạnh. Ghi loài, giai đoạn, giờ nhận nắng trực tiếp và bóng tòa nhà. Một khu chỉ có nắng ngắn nhưng nền tường tích nhiệt khác với khu nhận nắng nhiều giờ. Mục tiêu là điều chỉnh môi trường phù hợp, không che càng nhiều càng tốt.\n\n### Đọc nhãn như thông số cần đối chiếu\n\nMàu, cấu trúc và tỷ lệ che công bố giúp so sản phẩm trong điều kiện thử tương ứng, nhưng sau lắp còn phụ thuộc hướng nắng, khoảng cách, mép hở và vật cản. RHS bàn về kết hợp che với thông gió trong nhà kính; vườn chậu cần kiểm tra riêng hình học và gió tại chỗ. Không chuyển lịch che theo mùa ở Anh thành lịch cố định cho miền Nam hoặc miền Bắc Việt Nam. Hỏi rõ vật liệu, giới hạn sử dụng và phương án cố định phù hợp nơi lắp.\n\n### Thiết kế một phép so sánh nhỏ\n\nChọn vùng thử và vùng tham chiếu tương đồng, đo tại độ cao tán với thiết bị và đơn vị thống nhất. Hai đầu đo phù hợp có thể ghi cùng lúc; nếu chỉ có một máy, luân phiên trong khoảng điều kiện ít đổi và ghi hạn chế đó. Nắng thay đổi nhanh giữa hai lần đọc có thể làm tỷ lệ giảm ánh sáng sai lệch. Công thức một trừ PPFD vùng che chia PPFD tham chiếu chỉ là so sánh tại chỗ, không xác nhận chính xác thông số của nhà sản xuất.\n\n### Theo dõi nhiệt, sáng và cây cùng nhau\n\nĐo nhiệt không khí bằng đầu có che bức xạ; đầu cảm biến phơi nắng sẽ trộn thêm ảnh hưởng bức xạ vào số đọc. Không coi nhiệt không khí là nhiệt lá. Đồng thời ghi sáng theo ngày, vì giảm một đỉnh giữa trưa có thể làm thiếu lượng sáng tích lũy nếu che suốt ngày. Tài liệu Purdue giải thích DLI; dùng nó để hiểu lượng photon, không suy chỉ từ số giờ thấy nắng hoặc số watt đèn. Quan sát hình thái và tốc độ phát triển, ghi cả phản ứng không thuận lợi.\n\n### Chỉ mở rộng khi bố trí có thể duy trì\n\nGiữ thông khí và lối thoát nước, kiểm tra lưới võng, điểm cọ dây và khả năng tháo theo yêu cầu thời tiết. Không gắn lưới vào lan can hoặc tạo tải gió cho cấu kiện chưa được đánh giá; đây không phải bài thiết kế giàn che. Khi cây lớn hoặc đổi mùa, đo lại thay vì giữ nguyên tỷ lệ che cũ. Lưu ảnh bố trí, ngày thử và các số đo để quyết định che theo vùng hoặc thời điểm, không cam kết một mức giảm nhiệt chung cho mọi ban công.",
    "deepContentEn": "### Identify the actual plant problem\n\nMidday wilt, a hot container and scorched foliage do not automatically require the same response. Check root-zone water, drainage, relocation and acclimation before concluding excessive light. Record species, stage, direct-sun timing and building shade. A briefly sunlit corner beside a heat-storing wall differs from hours of exposure. The goal is a suitable environment rather than maximum shade.\n\n### Treat labels as specifications to verify\n\nColor, structure and published shade percentage help compare products under stated tests; actual installation also involves sun angle, distance, edges and obstructions. RHS discusses shading with greenhouse ventilation, while pot gardens need site-specific geometry and airflow checks. Do not transfer British seasonal shading dates into fixed schedules for northern or southern Vietnam. Ask about material limits and suitable mounting.\n\n### Design a small comparison\n\nChoose comparable trial and reference areas and measure at canopy height using consistent instruments and units. Matched probes can record simultaneously; with one meter, alternate during relatively stable conditions and document that limitation. Rapid sunlight changes can distort reduction estimates. One minus shaded PPFD divided by reference PPFD is a local comparison, not verification of a manufacturer's rating.\n\n### Observe temperature, light and plants together\n\nMeasure air temperature with radiation shielding; sun-exposed probes add radiation effects to readings. Air temperature is not leaf temperature. Also log daily light: reducing a midday peak may reduce total delivery excessively if shading remains all day. Purdue explains DLI as accumulated photons, not a quantity inferred solely from sun hours or lamp watts. Observe growth and form, documenting adverse responses too.\n\n### Expand only a maintainable arrangement\n\nPreserve airflow and drainage and check sagging, cable abrasion and removal provisions for weather conditions. Do not attach mesh to railings or impose wind loads on unassessed structures; this is not a shade-frame design. Remeasure as crops grow and seasons change. Save layout photos, dates and readings to decide where and when to shade, without promising a universal temperature reduction.",
    "faqsVi": [
      {
        "question": "Lưới che 50% nghĩa là nhiệt giảm 50%?",
        "answer": "Không. Tỷ lệ che ánh sáng không chuyển trực tiếp thành phần trăm giảm nhiệt, và còn phụ thuộc cách đo, gió, môi trường."
      },
      {
        "question": "Đo lux thay PPFD có được không?",
        "answer": "Có thể ghi so sánh tương đối với cùng phương pháp và nguồn sáng, nhưng phải giữ đúng nhãn đơn vị, không dùng một hệ số chung để khẳng định DLI."
      },
      {
        "question": "Có nên che kín cả bốn phía?",
        "answer": "Không mặc định. Cần xét thông khí, ánh sáng, nước và tác động gió; che kín có thể tạo vấn đề mới."
      }
    ],
    "faqsEn": [
      {
        "question": "Does 50% shade mean 50% lower temperature?",
        "answer": "No. Light shading does not translate directly into a temperature percentage; measurement, airflow and surroundings matter."
      },
      {
        "question": "Can I use lux instead of PPFD?",
        "answer": "Relative comparisons may help with a consistent method and source, but label units correctly and do not claim DLI from a universal conversion."
      },
      {
        "question": "Should I close all sides with mesh?",
        "answer": "Not automatically. Consider airflow, light, water and wind effects; enclosure can create new problems."
      }
    ],
    "urbanSafetyNoticeVi": "Cố định giàn/lưới cần đánh giá riêng về tải gió và vị trí neo. Không leo ngoài ban công hoặc khoan cấu kiện theo ảnh minh họa; giữ lối thoát và thiết bị điện an toàn.",
    "urbanSafetyNoticeEn": "Frames, mesh and anchors need separate wind-load and mounting assessment. Do not climb outside balconies or drill structures from illustrations; preserve exits and electrical safety.",
    "references": [
      {
        "title": "Greenhouse: ventilation and shading",
        "url": "https://www.rhs.org.uk/garden-features/ventilation-and-shading-greenhouses",
        "source": "Royal Horticultural Society"
      },
      {
        "title": "Measuring Daily Light Integral in a Greenhouse",
        "url": "https://ag.purdue.edu/department/hla/extension/extension-publications-library/ext-pubs/ho-238-w.html",
        "source": "Purdue Extension"
      }
    ],
    "relatedArticleSlugs": [
      "do-anh-sang-ban-cong-trong-mot-ngay",
      "dat-cam-bien-nhiet-do-do-am-vuon",
      "quat-dao-gio-hay-quat-hut-goc-trong"
    ]
  },
  {
    "id": "art-smart-ops-ph-thuy-canh-tang-do-kiem-nuoc",
    "slug": "ph-thuy-canh-tang-do-kiem-nuoc",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "thuy-canh-thong-minh",
    "titleVi": "pH bồn thủy canh tăng trở lại: kiểm tra nước nguồn và độ kiềm",
    "titleEn": "Hydroponic pH rising again: investigate source water and alkalinity",
    "subtitleVi": "Xác minh phép đo trước khi tăng lượng chất chỉnh pH",
    "subtitleEn": "Verify the measurement before increasing pH adjustment",
    "excerptVi": "Phân biệt pH với độ kiềm, lập chuỗi đo nước nguồn–dung dịch–sau bổ sung và chuẩn bị thông tin khi cần xét nghiệm nước.",
    "excerptEn": "Distinguish pH from alkalinity, log source/mixed/post-refill readings and prepare useful information for water testing.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/ph-thuy-canh-tang-do-kiem-nuoc/cover.webp",
    "coverImageAltVi": "Chai mẫu nước, bút đo pH và cốc lấy mẫu trên bàn khô cạnh hệ thủy canh có nắp.",
    "coverImageAltEn": "Water-sample bottles, a pH meter and sampling cups on a dry bench beside a covered hydroponic system.",
    "coverImageCaptionVi": "Minh họa AI: Chai mẫu nước, bút đo pH và cốc lấy mẫu trên bàn khô cạnh hệ thủy canh có nắp. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: Water-sample bottles, a pH meter and sampling cups on a dry bench beside a covered hydroponic system. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "pH thủy canh",
      "Độ kiềm",
      "Nước nguồn",
      "Nhật ký dung dịch"
    ],
    "directAnswerSnippetVi": "Trước tiên kiểm tra bút, chuẩn và cách lấy mẫu. pH là trạng thái axit–kiềm tại lúc đo, còn độ kiềm mô tả khả năng trung hòa axit của nước; hai đại lượng không thay nhau. Ghi pH, EC, lần bổ sung nước và phân, kiểm tra độ kiềm nước nguồn rồi chọn cách quản lý phù hợp thay vì liên tục thêm chất chỉnh.",
    "directAnswerSnippetEn": "First verify the meter, standards and sampling. pH describes acidity/alkalinity at measurement, while alkalinity describes acid-neutralizing capacity; they are not interchangeable. Log pH, EC, water and nutrient additions, assess source alkalinity and select appropriate management instead of repeatedly adding adjuster.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "pH",
          "labelEn": "pH",
          "value": "pH",
          "noteVi": "Ghi thời điểm, mẫu, nhiệt và tình trạng bút; không suy độ kiềm từ giá trị này.",
          "noteEn": "Record time, sample, temperature and meter status; do not infer alkalinity from pH."
        },
        {
          "labelVi": "Độ kiềm",
          "labelEn": "Alkalinity",
          "value": "mg/L as CaCO₃",
          "noteVi": "Đơn vị thường gặp trên phiếu xét nghiệm; xác nhận cách biểu thị để không nhầm với EC/TDS.",
          "noteEn": "A common reporting basis; confirm units rather than confusing it with EC/TDS."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Kiểm tra bút và mẫu",
        "description": "Xác minh chuẩn, vệ sinh, nhiệt và cách lấy mẫu; đánh dấu số đọc chưa tin cậy trước khi chỉnh bồn."
      },
      {
        "step": 2,
        "title": "Ghi chuỗi nước và thao tác",
        "description": "Lưu pH/EC, lần pha, bổ sung và lượng thực dùng, cùng nguồn nước và thời điểm."
      },
      {
        "step": 3,
        "title": "Kiểm tra độ kiềm đúng đơn vị",
        "description": "Dùng phương pháp phù hợp hoặc hỏi phòng thử nghiệm về lấy mẫu và đơn vị quy về CaCO₃."
      },
      {
        "step": 4,
        "title": "Thử phương án quản lý",
        "description": "Theo hướng dẫn phù hợp cây/hệ, ghi lượng chỉnh, trộn và đo lại; nhờ chuyên môn nếu biến động lặp lại."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Verify meter and sample",
        "description": "Check standards, cleanliness, temperature and sampling; flag doubtful readings before adjusting."
      },
      {
        "step": 2,
        "title": "Log water and actions",
        "description": "Record pH/EC, mixing, refills and actual additions with source and timestamps."
      },
      {
        "step": 3,
        "title": "Check alkalinity and units",
        "description": "Use an appropriate method or ask a laboratory about sampling and CaCO₃-equivalent units."
      },
      {
        "step": 4,
        "title": "Trial management adjustments",
        "description": "Follow crop/system guidance, record additions, mix and remeasure; seek help for recurring changes."
      }
    ],
    "deepContentVi": "### Xác nhận đây là biến động thật\n\nMột số đọc tăng có thể là phản ứng của bồn, nhưng cũng có thể liên quan bút bẩn, chuẩn không phù hợp hoặc mẫu chưa trộn đều. Kiểm tra theo hướng dẫn bút, dùng dung dịch chuẩn còn hạn và cốc sạch, chờ ổn định theo quy trình. Ghi mẫu được lấy ở đâu, trước hay sau bổ sung nước, thời điểm và nhiệt độ. Không chỉnh bồn theo một lần nhúng vội rồi xem lần đo kế tiếp là bằng chứng dung dịch “tự bật pH”.\n\n### pH và độ kiềm trả lời hai việc khác nhau\n\npH cho biết trạng thái axit–kiềm tại thời điểm đo. Độ kiềm liên quan khả năng trung hòa axit, thường được báo theo mg/L quy về CaCO₃; đây không phải lượng đá vôi thực đã cho vào bồn. Hai nguồn nước có pH gần nhau vẫn có thể cần lượng chỉnh khác nhau. OSU tách pH, độ kiềm và nồng độ muối trong quản lý dung dịch. EC cao hay thấp cũng không thay phép đo độ kiềm, và con số TDS trên bút không phải xét nghiệm thành phần.\n\n### Theo dõi theo chuỗi, không theo trí nhớ\n\nLập bảng gồm nước nguồn, dung dịch mới pha sau trộn và các lần kiểm tra tiếp theo. Mỗi lần bổ sung ghi lượng nước, loại dinh dưỡng, lượng dùng, thay cây hoặc thay giá thể. Đối chiếu biến động với sự kiện, không kết luận một quan hệ xuất hiện cùng lúc là nguyên nhân chắc chắn. Cây, loại phân, môi trường rễ và các thay đổi sinh học đều có thể liên quan. Nếu nước nguồn vừa đổi hoặc biến động lặp lại, giữ lịch sử đó để người tư vấn đánh giá.\n\n### Khi cần gửi mẫu nước\n\nTrao đổi trước với phòng thử nghiệm về mẫu nước nguồn hay dung dịch, chai, thời gian bảo quản và chỉ tiêu cần kiểm tra. Hỏi cách báo độ kiềm, EC, pH và thành phần nước liên quan nhu cầu của hệ; không tự áp bảng giới hạn của một nguồn cho mọi cây và giai đoạn. Kèm thông tin loại hệ, nước đầu vào và công thức đang dùng để diễn giải kết quả. Bài viết không xác nhận chất lượng nước chỉ từ một ảnh phiếu hay một số pH.\n\n### Điều chỉnh theo quy trình, không đuổi theo từng số lẻ\n\nChọn khoảng quản lý theo cây, giai đoạn, dinh dưỡng và hệ cụ thể. Khi đã xác nhận phép đo, chỉ dùng sản phẩm và quy trình phù hợp, ghi lượng chỉnh và đo lại sau trộn theo hướng dẫn. Không lấy một liều axit trên mạng để dùng cho bồn khác; nước nguồn và nồng độ sản phẩm có thể khác. Nếu cần đổi nước, phối nguồn hoặc thiết bị xử lý, đánh giá cả EC, thành phần và cách duy trì. Mục tiêu là quy trình ổn định có kiểm tra, không ép mọi mẫu về một số duy nhất.",
    "deepContentEn": "### Confirm that the change is real\n\nA rise may reflect reservoir behavior, but also dirty probes, unsuitable standards or incompletely mixed samples. Follow meter instructions, use fresh appropriate standards and clean cups, and allow stabilization. Record sampling location, timing relative to refilling and temperature. Do not adjust from one hurried dip and treat the next reading as proof that pH spontaneously rebounded.\n\n### pH and alkalinity answer different questions\n\npH describes acid–base conditions at measurement. Alkalinity concerns acid-neutralizing capacity and is often reported as mg/L as CaCO₃; this does not mean limestone was physically added. Sources with similar pH can require different adjustment. OSU treats pH, alkalinity and salt concentration separately. EC and a meter's TDS display cannot replace alkalinity or compositional analysis.\n\n### Log a sequence rather than relying on memory\n\nRecord source water, freshly mixed solution and later checks. Log refill volumes, nutrient type and amount, plant or medium changes. Compare readings with events without treating coincidence as confirmed causation. Plants, fertilizer type, root conditions and biological changes can contribute. Retain source-water changes and recurring patterns for advice.\n\n### Prepare useful water samples\n\nAsk the laboratory whether it needs source or nutrient samples, which bottles to use, holding times and relevant tests. Confirm alkalinity reporting, EC, pH and composition needed for the system; do not apply one source's limits universally. Supply system type, input water and nutrient recipe to support interpretation. This article cannot certify water from a report photograph or one pH value.\n\n### Follow a procedure rather than chasing decimals\n\nChoose management ranges for crop, stage, nutrients and system. After verification, use suitable products and procedures, logging adjustments and rechecking after instructed mixing. An online acid dose cannot be transferred to another tank because water and product concentrations differ. Water replacement, source blending or treatment equipment also require composition, EC and maintenance assessment. Aim for a verified stable process, not forcing every sample to one number.",
    "faqsVi": [
      {
        "question": "Nước pH 7 có nghĩa độ kiềm thấp?",
        "answer": "Không thể kết luận. Cần phép đo độ kiềm riêng với đơn vị và phương pháp được xác định."
      },
      {
        "question": "Có thể lấy EC để tính lượng axit không?",
        "answer": "Không. EC không xác định khả năng trung hòa axit hay thành phần nước; cần nước, sản phẩm và quy trình phù hợp."
      },
      {
        "question": "Có nên chỉnh pH nhiều lần liên tiếp?",
        "answer": "Trước hết xác minh bút và chờ dung dịch trộn, ổn định theo hướng dẫn. Chỉnh liên tục trên số chưa xác nhận có thể làm vượt khoảng mục tiêu."
      }
    ],
    "faqsEn": [
      {
        "question": "Does pH 7 mean low alkalinity?",
        "answer": "No. Alkalinity requires its own defined measurement and units."
      },
      {
        "question": "Can EC determine an acid dose?",
        "answer": "No. EC does not establish acid-neutralizing capacity or composition; appropriate water, product and procedure information is needed."
      },
      {
        "question": "Should I adjust pH repeatedly in quick succession?",
        "answer": "First verify the meter and allow instructed mixing/stabilization. Repeated adjustments to unverified readings can overshoot."
      }
    ],
    "urbanSafetyNoticeVi": "Không pha axit với chlorine, chất tẩy hoặc các chất chỉnh khác. Tuân thủ nhãn, bảo hộ và bảo quản hóa chất; bài không cung cấp công thức pha liều xử lý cho nước chưa xét nghiệm.",
    "urbanSafetyNoticeEn": "Do not mix acids with chlorine, cleaners or other adjusters. Follow labels, PPE and chemical storage instructions; this article gives no treatment-dose recipe for untested water.",
    "references": [
      {
        "title": "Electrical Conductivity and pH Guide for Hydroponics",
        "url": "https://extension.okstate.edu/fact-sheets/electrical-conductivity-and-ph-guide-for-hydroponics",
        "source": "Oklahoma State University Extension"
      },
      {
        "title": "Small-scale hydroponics",
        "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics",
        "source": "University of Minnesota Extension"
      }
    ],
    "relatedArticleSlugs": [
      "but-ph-ec-thuy-canh-hieu-chuan",
      "theo-doi-bon-thuy-canh-canh-bao",
      "ve-sinh-reu-can-he-thuy-canh"
    ]
  },
  {
    "id": "art-smart-ops-ve-sinh-reu-can-he-thuy-canh",
    "slug": "ve-sinh-reu-can-he-thuy-canh",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "thuy-canh-thong-minh",
    "titleVi": "Rêu và cặn trong hệ thủy canh: kiểm tra, vệ sinh và ghi lịch giữa các vụ",
    "titleEn": "Algae and deposits in hydroponics: inspect, clean and record between crop cycles",
    "subtitleVi": "Tách làm sạch cơ học với xử lý vệ sinh và sửa nguyên nhân tái phát",
    "subtitleEn": "Separate mechanical cleaning, sanitation and correction of recurring causes",
    "excerptVi": "Quy trình chuyển vụ cho hệ nhỏ: ghi điểm bám bẩn, tháo theo hãng, làm sạch, chọn bước vệ sinh phù hợp và kiểm tra lại trước trồng.",
    "excerptEn": "A small-system changeover procedure: map deposits, dismantle as instructed, clean, select suitable sanitation and verify before replanting.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/ve-sinh-reu-can-he-thuy-canh/cover.webp",
    "coverImageAltVi": "Bồn và máng thủy canh rỗng đã ngắt điện được làm sạch cơ học bằng bàn chải mềm.",
    "coverImageAltEn": "An empty isolated hydroponic reservoir and channel undergoing mechanical cleaning with a soft brush.",
    "coverImageCaptionVi": "Minh họa AI: Bồn và máng thủy canh rỗng đã ngắt điện được làm sạch cơ học bằng bàn chải mềm. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: An empty isolated hydroponic reservoir and channel undergoing mechanical cleaning with a soft brush. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Vệ sinh thủy canh",
      "Rêu tảo",
      "Cặn dinh dưỡng",
      "Chuyển vụ"
    ],
    "directAnswerSnippetVi": "Tách vệ sinh giữa vụ khỏi xử lý khi rễ vẫn trong hệ. Sau thu hoạch, cô lập điện, tháo và làm sạch cặn hữu cơ theo vật liệu; bước khử khuẩn cần sản phẩm, thời gian tiếp xúc và tráng theo nhãn. Kiểm tra ánh sáng lọt bồn, cặn nước và đường hồi để giảm tái phát. Nước trong hoặc hết màu xanh không chứng minh vô trùng hay rau an toàn.",
    "directAnswerSnippetEn": "Distinguish between-cycle sanitation from work around living roots. After harvest, isolate power, dismantle and remove organic debris appropriately; sanitizing needs compatible products, contact time and rinsing under label instructions. Investigate light ingress, mineral deposits and returns. Clear water or absence of green growth does not establish sterility or produce safety.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Hồ sơ chuyển vụ",
          "labelEn": "Changeover record",
          "value": "Batch ID + date",
          "noteVi": "Ghi vị trí, bước làm sạch, sản phẩm nếu dùng, tráng và người kiểm tra.",
          "noteEn": "Record location, cleaning, any products, rinsing and checker."
        },
        {
          "labelVi": "Kiểm tra dòng hồi",
          "labelEn": "Return-flow verification",
          "value": "L/min + time",
          "noteVi": "Đối chiếu trước–sau trong cùng cấu hình; không lấy độ trong làm chỉ số khử khuẩn.",
          "noteEn": "Compare before/after in the same setup; water clarity is not a sanitizing indicator."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Khoanh thời điểm và ghi hiện trạng",
        "description": "Xác nhận đã thu hoạch, chụp vị trí bám, ghi lô và các phần được phép tháo; lập phương án thu nước xả."
      },
      {
        "step": 2,
        "title": "Cô lập và làm sạch",
        "description": "Ngắt nguồn, tháo theo hãng, lấy rễ/cặn và vệ sinh cơ học bằng dụng cụ tương thích rồi tráng theo quy trình."
      },
      {
        "step": 3,
        "title": "Thực hiện bước vệ sinh đã xác nhận",
        "description": "Nếu cần hóa chất, theo đúng nhãn về bề mặt, nồng độ, tiếp xúc, bảo hộ và tráng; không trộn sản phẩm."
      },
      {
        "step": 4,
        "title": "Thử chạy và ghi chuyển vụ",
        "description": "Kiểm tra rò, dòng hồi, che sáng và bơm; lưu ngày, sản phẩm, thay thế và điểm cần xem lại sau trồng."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Define timing and record conditions",
        "description": "Confirm harvest, photograph deposits, record batch and removable parts, and plan discharge collection."
      },
      {
        "step": 2,
        "title": "Isolate and clean",
        "description": "Isolate, dismantle as instructed, remove roots/debris and mechanically clean with compatible tools before required rinsing."
      },
      {
        "step": 3,
        "title": "Use a verified sanitation procedure",
        "description": "If chemicals are required, follow surface, concentration, contact, PPE and rinse instructions; never mix products."
      },
      {
        "step": 4,
        "title": "Test restart and log changeover",
        "description": "Check leaks, returns, light exclusion and pump operation; retain dates, products, replacements and post-planting checkpoints."
      }
    ],
    "deepContentVi": "### Trước tiên xác định hệ đang có cây hay đã trống\n\nViệc xử lý bồn giữa hai vụ không thể áp nguyên vào hệ đang có rễ sống. Đánh dấu lô, thời điểm và phạm vi có thể tháo theo hướng dẫn. Nếu cây vẫn trong hệ, ưu tiên giữ cấp nước/oxy phù hợp và hỏi quy trình vệ sinh cho giai đoạn đó; không tự chạy chất tẩy qua rễ để “diệt rêu”. Bài này tập trung vào chuyển vụ của hệ nhỏ đã thu hoạch, khi có thể cô lập và tiếp cận các bề mặt an toàn.\n\n### Ghi hiện trạng để tìm nguyên nhân, không đoán bằng màu\n\nChụp vị trí bám ở thành, nắp, máng, đường hồi và cửa hút bơm; ghi chỗ nhận sáng hoặc có nước đọng. Mảng xanh có thể liên quan tảo, cặn trắng có thể liên quan kết tủa, nhưng nhìn màu không xác định thành phần hoặc mức nguy hại. Giữ lịch nước, phân, pH/EC và lần vệ sinh trước. University of Minnesota mô tả ánh sáng lọt vào hệ cùng cặn hữu cơ và khoáng là những vấn đề cần quản lý; nếu tái phát, cần tìm điều kiện duy trì chúng.\n\n### Làm sạch trước bước xử lý vệ sinh\n\nCô lập điện, xả và thu dung dịch về nơi phù hợp, tháo chi tiết theo hãng. Loại rễ và cặn hữu cơ bằng dụng cụ không làm xước, cùng chất làm sạch tương thích nếu được hướng dẫn; rửa theo quy trình. Phân biệt phần bơm được phép mở hoặc ngâm với phần điện không được phép. Không cào mạnh làm hỏng bề mặt hoặc cố giữ ống đã nứt chỉ để giảm chi phí. Làm sạch giúp tiếp cận bề mặt, còn khử khuẩn là bước khác với điều kiện riêng.\n\n### Không sao chép liều hóa chất từ một nhãn khác\n\nNếu quy trình yêu cầu sản phẩm khử khuẩn, xác nhận phù hợp bề mặt, hệ, nồng độ, thời gian tiếp xúc, bảo hộ và cách tráng theo nhãn của đúng sản phẩm. Ghi lại tên, lô và ngày dùng. Hướng dẫn của nguồn nước ngoài không chứng minh mọi sản phẩm cùng hoạt chất bán trong nước có cùng nồng độ hay cách dùng. Không trộn chlorine với axit, ammonia hoặc chất tẩy khác. Khi không xác định được vật liệu hoặc quy trình, hỏi nhà cung cấp thay vì pha theo màu, mùi hoặc cảm giác sạch.\n\n### Kiểm tra chạy lại và sửa đường tái nhiễm\n\nLắp đúng, thử kín và dòng hồi bằng nước theo hướng dẫn trước khi pha lô mới. Kiểm tra đầu hút, điểm chết, nắp và vật liệu che sáng phù hợp; giữ được khả năng kiểm tra và trao đổi khí mà thiết kế yêu cầu. Ghi bộ phận thay và điểm chưa tiếp cận. Sau khi cho cây trở lại, theo dõi tái xuất hiện tại đúng vị trí, không chỉ nhìn nước trong bồn. Vệ sinh tốt không thay đánh giá an toàn thực phẩm hoặc chẩn đoán bệnh; mục tiêu của hồ sơ là truy nguyên và cải thiện quy trình.",
    "deepContentEn": "### Establish whether the system is empty\n\nBetween-cycle treatment cannot be copied into a reservoir with living roots. Identify the batch, timing and parts that may be dismantled. With plants present, preserve required water/oxygen supply and obtain an in-crop procedure; do not circulate cleaner through roots to remove algae. This guide addresses harvested small systems that can be isolated and accessed safely.\n\n### Record conditions instead of identifying deposits by color\n\nPhotograph walls, covers, channels, returns and pump intakes, marking light exposure and standing water. Green growth may involve algae and white deposits may involve precipitation, but color does not establish composition or hazard. Retain water, nutrient, pH/EC and cleaning histories. University of Minnesota discusses light penetration and organic/mineral deposits as management issues; recurrence requires investigating sustaining conditions.\n\n### Clean before sanitizing\n\nIsolate power, collect drained solution appropriately and dismantle according to instructions. Remove roots and debris with non-damaging tools and compatible cleaners if specified, then rinse as required. Distinguish pump parts permitted for opening or immersion from electrical sections. Do not scratch surfaces aggressively or retain cracked tubing solely to save money. Cleaning exposes surfaces; sanitation is a separate step with its own conditions.\n\n### Do not copy chemical doses between labels\n\nIf sanitation is required, confirm product suitability for surfaces and system, concentration, contact time, protection and rinsing under the exact label. Record product, lot and date. Foreign guidance does not establish that local products with the same active ingredient have the same strength or instructions. Never mix chlorine with acids, ammonia or other cleaners. Ask the supplier when material or procedure is unknown rather than dosing by color, smell or apparent cleanliness.\n\n### Verify restart and address recurring pathways\n\nReassemble correctly and test leaks and return flow with water as instructed before preparing a new batch. Check intakes, dead areas, covers and suitable light exclusion while preserving designed access and air exchange. Record replacements and inaccessible areas. After replanting, inspect the same locations for recurrence rather than only reservoir clarity. Cleaning does not replace food-safety assessment or diagnosis; records support traceability and process improvement.",
    "faqsVi": [
      {
        "question": "Hết màu xanh nghĩa là đã khử khuẩn?",
        "answer": "Không. Màu không phải phép kiểm tra vi sinh; cần quy trình và xác minh phù hợp mục tiêu."
      },
      {
        "question": "Có thể dùng công thức tẩy giữa vụ khi cây đang trồng?",
        "answer": "Không tự chuyển như vậy. Quy trình khi có cây cần đánh giá riêng để tránh hại rễ và tồn dư."
      },
      {
        "question": "Tại sao rêu quay lại sau khi đã rửa?",
        "answer": "Cần xem ánh sáng lọt vào, vật liệu còn bẩn, điểm chết và lịch chăm; một lần rửa không thay xử lý điều kiện gây tái phát."
      }
    ],
    "faqsEn": [
      {
        "question": "Does removing green color mean sanitation is complete?",
        "answer": "No. Color is not a microbial test; use a procedure and verification suitable for the objective."
      },
      {
        "question": "Can between-cycle cleaners be used around growing plants?",
        "answer": "Do not transfer them automatically. In-crop procedures need separate assessment to avoid root damage and residues."
      },
      {
        "question": "Why does algae return after washing?",
        "answer": "Investigate light ingress, remaining debris, dead areas and management; one wash does not correct recurring conditions."
      }
    ],
    "urbanSafetyNoticeVi": "Không ngâm phần điện không được hãng cho phép; cô lập trước tháo bơm. Không trộn hóa chất, tuân thủ nhãn và thu gom dung dịch xả phù hợp; không suy an toàn rau từ độ trong.",
    "urbanSafetyNoticeEn": "Do not immerse unrated electrical parts; isolate before pump work. Never mix chemicals, follow labels and manage discharge appropriately; clarity does not establish produce safety.",
    "references": [
      {
        "title": "Small-scale hydroponics",
        "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics",
        "source": "University of Minnesota Extension"
      },
      {
        "title": "Drip Irrigation Inspection Checklist for Agriculture",
        "url": "https://extension.rutgers.edu/fs1292",
        "source": "Rutgers Cooperative Extension"
      }
    ],
    "relatedArticleSlugs": [
      "theo-doi-bon-thuy-canh-canh-bao",
      "ph-thuy-canh-tang-do-kiem-nuoc",
      "he-tuoi-nho-giot-yeu-tac-ro-ri"
    ]
  },
  {
    "id": "art-smart-ops-theo-doi-sau-hai-bay-dinh-anh",
    "slug": "theo-doi-sau-hai-bay-dinh-anh",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "ai-nhat-ky-vuon",
    "titleVi": "Theo dõi sâu hại bằng bẫy dính và ảnh định kỳ: lập bản đồ điểm nóng",
    "titleEn": "Monitor pests with sticky cards and dated photos: map potential hot spots",
    "subtitleVi": "Gắn số đếm với vị trí và thời gian, rồi kiểm tra trực tiếp trên cây",
    "subtitleEn": "Link counts to location and exposure time, then inspect the plants",
    "excerptVi": "Thiết kế hồ sơ quan sát cho góc trồng có che: mã bẫy, ngày thay, ảnh cùng góc và ghi nhận trên cây; dùng AI như hỗ trợ cần kiểm tra.",
    "excerptEn": "Build a protected-growing-area observation record with card IDs, replacement dates, repeatable photos and plant checks; treat AI as assistance that needs verification.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/theo-doi-sau-hai-bay-dinh-anh/cover.webp",
    "coverImageAltVi": "Bẫy dính vàng nhỏ trong khu trồng có che, cạnh điện thoại chụp ảnh và sổ theo dõi.",
    "coverImageAltEn": "A small yellow monitoring card in a protected growing area beside a phone and observation notebook.",
    "coverImageCaptionVi": "Minh họa AI: Bẫy dính vàng nhỏ trong khu trồng có che, cạnh điện thoại chụp ảnh và sổ theo dõi. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: A small yellow monitoring card in a protected growing area beside a phone and observation notebook. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Theo dõi sâu hại",
      "Bẫy dính",
      "Nhật ký ảnh",
      "AI hỗ trợ"
    ],
    "directAnswerSnippetVi": "Đánh mã bẫy và vị trí, ghi ngày đặt/thay, giữ phương pháp chụp và kiểm tra cây nhất quán. Bẫy dính hỗ trợ theo dõi một số côn trùng có cánh, không phản ánh mọi sâu hại hay xác nhận bệnh. Số đếm và gợi ý AI cần đối chiếu với thời gian phơi bẫy, điều kiện và dấu hiệu thực trên cây.",
    "directAnswerSnippetEn": "Label cards and locations, record deployment/replacement dates and use consistent photography and plant inspection. Sticky cards monitor some flying insects, not every pest or plant disease. Interpret counts and AI suggestions against exposure time, conditions and direct observations.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Số đếm theo phơi bẫy",
          "labelEn": "Exposure-based count",
          "value": "n / card / day",
          "noteVi": "Chỉ so khi thẻ, vị trí, cách đếm và tình trạng bề mặt tương đồng; không phải mật độ sâu trên cây.",
          "noteEn": "Compare equivalent cards, placement, counting and surface condition; not pest density on plants."
        },
        {
          "labelVi": "Mã truy nguyên",
          "labelEn": "Traceable identifiers",
          "value": "Card ID + plant zone + dates",
          "noteVi": "Tách ngày đặt, ngày kiểm tra và ngày thay; giữ ảnh gốc để đối chiếu.",
          "noteEn": "Separate deployment, inspection and replacement dates; retain original images."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Lập sơ đồ và mã",
        "description": "Chọn phạm vi có che, ghi mã thẻ–vùng cây và mục tiêu; xác định đối tượng thẻ có thể hỗ trợ theo dõi."
      },
      {
        "step": 2,
        "title": "Ghi phơi bẫy",
        "description": "Lưu loại thẻ, ngày đặt, vị trí, ngày thay và điều kiện bề mặt; đánh dấu mọi lần di chuyển."
      },
      {
        "step": 3,
        "title": "Chụp và đếm có quy tắc",
        "description": "Giữ ảnh gốc, ghi nhóm chưa rõ và thời gian phơi; không tự lấp dữ liệu thiếu bằng AI."
      },
      {
        "step": 4,
        "title": "Đối chiếu cây và xu hướng",
        "description": "Kiểm tra trực tiếp quanh điểm tăng số đếm, ghi dấu hiệu và hỏi chuyên môn trước quyết định can thiệp chưa rõ."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Map and identify",
        "description": "Choose a protected scope, link card and plant-zone IDs and define what the cards can monitor."
      },
      {
        "step": 2,
        "title": "Record exposure",
        "description": "Record type, deployment, position, replacement and surface condition; flag movement."
      },
      {
        "step": 3,
        "title": "Photograph and count consistently",
        "description": "Retain originals, uncertain groups and exposure duration; do not use AI to invent missing observations."
      },
      {
        "step": 4,
        "title": "Check plants and trends",
        "description": "Inspect plants around rising counts, record signs and seek help before uncertain interventions."
      }
    ],
    "deepContentVi": "### Xác định bẫy đang giúp quan sát điều gì\n\nTrong khu trồng có che, bẫy dính có thể bổ sung việc quan sát một số côn trùng bay. UMass nêu rõ không dùng số bắt trên thẻ để thay việc tìm các nhóm không bay như nhện hoặc rệp sáp trên cây. Đừng thấy bẫy trống rồi kết luận vườn không có sâu. Trước khi triển khai, ghi loại cây và dấu hiệu muốn theo dõi; chọn hình thức giám sát phù hợp, không lấy công thức số bẫy của nhà kính thương mại áp nguyên cho một góc ban công.\n\n### Mã thẻ và thời gian quan trọng như ảnh đẹp\n\nLập sơ đồ đơn giản với mã vị trí, nhóm cây và cửa hoặc điểm nghi có côn trùng vào. Ghi loại thẻ, ngày đặt, ngày kiểm tra, ngày thay và tình trạng dính/bẩn. Giữ bố trí theo quy trình phù hợp đối tượng quan sát; khi cây lớn hoặc thẻ được di chuyển, ghi sự kiện đó. Hai thẻ phơi một ngày và một tuần không thể chỉ so tổng số. Chuẩn hóa theo thời gian giúp đọc hồ sơ nhưng không xóa được khác biệt vị trí, tuổi thẻ hoặc độ bão hòa bề mặt.\n\n### Chụp có thể so sánh và giữ số gốc\n\nDùng cùng cách lấy nét, ánh sáng và khoảng chụp, ghi mã cạnh thẻ mà không che mẫu. Chụp toàn thẻ rồi thêm ảnh cận khi cần; giữ ảnh gốc và bản đánh dấu riêng để tránh đếm lặp. Chọn một quy tắc đếm, chẳng hạn nhóm đã nhận diện và nhóm chưa rõ, cùng diện tích bề mặt quan sát. Nếu ảnh mờ hoặc phần bẫy bị che, đánh dấu thiếu tin cậy thay vì tự bù số. Không dùng ảnh minh họa AI trong bài làm mẫu xác nhận loài đã bắt thực tế.\n\n### Nối điểm nóng với kiểm tra trên cây\n\nKhi một vị trí tăng số đếm, xem các cây gần đó, mặt dưới lá, đọt và vùng giá thể theo cách quan sát phù hợp. Ghi cây bị ảnh hưởng và triệu chứng; bẫy chỉ là một dòng thông tin. Nếu dùng AI hỗ trợ phân loại ảnh, lưu tên công cụ, đầu vào và điều chưa chắc, kiểm tra lại trước khi gán tên loài. Không coi điểm tin cậy là mật độ sâu hay ngưỡng phun. Với đối tượng chưa rõ hoặc hại lan, gửi hồ sơ cho người có chuyên môn.\n\n### Đọc xu hướng để chọn bước kiểm tra tiếp\n\nSo các kỳ có cùng phương pháp, ghi cả thay cây, mở cửa, vệ sinh và điều kiện thời tiết. Tăng số đếm có thể do thay cách đặt, không mặc nhiên là quần thể tăng; giảm cũng có thể do thẻ mất dính. Kết hợp ảnh và kiểm tra trực tiếp để ưu tiên nơi cần xem kỹ. Bẫy có thể bắt sinh vật không mục tiêu, nên dùng theo hướng dẫn trong phạm vi phù hợp và xem lại cách đặt khi điều đó xảy ra. Mục tiêu là hồ sơ quyết định tốt hơn, không phải lời hứa thay toàn bộ quản lý dịch hại.",
    "deepContentEn": "### Define what cards can observe\n\nIn protected growing areas, sticky cards can supplement observation of some flying insects. UMass explains that they do not replace inspections for non-flying groups such as mites or mealybugs. An empty card does not establish a pest-free garden. Identify crop and monitoring objectives before choosing a method rather than copying commercial-greenhouse card densities into a balcony corner.\n\n### IDs and timing matter as much as images\n\nMap locations, plant groups and possible entry points. Record card type, deployment, inspection, replacement and adhesive condition. Follow suitable placement guidance and log movement or crop-height changes. A one-day and a one-week card cannot be compared solely by totals. Time normalization supports interpretation but does not remove differences in placement, card age or saturation.\n\n### Make images comparable and retain originals\n\nKeep focus, lighting and framing consistent and show card ID without obscuring specimens. Photograph the whole card and add close-ups when needed; retain original images separately from annotations to avoid duplicate counts. Define counting rules, including identified and uncertain groups and inspected surface area. Flag blurred or obscured records instead of inventing counts. The article's AI illustration is not a reference confirming captured species.\n\n### Link potential hot spots to plant checks\n\nWhen counts rise locally, inspect nearby plants, leaf undersides, growing tips and medium using suitable methods. Record affected plants and symptoms; cards supply only one information stream. For AI assistance, retain tool identity, input and uncertainty, and verify before naming a species. Confidence is neither pest density nor a spray threshold. Seek competent identification for unclear or spreading damage.\n\n### Read trends to choose the next inspection\n\nCompare consistently sampled periods and mark crop changes, open doors, cleaning and weather. More captures may follow changed placement; fewer may reflect deteriorated adhesive rather than fewer insects. Combine photographs and direct observation to prioritize inspection. Cards can trap non-target organisms, so follow suitable-use guidance and reassess placement when this occurs. The goal is better decision records, not replacing integrated pest management.",
    "faqsVi": [
      {
        "question": "Bẫy không bắt được gì thì không có nhện hay rệp?",
        "answer": "Không. Một số nhóm hoặc giai đoạn không bay không được phản ánh trên bẫy; vẫn phải xem cây."
      },
      {
        "question": "Có dùng một ngưỡng số con để quyết định phun mọi cây?",
        "answer": "Không. Quyết định tùy đối tượng, cây, giai đoạn và hướng dẫn quản lý; số trên thẻ không tự là ngưỡng xử lý."
      },
      {
        "question": "AI đếm nhiều hơn tôi thì lấy số nào?",
        "answer": "Giữ cả kết quả và ảnh, kiểm tra các điểm khác nhau rồi đánh dấu số đã xác minh; chưa rõ thì ghi bất định."
      }
    ],
    "faqsEn": [
      {
        "question": "Does an empty card exclude mites or aphids?",
        "answer": "No. Some groups or non-flying stages are not represented; inspect plants directly."
      },
      {
        "question": "Can one count threshold trigger spraying for all crops?",
        "answer": "No. Decisions depend on pest, crop, stage and management guidance; card counts are not universal treatment thresholds."
      },
      {
        "question": "Which count should I use if AI counts more?",
        "answer": "Retain outputs and image, review discrepancies and mark verified counts; record uncertainty if unresolved."
      }
    ],
    "urbanSafetyNoticeVi": "Dùng bẫy theo hướng dẫn, tránh vị trí trẻ hoặc vật nuôi chạm và theo dõi bắt nhầm sinh vật có ích. Không tự kê thuốc từ ảnh hay số đếm; loại dữ liệu cá nhân không cần thiết khi tải ảnh.",
    "urbanSafetyNoticeEn": "Follow card instructions, keep away from children/pets and monitor non-target captures. Do not prescribe pesticides from images or counts; remove unnecessary personal information before upload.",
    "references": [
      {
        "title": "Integrated Pest Management",
        "url": "https://www.umass.edu/agriculture-food-environment/greenhouse-floriculture/greenhouse-best-management-practices-bmp-manual/integrated-pest-management",
        "source": "UMass Extension Greenhouse Crops and Floriculture Program"
      },
      {
        "title": "Small-scale hydroponics",
        "url": "https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/small-scale-hydroponics",
        "source": "University of Minnesota Extension"
      }
    ],
    "relatedArticleSlugs": [
      "chup-anh-cay-ho-tro-ai",
      "nhan-dien-sau-benh-bang-ai-bac-si-cay",
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach"
    ]
  },
  {
    "id": "art-smart-ops-thu-nghiem-hai-cach-cham-cay",
    "slug": "thu-nghiem-hai-cach-cham-cay",
    "categorySlug": "nong-nghiep-thong-minh",
    "subcategorySlug": "ai-nhat-ky-vuon",
    "titleVi": "Thử hai cách chăm cây: bố trí đối chứng để tránh kết luận nhầm",
    "titleEn": "Compare two plant-care methods: arrange controls to avoid misleading conclusions",
    "subtitleVi": "Định nghĩa đơn vị thử, ghi kết quả trước và giữ điều kiện tương đồng",
    "subtitleEn": "Define trial units, preselect outcomes and keep conditions comparable",
    "excerptVi": "Thiết kế phép thử nhỏ cho hai lịch tưới hoặc hai cách bố trí thiết bị, có đối chứng, vị trí ngẫu nhiên và hồ sơ đầy đủ; hiểu giới hạn của vài chậu.",
    "excerptEn": "Plan a small comparison of two schedules or equipment arrangements with controls, randomized placement and complete records, while recognizing small-sample limits.",
    "readTimeMinutes": 8,
    "authorName": "Ban biên tập Yêu Trồng Cây",
    "authorRoleVi": "Biên tập nội dung làm vườn thực hành",
    "authorRoleEn": "Practical gardening editorial team",
    "lastUpdated": "2026-12-06",
    "isPillar": false,
    "coverImage": "/images/editorial/thu-nghiem-hai-cach-cham-cay/cover.webp",
    "coverImageAltVi": "Hai nhóm chậu thảo mộc tương đồng được bố trí xen trong cùng khu trồng với nhãn trống và sổ theo dõi.",
    "coverImageAltEn": "Comparable herb-pot groups distributed across one growing bench with blank tags and a monitoring notebook.",
    "coverImageCaptionVi": "Minh họa AI: Hai nhóm chậu thảo mộc tương đồng được bố trí xen trong cùng khu trồng với nhãn trống và sổ theo dõi. Không phải ảnh khảo sát, sơ đồ lắp đặt hoặc kết quả thử nghiệm.",
    "coverImageCaptionEn": "AI illustration: Comparable herb-pot groups distributed across one growing bench with blank tags and a monitoring notebook. Not a field photograph, installation diagram or test result.",
    "coverImageCredit": "Yêu Trồng Cây · OpenAI ImageGen",
    "coverImageLicense": "AI-generated editorial illustration",
    "tags": [
      "Thử nghiệm vườn",
      "Đối chứng",
      "Đơn vị thử",
      "Nhật ký dữ liệu"
    ],
    "directAnswerSnippetVi": "Đặt một câu hỏi, đổi một yếu tố và chọn kết quả cần đo trước khi bắt đầu. Dùng các đơn vị nhận xử lý độc lập, giữ cây/giá thể/lịch khác tương đồng, phân bố vị trí có ngẫu nhiên và ghi mọi hao hụt. Nhiều ảnh của một chậu không phải nhiều lần lặp; kết quả nhỏ tại nhà chỉ hỗ trợ quyết định trong phạm vi đã thử.",
    "directAnswerSnippetEn": "Ask one question, change one factor and preselect measured outcomes. Use independently treated units, keep crop/medium/other care comparable, randomize placement and record losses. Many images of one pot are not independent replications; a small home trial supports decisions within its tested scope.",
    "scientificData": {
      "keyMetrics": [
        {
          "labelVi": "Đơn vị thử độc lập",
          "labelEn": "Independent trial unit",
          "value": "Pot / independently treated group",
          "noteVi": "Đơn vị phụ thuộc cách cấp xử lý; nhiều lá hoặc ảnh của cùng đơn vị không tạo số lần lặp mới.",
          "noteEn": "The unit depends on treatment delivery; multiple leaves or images do not create new independent replicates."
        },
        {
          "labelVi": "Chênh lệch mô tả",
          "labelEn": "Descriptive difference",
          "value": "mean(B) − mean(A)",
          "noteVi": "Dùng cùng đơn vị và thời kỳ, kèm độ phân tán và hao hụt; không tự là bằng chứng ý nghĩa thống kê.",
          "noteEn": "Use the same units and period, with variability and losses; not automatically statistical significance."
        }
      ]
    },
    "sopStepsVi": [
      {
        "step": 1,
        "title": "Chốt câu hỏi và kết quả",
        "description": "Chọn một thay đổi cùng đối chứng phù hợp; viết trước chỉ tiêu nước, công, tình trạng cây và thời kỳ thử."
      },
      {
        "step": 2,
        "title": "Xác định đơn vị và sơ đồ",
        "description": "Ghi cách xử lý được cấp độc lập, cây/giá thể tương đồng và cách ngẫu nhiên trong các vị trí so sánh được."
      },
      {
        "step": 3,
        "title": "Ghi nhất quán cả sự cố",
        "description": "Đo theo phương pháp đã chốt, giữ dữ liệu gốc, cây hỏng và thao tác khẩn cấp; dừng theo quy tắc bảo vệ cây."
      },
      {
        "step": 4,
        "title": "Mô tả giới hạn rồi thử lại",
        "description": "So kết quả từng đơn vị và biến động, không gọi chênh nhỏ là chắc chắn; hỏi chuyên môn khi cần kết luận mạnh."
      }
    ],
    "sopStepsEn": [
      {
        "step": 1,
        "title": "Specify question and outcomes",
        "description": "Choose one change and a suitable control; predefine water, labor, plant condition and trial duration."
      },
      {
        "step": 2,
        "title": "Define units and layout",
        "description": "Document independent treatment delivery, comparable plants/media and randomization within comparable positions."
      },
      {
        "step": 3,
        "title": "Log consistently, including failures",
        "description": "Follow defined methods, retain raw data, failed plants and emergency actions, and apply plant-protection stopping rules."
      },
      {
        "step": 4,
        "title": "Describe limits and repeat",
        "description": "Compare individual results and variability without treating small differences as certain; seek expertise for stronger conclusions."
      }
    ],
    "deepContentVi": "### Đổi câu hỏi chung thành câu hỏi đo được\n\n“Hệ thông minh có tốt hơn không?” còn quá rộng để một góc vườn trả lời. Hãy chọn một thay đổi, chẳng hạn hai lịch tưới cho cùng loài và giai đoạn, rồi xác định trước lượng nước, công chăm và kết quả cây sẽ theo dõi. Nếu mục tiêu là giảm nước, vẫn cần ghi tình trạng cây để không gọi thiếu tưới là hiệu quả. Chọn cách chăm thông thường phù hợp làm đối chứng, không tạo một nhóm cố ý bị bỏ bê để phương án mới trông tốt hơn.\n\n### Chọn đúng đơn vị nhận xử lý\n\nMột chậu được áp lịch tưới độc lập có thể là đơn vị thử; nếu cả khay hoặc nhánh nhận chung một xử lý không tách được, đơn vị có thể là nhóm đó. Nhiều lá, ảnh hoặc lần đọc từ cùng chậu là các quan sát trong đơn vị, không tự tăng số lần lặp độc lập. University of Minnesota nhấn mạnh phân biệt lặp và mẫu phụ khi thử tại nông trại. Với vườn nhỏ, càng cần ghi rõ cách cấp xử lý để không phóng đại số mẫu.\n\n### Giữ điều kiện và phân bố vị trí công bằng\n\nChọn cây cùng nguồn, giai đoạn, chậu và giá thể tương đồng; giữ lịch chăm không thuộc yếu tố thử gần giống nhau. Nhận diện vùng sáng hoặc gió khác biệt, bố trí các xử lý có ngẫu nhiên trong những vị trí so sánh được, thay vì dồn A sát cửa và B vào góc tối. Ngẫu nhiên không có nghĩa bỏ qua một khác biệt môi trường lớn đã biết. Ghi sơ đồ trước thử; nếu phải di chuyển hoặc xử lý khẩn cấp, ghi thời điểm và lý do.\n\n### Định nghĩa cách đo và dừng trước khi nhìn kết quả\n\nGhi ngày bắt đầu/kết thúc, cách cân, thời điểm đo, đơn vị và người ghi; chọn tiêu chí kiểm tra nhất quán. Lưu lượng nước thực đến từng đơn vị, không chỉ số phút hẹn giờ. Cây hỏng hoặc số đo mất phải được giữ trong hồ sơ với nguyên nhân biết được, không xóa vì làm xấu kết quả. Đặt quy tắc dừng vì an toàn hoặc cây bị stress; không kéo dài thiếu nước để chứng minh khác biệt. Nếu dùng AI tổng hợp, đối chiếu với bảng gốc và không cho công cụ bù số thiếu.\n\n### Kết luận vừa với phạm vi đã thử\n\nTrình bày số đơn vị, thời gian, điều kiện, từng kết quả và chênh lệch mô tả, không chỉ một ảnh cây đẹp hoặc trung bình duy nhất. Chênh lệch có thể do biến động cây và vị trí; đo lặp ngày trên cùng chậu không khắc phục thiếu đơn vị độc lập. Một phép thử ít chậu không xác nhận tác dụng cho mọi loài, mùa hoặc nơi trồng. Nếu quyết định đầu tư lớn hay công bố kết quả, cần thiết kế và phân tích được người chuyên môn rà soát. Với quyết định chăm tại nhà, có thể thử lại ở kỳ khác và ghi phần chưa chắc trước khi mở rộng.",
    "deepContentEn": "### Turn a broad claim into a measurable question\n\n“Is smart gardening better?” is too broad for one corner to answer. Choose one change, such as two irrigation schedules for the same species and stage, and predefine water, labor and crop outcomes. When targeting lower water use, retain plant-condition checks so under-watering is not called efficiency. Use suitable normal care as the control rather than deliberately neglecting a group to favor the new method.\n\n### Identify the unit receiving treatment\n\nAn independently watered pot may be a trial unit; a tray or branch receiving inseparable shared treatment may instead be the unit. Multiple leaves, photos or readings within a pot are within-unit observations, not new independent replications. University of Minnesota distinguishes replication from subsampling in on-farm trials. Small gardens especially need explicit treatment-delivery records to avoid inflated sample counts.\n\n### Keep conditions and placement fair\n\nSelect comparable plant sources, stages, pots and media and keep non-tested care similar. Identify light or airflow gradients and randomize treatments within comparable positions rather than placing all A near a doorway and B in a dark corner. Randomization does not mean ignoring a known large environmental difference. Save the layout before starting and log relocation or emergency care with dates and reasons.\n\n### Define measurement and stopping rules in advance\n\nRecord dates, weighing method, measurement timing, units and recorder, using consistent checks. Measure water delivered rather than timer minutes alone. Retain failed plants and missing data with known reasons rather than deleting unfavorable outcomes. Set safety and plant-stress stopping rules; do not prolong water deprivation to demonstrate differences. Verify AI summaries against source records and prohibit invented missing values.\n\n### Keep conclusions within the tested scope\n\nReport unit count, duration, conditions, individual outcomes and descriptive differences rather than one attractive plant photo or average. Variation in plants and placement can produce differences; repeated daily measurements do not resolve a lack of independent units. A few pots cannot establish effects for every species, season or site. Substantial investment or public performance claims need expert design and analysis review. For home-care decisions, repeat in another period and document uncertainty before expanding.",
    "faqsVi": [
      {
        "question": "Chụp một chậu mỗi ngày có thành 30 mẫu độc lập?",
        "answer": "Không. Đó là chuỗi theo dõi một đơn vị; số lần lặp độc lập phụ thuộc thiết kế và cách cấp xử lý."
      },
      {
        "question": "Có thể vừa đổi phân vừa đổi lịch tưới?",
        "answer": "Nếu muốn biết tác động của riêng lịch tưới thì không nên. Thay nhiều yếu tố khiến khó phân biệt nguyên nhân; cần thiết kế khác nếu muốn nghiên cứu phối hợp."
      },
      {
        "question": "Một nhóm lớn hơn nghĩa phương án đó luôn tốt hơn?",
        "answer": "Không. Cần xem điều kiện, biến động, hao hụt và chỉ tiêu khác; kết quả tại một kỳ không đại diện mọi vườn."
      }
    ],
    "faqsEn": [
      {
        "question": "Do daily photos of one pot create 30 independent samples?",
        "answer": "No. They form one unit’s time series; independent replication depends on design and treatment delivery."
      },
      {
        "question": "Can I change fertilizer and watering together?",
        "answer": "Not when isolating the watering effect. Multiple changes confound causes; combined effects need a different design."
      },
      {
        "question": "Does a larger group mean that method is always better?",
        "answer": "No. Consider conditions, variability, losses and other outcomes; one period does not represent every garden."
      }
    ],
    "urbanSafetyNoticeVi": "Chỉ thử trong phạm vi chăm cây phù hợp, không cố gây hại hoặc bỏ qua an toàn điện/nước. Không thử thuốc hoặc hóa chất ngoài hướng dẫn để tạo đối chứng; ảnh trong bài không phải kết quả thí nghiệm thật.",
    "urbanSafetyNoticeEn": "Keep trials within suitable plant care and electrical/water safety. Do not use off-instruction pesticides or chemicals to create comparisons; illustrations are not experimental results.",
    "references": [
      {
        "title": "How to do research on your farm",
        "url": "https://extension.umn.edu/courses-and-events/for-professionals/on-farm-research/how-to-do-research-on-your-farm",
        "source": "University of Minnesota Extension"
      }
    ],
    "relatedArticleSlugs": [
      "nhat-ky-vuon-so-nuoc-dien-thu-hoach",
      "hieu-chuan-cam-bien-do-am-dat",
      "luoi-che-nang-do-nhiet-anh-sang"
    ]
  }
];
