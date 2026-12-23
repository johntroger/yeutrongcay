/**
 * DỮ LIỆU LỊCH NÔNG VỤ ĐÔ THỊ 3 MIỀN (SEASONAL URBAN FARMING CALENDAR)
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 * Thỏa thuận hợp đồng móc nối H4 (planting_season_by_region)
 */

export type RegionKey = 'north' | 'central' | 'south';

export interface RegionalGuide {
  climate_tag: string;
  climate_desc: string;
  tasks: string[];
  pest_alert: string;
  pro_tip: string;
  recommended_plant_ids: string[];
}

export interface MonthSeasonalData {
  month: number;
  title_vi: string;
  title_en: string;
  solar_term_vi: string;
  solar_term_en: string;
  regions: {
    north: RegionalGuide;
    central: RegionalGuide;
    south: RegionalGuide;
  };
}

export const SEASONAL_CALENDAR_DATA: Record<number, MonthSeasonalData> = {
  1: {
    month: 1,
    title_vi: 'Tháng 1 - Tiết Tiểu Hàn & Đại Hàn',
    title_en: 'January - Deep Winter & Pre-Spring Prep',
    solar_term_vi: 'Thời điểm rét ngọt miền Bắc, nắng nhẹ miền Nam',
    solar_term_en: 'Crisp cold North, pleasant sun South',
    regions: {
      north: {
        climate_tag: 'Rét ngọt, sương muối về đêm',
        climate_desc: 'Trung bình 14-20°C, có đợt rét đậm. Cây phát triển chậm, tránh tưới muộn làm lạnh rễ.',
        tasks: [
          'Tưới cây vào khoảng 10h trưa khi có nắng ấm',
          'Rải một lớp trấu hun hoặc rơm mục phủ gốc giữ ấm rễ',
          'Tỉa dọn cành lá già úa đón đợt lộc xuân cận Tết'
        ],
        pest_alert: 'Rệp muội bám đọt non quất/bưởi cảnh, nấm phấn trắng',
        pro_tip: 'Sáng có sương muối thì phun nhẹ nước sạch rửa lá trước khi nắng lên.',
        recommended_plant_ids: ['herb-02', 'herb-03', 'fruit-01', 'orn-04', 'herb-07']
      },
      central: {
        climate_tag: 'Cuối mùa mưa, se lạnh',
        climate_desc: 'Thời tiết ấm dần lên, mưa rải rác giảm nhanh. Rất thích hợp xới đất bổ sung dinh dưỡng.',
        tasks: [
          'Bón lót phân trùn quế và phân hữu cơ hoai mục',
          'Kiểm tra lỗ thoát nước đáy chậu sau chuỗi ngày mưa dầm',
          'Gieo các loại hạt rau gia vị và thảo dược'
        ],
        pest_alert: 'Ốc sên nhỏ ăn đọt non, thối cổ rễ ẩm ướt',
        pro_tip: 'Rắc ít vôi bột nông nghiệp quanh miệng chậu để ngăn ốc sên trèo lên cắn phá đọt non.',
        recommended_plant_ids: ['herb-01', 'herb-04', 'fruit-02', 'orn-01']
      },
      south: {
        climate_tag: 'Mùa khô mát mẻ, nắng chan hòa',
        climate_desc: 'Nhiệt độ 23-31°C, nắng đẹp cả ngày. Thời điểm vàng để trồng các loại cây ăn quả và hoa ban công.',
        tasks: [
          'Tưới đẫm 2 lần/ngày (sáng sớm 6-7h và chiều mát 17h)',
          'Bón thúc NPK hữu cơ kích nụ hoa chơi Tết',
          'Chiết cành nhân giống hoa hồng, hoa giấy và đinh lăng'
        ],
        pest_alert: 'Bọ trĩ cắn đọt hoa hồng, nhện đỏ mùa hanh khô',
        pro_tip: 'Phun dung dịch gừng tỏi ớt hoặc dầu neem hữu cơ vào chiều tắt nắng để phòng nhện đỏ triệt để.',
        recommended_plant_ids: ['fruit-04', 'fruit-05', 'orn-02', 'herb-04', 'herb-08']
      }
    }
  },
  2: {
    month: 2,
    title_vi: 'Tháng 2 - Tiết Lập Xuân & Vũ Thủy',
    title_en: 'February - Start of Spring & Rain Water',
    solar_term_vi: 'Mưa phùn đầu xuân, chồi non đâm lộc',
    solar_term_en: 'Gentle drizzle, green shoots awake',
    regions: {
      north: {
        climate_tag: 'Mưa phùn ẩm ướt, trời ấm dần',
        climate_desc: 'Độ ẩm không khí tăng trên 85%, đất ẩm mềm. Thời điểm giâm cành và gieo hạt tốt nhất năm.',
        tasks: [
          'Giâm cành đinh lăng, húng chanh, lá lốt khi trời ẩm, cành dễ bén rễ',
          'Thay đất sang chậu to hơn cho cây lâu năm',
          'Bón thúc phân hữu cơ rong biển để cây bật mầm mạnh'
        ],
        pest_alert: 'Bệnh nấm mốc trắng, thối rễ do độ ẩm nồm cao',
        pro_tip: 'Đặt chậu nơi thông thoáng gió, hạn chế tưới nước khi độ ẩm không khí vượt 90%.',
        recommended_plant_ids: ['herb-01', 'herb-02', 'herb-03', 'herb-04', 'fruit-01', 'orn-02']
      },
      central: {
        climate_tag: 'Nắng ấm chan hòa, gió nhẹ',
        climate_desc: 'Thời tiết ổn định, không mưa bão. Cây ăn quả bắt đầu đậu trái non.',
        tasks: [
          'Gieo hạt ớt chỉ thiên, cà chua bi, đậu đũa',
          'Bón phân kali hữu cơ hỗ trợ đậu quả',
          'Lắp giàn leo cho chanh dây và mướp ban công'
        ],
        pest_alert: 'Rệp sáp trắng, bọ xít muỗi chích trái non',
        pro_tip: 'Bọc bao bảo vệ quả non sớm ngay sau khi rụng cánh hoa để ngừa ruồi vàng đục quả.',
        recommended_plant_ids: ['fruit-01', 'fruit-02', 'herb-05', 'orn-01']
      },
      south: {
        climate_tag: 'Mùa khô nắng gắt',
        climate_desc: 'Nắng nhiều từ sớm, bốc hơi nước nhanh. Cần chú trọng che gốc và tưới đủ nước.',
        tasks: [
          'Phủ xơ dừa hoặc mùn cưa bề mặt chậu giữ ẩm',
          'Tưới nước 2 cữ đều đặn mỗi ngày',
          'Tỉa nhánh tăm, cành sâu bệnh bên trong tán'
        ],
        pest_alert: 'Nhện đỏ gây bạc lá, bọ trĩ xoăn đọt',
        pro_tip: 'Xịt vòi nước áp lực vừa vào mặt dưới lá lúc sáng sớm để rửa sạch trứng nhện đỏ.',
        recommended_plant_ids: ['fruit-03', 'fruit-04', 'orn-03', 'herb-06']
      }
    }
  },
  3: {
    month: 3,
    title_vi: 'Tháng 3 - Tiết Kinh Trập & Xuân Phân',
    title_en: 'March - Spring Awakening & Active Growth',
    solar_term_vi: 'Sâu bọ thức giấc, cây cối bung tược khỏe',
    solar_term_en: 'Insects awaken, vigorous root growth',
    regions: {
      north: {
        climate_tag: 'Ấm áp, mưa rào xuân rải rác',
        climate_desc: 'Nhiệt độ 20-27°C, thời tiết dễ chịu nhất năm cho mọi loại cây thuốc và cây ăn trái.',
        tasks: [
          'Trồng các loại cây ăn trái ban công: ổi lùn, cóc Thái, chanh tứ quý',
          'Cắt tỉa tạo tán tròn thông thoáng cho thảo dược',
          'Bón bổ sung dịch trùn quế pha loãng 1 lần/tuần'
        ],
        pest_alert: 'Sâu tơ ăn lá rau, bọ trĩ tấn công mầm hoa non',
        pro_tip: 'Treo bẫy dính màu vàng xung quanh vườn ban công để bắt côn trùng bay cánh nhỏ tự nhiên.',
        recommended_plant_ids: ['fruit-01', 'fruit-03', 'herb-01', 'herb-02', 'herb-08', 'orn-02']
      },
      central: {
        climate_tag: 'Nắng ấm, chuyển mùa khô',
        climate_desc: 'Nắng bắt đầu gay gắt vào buổi trưa. Cần chuẩn bị lưới che nắng 30% cho cây con.',
        tasks: [
          'Gieo hạt dưa chuột mini, bí ngòi ban công',
          'Tưới nước vào buổi sáng sớm trước khi nắng lên cao',
          'Đảo xới giá thể bổ sung trấu sống và than hoạt tính'
        ],
        pest_alert: 'Sâu vẽ bùa trên lá cam chanh, rệp dính',
        pro_tip: 'Ngắt bỏ lá bị sâu vẽ bùa nặng tiêu hủy ngay, xịt dung dịch tỏi ớt phòng ngừa đợt lộc mới.',
        recommended_plant_ids: ['fruit-02', 'fruit-04', 'herb-03', 'herb-09']
      },
      south: {
        climate_tag: 'Cao điểm mùa khô nắng nóng',
        climate_desc: 'Nhiệt độ 32-36°C, nắng rát trưa chiều. Cần tăng cường tưới và bảo vệ bộ rễ.',
        tasks: [
          'Lắp hệ thống tưới nhỏ giọt tự động hẹn giờ cho ban công',
          'Đưa chậu nhạy cảm nắng vào góc có bóng râm buổi trưa',
          'Tăng cường bón phân giàu silic và canxi tăng sức chịu nhiệt'
        ],
        pest_alert: 'Cháy mép lá do nhiệt độ giá thể tăng cao, rệp sáp',
        pro_tip: 'Lót chậu bằng đĩa hứng nước có sỏi bên dưới để tạo vi khí hậu ẩm mát tự nhiên bốc hơi làm mát rễ.',
        recommended_plant_ids: ['fruit-05', 'fruit-06', 'orn-01', 'orn-04']
      }
    }
  },
  4: {
    month: 4,
    title_vi: 'Tháng 4 - Tiết Thanh Minh & Cốc Vũ',
    title_en: 'April - Clearness & Grain Rains',
    solar_term_vi: 'Mưa rào đầu mùa, cây trái đón chất đạm tự nhiên',
    solar_term_en: 'First showers, natural nitrogen boost',
    regions: {
      north: {
        climate_tag: 'Nắng ấm mạnh, chuyển giao chớm hè',
        climate_desc: 'Nhiệt độ 24-30°C. Cây lớn nhanh trông thấy sau mỗi cơn mưa rào đầu mùa.',
        tasks: [
          'Thu hoạch lứa đầu tiên các loại rau thơm và sấy trữ khô',
          'Tăng cường bón phân hữu cơ vi sinh',
          'Bảo vệ giàn leo ban công trước các cơn giông lốc chiều'
        ],
        pest_alert: 'Sâu cuốn lá, bọ rùa 28 sao ăn lá cà chua',
        pro_tip: 'Nước mưa đầu mùa chứa nhiều đạm tự nhiên nhưng cũng có axit nhẹ, xịt tráng lá sau mưa to.',
        recommended_plant_ids: ['fruit-01', 'fruit-02', 'herb-01', 'herb-03', 'orn-02']
      },
      central: {
        climate_tag: 'Bắt đầu mùa gió Tây Nam khô nóng (gió Lào)',
        climate_desc: 'Gió khô rát bốc hơi nước rất nhanh, lá dễ bị héo rũ vào đầu giờ chiều.',
        tasks: [
          'Phủ rơm rạ hoặc xác bã đậu nành phủ kín mặt chậu',
          'Tưới đẫm cả mặt trên và thành chậu sành/gốm',
          'Dùng lưới lan đen che 50% ánh nắng gay gắt'
        ],
        pest_alert: 'Bọ trĩ, khô cháy đọt non',
        pro_tip: 'Tránh bón phân đạm hóa học trong những ngày gió Lào khô nóng vì rễ cây dễ bị sốc nhiệt.',
        recommended_plant_ids: ['herb-04', 'herb-08', 'fruit-04', 'orn-03']
      },
      south: {
        climate_tag: 'Cuối mùa khô, mưa giông chuyển mùa',
        climate_desc: 'Xuất hiện các cơn mưa dông lớn bất chợt sau chuỗi ngày nắng gắt.',
        tasks: [
          'Kiểm tra lại dây néo giàn cây ăn quả tránh gió giật',
          'Vệ sinh đĩa hứng nước chống muỗi vằn sinh sản',
          'Cắt tỉa bớt lá rậm rạp để cây thông thoáng'
        ],
        pest_alert: 'Bệnh thán thư sau cơn mưa dông, úng rễ cục bộ',
        pro_tip: 'Xới nhẹ lớp đất mặt sau mưa dông để rễ thở, chống nghẹt rễ.',
        recommended_plant_ids: ['fruit-03', 'fruit-05', 'herb-05', 'orn-05']
      }
    }
  },
  5: {
    month: 5,
    title_vi: 'Tháng 5 - Tiết Lập Hạ & Tiểu Mãn',
    title_en: 'May - Summer Arrival & Abundant Greens',
    solar_term_vi: 'Vào hè nắng gắt, thảo dược tích tụ tinh dầu cao nhất',
    solar_term_en: 'Summer kicks in, peak essential oil concentration',
    regions: {
      north: {
        climate_tag: 'Nắng nóng mùa hè, nhiệt độ 31-37°C',
        climate_desc: 'Nắng chiếu vuông góc nhiều giờ, ban công hướng Tây hấp thụ nhiệt mạnh từ tường bê tông.',
        tasks: [
          'Dùng thùng xốp hoặc chậu nhựa trắng cách nhiệt rễ',
          'Tưới nước 2 lần/ngày sáng sớm và chiều tối',
          'Thu hái lá đinh lăng, húng chanh, bạc hà phơi trong bóng râm'
        ],
        pest_alert: 'Nhện đỏ, rầy mềm phá búp non',
        pro_tip: 'Tưới trước 8h hoặc sau 17h. Tưới giữa trưa hao nước vì bốc hơi nhanh, nước nóng đọng trong ống còn làm hại rễ.',
        recommended_plant_ids: ['herb-04', 'herb-08', 'fruit-02', 'orn-01']
      },
      central: {
        climate_tag: 'Nắng gắt, gió Lào thổi mạnh',
        climate_desc: 'Khô hạn kéo dài. Cây chịu hạn như kim ngân hoa, hoa giấy, xương rồng phát huy thế mạnh.',
        tasks: [
          'Ưu tiên tưới cho nhóm rau ăn lá và cây giống mới giâm',
          'Thu hoạch quả chín sớm trước khi bị rám nắng',
          'Phun sương giữ ẩm không khí lúc chiều muộn'
        ],
        pest_alert: 'Cháy chóp lá non, bọ nhảy ăn lá',
        pro_tip: 'Trồng xen các cây chịu nắng ngoài mép ban công để làm lá chắn che chở cho cây thảo dược bên trong.',
        recommended_plant_ids: ['orn-01', 'orn-04', 'herb-04', 'fruit-04']
      },
      south: {
        climate_tag: 'Chính thức vào mùa mưa (mưa nhiều chiều tối)',
        climate_desc: 'Mưa đều đặn mỗi ngày, độ ẩm cao mát mẻ. Cây xanh tốt nhưng nguy cơ ngập úng tăng cao.',
        tasks: [
          'Kê cao đáy chậu lên 3-5cm cách mặt sàn ban công',
          'Phun nấm đối kháng Trichoderma phòng bệnh thối rễ',
          'Bổ sung phân bón hữu cơ dạng hạt tan chậm'
        ],
        pest_alert: 'Thối rễ do úng nước, ốc sên phá hại ban đêm',
        pro_tip: 'Trộn thêm 30% đá perlite hoặc xỉ than tổ ong đã khử chua vào giá thể để nước thoát trong 5 giây.',
        recommended_plant_ids: ['herb-01', 'herb-02', 'fruit-06', 'orn-02']
      }
    }
  },
  6: {
    month: 6,
    title_vi: 'Tháng 6 - Tiết Mang Chủng & Hạ Chí',
    title_en: 'June - Midsummer Heat & Lush Canopy',
    solar_term_vi: 'Ngày dài nhất năm, cây quang hợp tối đa',
    solar_term_en: 'Longest daylight, maximum photosynthesis',
    regions: {
      north: {
        climate_tag: 'Đỉnh điểm nắng nóng gay gắt',
        climate_desc: 'Nhiệt độ mặt sàn ban công có thể vượt 42°C. Cần bảo vệ gốc cây tuyệt đối.',
        tasks: [
          'Che lưới lan xanh đen giảm 50% nắng',
          'Tưới xả nhiệt ban công sau 18h tối',
          'Bón định kỳ đạm cá ủ vi sinh pha loãng'
        ],
        pest_alert: 'Bọ cánh cứng ăn lá, rệp sáp',
        pro_tip: 'Đặt khay nước mát gần gốc cây để hơi nước bốc lên làm giảm nhiệt độ tiểu khí hậu quanh tán cây.',
        recommended_plant_ids: ['herb-04', 'fruit-02', 'orn-01', 'orn-03']
      },
      central: {
        climate_tag: 'Nắng khô khốc ven biển',
        climate_desc: 'Gió biển mang theo hơi mặn nhẹ kết hợp nắng gắt. Cần rửa lá định kỳ.',
        tasks: [
          'Xịt rửa lá bằng nước ngọt sạch vào buổi sáng',
          'Giảm liều lượng phân bón xuống 1/2',
          'Duy trì giữ ẩm bằng rơm phủ gốc'
        ],
        pest_alert: 'Héo rũ vàng lá vi khuẩn',
        pro_tip: 'Dùng chậu composite hoặc đất nung thay cho chậu sắt/nhựa mỏng để rễ không bị luộc chín.',
        recommended_plant_ids: ['orn-01', 'herb-04', 'fruit-04']
      },
      south: {
        climate_tag: 'Mùa mưa rộ, xen kẽ nắng ráo',
        climate_desc: 'Cây phát triển rực rỡ, lá xanh mướt. Thích hợp nhân giống chiết ghép cành.',
        tasks: [
          'Nhân giống chiết cành cây ăn quả ban công',
          'Tỉa ngọn cây thảo dược để đẻ nhánh xum xuê',
          'Thu hoạch quả cóc, chanh, ớt lứa hè'
        ],
        pest_alert: 'Đốm lá vi khuẩn, sâu róm cắn lá',
        pro_tip: 'Cắt tỉa lá gốc cách mặt đất 10cm để đất bắn lên lá khi mưa không làm lây lan bào tử nấm.',
        recommended_plant_ids: ['fruit-03', 'fruit-05', 'herb-01', 'herb-07']
      }
    }
  },
  7: {
    month: 7,
    title_vi: 'Tháng 7 - Tiết Tiểu Thử & Đại Thử',
    title_en: 'July - High Summer & Monsoon Thunder',
    solar_term_vi: 'Mưa ngâu và bão hè xuất hiện',
    solar_term_en: 'Summer storms & deep hydration',
    regions: {
      north: {
        climate_tag: 'Nắng xen kẽ mưa rào xối xả',
        climate_desc: 'Thời tiết ẩm nhiệt đới, sâu bệnh phát sinh nhanh sau mưa nắng thất thường.',
        tasks: [
          'Kiểm tra sâu bệnh hằng ngày vào sáng sớm',
          'Gia cố giàn leo đề phòng áp thấp nhiệt đới và bão',
          'Bổ sung vôi bột xử lý nấm đất'
        ],
        pest_alert: 'Bệnh đốm mắt cua, thán thư, bọ xít',
        pro_tip: 'Pha vôi bột 1% quét gốc thân cây gỗ ăn quả để ngừa nấm gốc và xua đuổi côn trùng đẻ trứng.',
        recommended_plant_ids: ['herb-01', 'herb-08', 'fruit-02', 'orn-02']
      },
      central: {
        climate_tag: 'Nắng nóng kéo dài, chớm áp thấp ven biển',
        climate_desc: 'Cuối chuỗi ngày khô hạn, bắt đầu có mưa rào hạ nhiệt.',
        tasks: [
          'Bắt đầu xới đất chuẩn bị cho vụ hoa và cây giống thu đông',
          'Tưới bón thúc kali hữu cơ cho cây ăn trái',
          'Dọn dẹp cành khô gãy'
        ],
        pest_alert: 'Rệp dính đen, rệp sáp vảy',
        pro_tip: 'Dùng cồn 70 độ chấm tăm bông lau sạch rệp vảy trên thân cây đinh lăng hoặc chanh cảnh.',
        recommended_plant_ids: ['herb-04', 'fruit-04', 'orn-01']
      },
      south: {
        climate_tag: 'Mùa mưa dầm, độ ẩm bão hòa',
        climate_desc: 'Mưa liên tục nhiều ngày. Cần quan tâm hàng đầu đến thoát nước đáy chậu.',
        tasks: [
          'Kê chậu nghiêng nhẹ nếu đáy đọng nước',
          'Rải vôi khử chua giá thể do nước mưa có tính axit',
          'Ngừng bón phân tan nhanh trong những ngày mưa to liên tục'
        ],
        pest_alert: 'Thối nhũn gốc, cuốn chiếu cắn rễ non',
        pro_tip: 'Treo vỏ bưởi hoặc vỏ cam quanh chậu để đuổi sên nhớt và cuốn chiếu tự nhiên không dùng hóa chất.',
        recommended_plant_ids: ['herb-02', 'herb-06', 'fruit-05', 'orn-04']
      }
    }
  },
  8: {
    month: 8,
    title_vi: 'Tháng 8 - Tiết Lập Thu & Xử Thử',
    title_en: 'August - Early Autumn & Season Shift',
    solar_term_vi: 'Gió thu heo may, khí trời mát dịu dần',
    solar_term_en: 'Crisp autumn breeze, pleasant cooling',
    regions: {
      north: {
        climate_tag: 'Chuyển mùa thu mát mẻ, nắng hanh nhẹ',
        climate_desc: 'Thời điểm lý tưởng thứ hai trong năm để làm mới lại toàn bộ vườn ban công.',
        tasks: [
          'Gieo hạt vụ đông xuân: cúc tần, tía tô, ngải cứu, cà chua bi',
          'Thay giá thể mới giàu mùn giun quế',
          'Bấm ngọn kích chồi nhánh cho thảo dược'
        ],
        pest_alert: 'Sâu xanh ăn lá, bướm đẻ trứng trên lá non',
        pro_tip: 'Tự pha chế thuốc trừ sâu sinh học từ tỏi, ớt, gừng ngâm rượu 1 tuần xịt phòng bướm đẻ trứng.',
        recommended_plant_ids: ['herb-02', 'herb-03', 'fruit-01', 'fruit-03', 'orn-02']
      },
      central: {
        climate_tag: 'Bắt đầu mùa mưa bão miền Trung',
        climate_desc: 'Gió to, lượng mưa tăng vọt đột ngột. Cần bảo vệ an toàn cho giàn cây ban công.',
        tasks: [
          'Hạ thấp các chậu cây cao xuống sát mặt sàn',
          'Buộc dây cố định chậu và giàn leo vào lan can sắt chắc chắn',
          'Dọn sạch cống thoát nước ban công'
        ],
        pest_alert: 'Dập nát lá, ngập rễ, thối thân do nước ứ đọng',
        pro_tip: 'Dùng bao tải lưới hoặc bạt che phủ tạm thời khi dự báo có gió bão giật cấp 6 trở lên.',
        recommended_plant_ids: ['herb-01', 'herb-04', 'orn-03']
      },
      south: {
        climate_tag: 'Mùa mưa đều đặn, ấm áp',
        climate_desc: 'Nhiệt độ mát mẻ 26-30°C. Cây đâm tược hoa nhiều chuẩn bị cho mùa trái rộ.',
        tasks: [
          'Bón bổ sung lân và kali hữu cơ hỗ trợ tạo mầm hoa',
          'Tỉa các chồi vượt không hiệu quả',
          'Gieo thêm các loại thảo dược rau mùi, húng quế'
        ],
        pest_alert: 'Bọ xít hút nhựa đọt non, thán thư',
        pro_tip: 'Rắc tro trấu hoặc vỏ trứng gà nghiền nát quanh gốc cung cấp canxi tự nhiên giúp cành cứng cáp.',
        recommended_plant_ids: ['fruit-03', 'fruit-06', 'herb-07', 'orn-01']
      }
    }
  },
  9: {
    month: 9,
    title_vi: 'Tháng 9 - Tiết Bạch Lộ & Thu Phân',
    title_en: 'September - Golden Autumn & Sweet Harvest',
    solar_term_vi: 'Trời thu trong vắt, sương sớm long lanh',
    solar_term_en: 'Clear autumn sky, morning dew',
    regions: {
      north: {
        climate_tag: 'Mùa thu vàng, nắng dịu mát',
        climate_desc: 'Nhiệt độ 25-31°C, cuối tháng mát dần, độ ẩm vừa phải. Các loại cây thảo dược cho dược tính thơm và đậm đà nhất.',
        tasks: [
          'Thu hoạch lá cành thảo dược làm trà thảo mộc',
          'Bón đón hoa cho các loại cây cảnh ra hoa mùa lạnh',
          'Gieo cúc la mã, xà lách tím, rau thơm các loại'
        ],
        pest_alert: 'Rệp bông trắng, sâu đo xanh',
        pro_tip: 'Tận dụng nắng thu hanh nhẹ để sấy trà thảo dược trong bóng râm giữ nguyên mùi thơm tinh dầu.',
        recommended_plant_ids: ['herb-01', 'herb-02', 'herb-03', 'fruit-01', 'orn-02', 'orn-04']
      },
      central: {
        climate_tag: 'Vào mùa mưa lũ miền Trung',
        climate_desc: 'Mưa trung bình khoảng 350 mm ở Đà Nẵng và còn tăng tiếp trong tháng 10. Ưu tiên chống úng, chống thối rễ.',
        tasks: [
          'Tạm ngưng toàn bộ việc bón phân rễ',
          'Kê chậu lên cao khỏi dòng nước chảy sàn',
          'Tỉa sạch cành lá úa hỏng tránh nấm lan rộng'
        ],
        pest_alert: 'Bệnh thối rễ Phytophthora lây lan nhanh qua dòng nước',
        pro_tip: 'Tưới dung dịch Trichoderma dạng đậm đặc vào bầu đất định kỳ 10 ngày/lần để bảo vệ mao rễ non.',
        recommended_plant_ids: ['herb-04', 'orn-03', 'herb-08']
      },
      south: {
        climate_tag: 'Mưa rào buổi chiều, ban ngày nắng ráo',
        climate_desc: 'Thời tiết ấm áp, thuận lợi cho việc chăm sóc cây ăn quả ban công chuẩn bị đón vụ Tết.',
        tasks: [
          'Bắt đầu khoanh vỏ nhẹ hoặc siết nước kích hoa cho cây cóc Thái, ổi lê',
          'Bón phân dơi hoặc phân cá ủ giàu phốt-pho',
          'Gieo hạt cà chua bi lùn đón trái đỏ đầu năm mới'
        ],
        pest_alert: 'Ruồi vàng đục trái, bọ trĩ',
        pro_tip: 'Treo bẫy ruồi vàng bả protein sinh học cách chậu 1.5m để dụ ruồi đực ra xa cây trồng.',
        recommended_plant_ids: ['fruit-01', 'fruit-04', 'fruit-05', 'herb-05']
      }
    }
  },
  10: {
    month: 10,
    title_vi: 'Tháng 10 - Tiết Hàn Lộ & Sương Giáng',
    title_en: 'October - Cold Dew & Frost Descent',
    solar_term_vi: 'Gió mùa đông bắc tràn về, đêm lạnh ngày hanh',
    solar_term_en: 'Northeast monsoon, cool nights crisp days',
    regions: {
      north: {
        climate_tag: 'Thu mát, hanh khô dần',
        climate_desc: 'Trung bình 22-29°C, mưa giảm. Ngày hanh đất chậu khô mặt nhanh. Tháng gieo chính của rau vụ đông.',
        tasks: [
          'Gieo hoặc cấy rau vụ đông: su hào, cải bắp, cà rốt, xà lách, cải cúc',
          'Đặt củ khoai tây từ 25/10, trồng tỏi trong tháng',
          'Phủ gốc bằng xơ dừa hoặc trấu hun để giữ ẩm ngày hanh'
        ],
        pest_alert: 'Rầy phấn trắng, bệnh khô cháy mép lá do gió hanh',
        pro_tip: 'Kiểm tra độ ẩm bằng cách ấn ngón tay sâu 2 cm, khô mới tưới. Mặt đất khô chưa chắc bên dưới đã khô.',
        recommended_plant_ids: ['herb-02', 'herb-06', 'fruit-01', 'orn-02', 'orn-04']
      },
      central: {
        climate_tag: 'Đỉnh mùa mưa lũ',
        climate_desc: 'Tháng mưa nhiều nhất năm, trung bình khoảng 630 mm ở Đà Nẵng. Chưa nên gieo ngoài trời.',
        tasks: [
          'Kê cao chậu, kiểm tra lỗ thoát nước và cống ban công sau mỗi trận mưa',
          'Ươm sẵn cây con dưới mái che để trồng khi mưa giảm',
          'Cố định giàn, hạ chậu treo khi có tin bão'
        ],
        pest_alert: 'Thối rễ, lở cổ rễ cây con, ốc sên',
        pro_tip: 'Tạm ngừng bón phân khi mưa liên tục: phân bị rửa trôi và rễ úng không hút được.',
        recommended_plant_ids: ['herb-01', 'herb-03', 'fruit-02', 'orn-01']
      },
      south: {
        climate_tag: 'Cuối mùa mưa, chuẩn bị sang mùa khô',
        climate_desc: 'Mưa thưa dần, chỉ còn mưa rào ngắn. Nắng ban ngày dài hơn, thích hợp ủ phân và bón đón hoa.',
        tasks: [
          'Gieo vụ rau mùa mát: cà chua, cải bắp, xà lách khi mưa thưa dần',
          'Ngừng bón đạm cho mai vàng, chuyển sang phân nhiều lân và kali',
          'Tỉa gọn tán cây ăn quả'
        ],
        pest_alert: 'Sâu đục nụ hoa, bọ trĩ phá cánh hoa non',
        pro_tip: 'Giảm tưới nước 3-5 ngày để cây tạo mầm hoa, sau đó tưới đẫm trở lại kết hợp phân lân hữu cơ.',
        recommended_plant_ids: ['fruit-04', 'fruit-05', 'orn-01', 'orn-02']
      }
    }
  },
  11: {
    month: 11,
    title_vi: 'Tháng 11 - Tiết Lập Đông & Tiểu Tuyết',
    title_en: 'November - Early Winter & Cool-Season Greens',
    solar_term_vi: 'Đầu đông se lạnh miền Bắc, nắng vàng rực rỡ phương Nam',
    solar_term_en: 'Crisp winter North, golden sunshine South',
    regions: {
      north: {
        climate_tag: 'Se lạnh, khô hanh',
        climate_desc: 'Trung bình 19-25°C, ít mưa. Thời tiết đẹp cho hầu hết rau vụ đông.',
        tasks: [
          'Đặt củ khoai tây trước ngày 15/11',
          'Gieo nối lứa xà lách, cải cúc, rau mùi, củ cải',
          'Tưới buổi sáng khi đã có nắng',
          'Chăm sóc cà chua bi vụ đông đang đậu quả'
        ],
        pest_alert: 'Sâu tơ và rệp trên rau họ cải, bọ trĩ, nấm xám',
        pro_tip: 'Trùm túi ni-lông trong lên cây ưa ấm vào ban đêm nếu nhiệt độ xuống dưới 13°C, sáng mở ra cho thoáng.',
        recommended_plant_ids: ['fruit-01', 'herb-02', 'herb-03', 'herb-06', 'orn-04']
      },
      central: {
        climate_tag: 'Mưa còn nhiều, trời mát dần',
        climate_desc: 'Đà Nẵng còn mưa trung bình khoảng 450 mm. Chuẩn bị đất và cây con cho vụ đông xuân.',
        tasks: [
          'Thay lớp đất mặt bị rửa trôi, trộn thêm phân hữu cơ hoai mục',
          'Ươm cải bắp, su hào, cà chua dưới mái che',
          'Tỉa cành gãy, lá bệnh sau mưa bão'
        ],
        pest_alert: 'Thối rễ, thán thư, ốc sên',
        pro_tip: 'Gieo rải lứa cách nhau 7 đến 10 ngày để mưa lớn không làm mất hết cây con cùng lúc.',
        recommended_plant_ids: ['herb-01', 'herb-04', 'fruit-02', 'orn-01']
      },
      south: {
        climate_tag: 'Mùa khô nắng ấm chan hòa',
        climate_desc: 'Trung bình 23-31°C, mưa giảm nhanh. Mùa trồng rau thuận lợi nhất trong năm ở miền Nam.',
        tasks: [
          'Chăm sóc bưởi da xanh mini, chanh tứ quý nuôi quả vàng đón Tết',
          'Tưới nước 2 lần/ngày sáng sớm và chiều mát',
          'Bổ sung phân hữu cơ vi sinh định kỳ 10 ngày/lần',
          'Nhân giống các loại thảo dược bằng cành giâm'
        ],
        pest_alert: 'Bọ trĩ phá hoa mai và hoa kiểng, nhện đỏ',
        pro_tip: 'Bọ trĩ thích chỗ khô nóng: phun nước mặt dưới lá buổi sáng và treo bẫy dính để theo dõi.',
        recommended_plant_ids: ['fruit-03', 'fruit-04', 'fruit-05', 'herb-04', 'orn-01', 'orn-03']
      }
    }
  },
  12: {
    month: 12,
    title_vi: 'Tháng 12 - Tiết Đại Tuyết & Đông Chí',
    title_en: 'December - Deep Winter & Tet Bloom Countdown',
    solar_term_vi: 'Rét đậm cuối đông, đếm ngược mùa hoa Tết',
    solar_term_en: 'Deep winter chill, countdown to Spring Tet',
    regions: {
      north: {
        climate_tag: 'Lạnh khô, có đợt rét đậm',
        climate_desc: 'Trung bình 16-22°C, đợt rét mạnh có thể xuống dưới 10°C. Rau ưa lạnh vẫn lớn tốt, cây ưa ấm gần như ngừng phát triển.',
        tasks: [
          'Gieo nối lứa cải, xà lách, cải cúc, rau mùi để ăn Tết',
          'Tưới vừa đủ ẩm vào buổi sáng, không để đọng nước qua đêm',
          'Dời cây ưa ấm vào chỗ khuất gió',
          'Thu hoạch cà chua bi chín'
        ],
        pest_alert: 'Vàng lá do lạnh rễ, nấm xám, rệp',
        pro_tip: 'Đêm dưới 13°C, trùm màng hoặc túi ni-lông lên cây ưa ấm và mở ra khi có nắng.',
        recommended_plant_ids: ['fruit-01', 'herb-02', 'herb-06', 'orn-04']
      },
      central: {
        climate_tag: 'Mưa giảm dần, trời mát',
        climate_desc: 'Trung bình 20-25°C, mưa còn khoảng 220 mm ở Đà Nẵng. Mở đầu vụ rau đông xuân.',
        tasks: [
          'Gieo rau đông xuân khi trời ráo: cải, xà lách, đậu cô ve, củ cải',
          'Trồng cây con cà chua, cải bắp, su hào ra chậu lớn',
          'Làm luống và chậu thoát nước tốt vì vẫn có đợt mưa'
        ],
        pest_alert: 'Rệp bông bám cuống quả, sâu ăn cánh hoa',
        pro_tip: 'Vệ sinh gốc chậu sạch sẽ, gom sạch lá rụng để triệt tiêu nơi trú ẩn mùa đông của côn trùng.',
        recommended_plant_ids: ['herb-01', 'fruit-02', 'orn-01', 'orn-02']
      },
      south: {
        climate_tag: 'Nắng ấm hanh nhẹ, se lạnh về đêm',
        climate_desc: 'Nhiệt độ 21-31°C. Vụ mùa thu hoạch quả ngọt và chuẩn bị hoa xuân tưng bừng đón Tết.',
        tasks: [
          'Lên lịch tuốt lá mai vàng, thường khoảng rằm tháng Chạp, sớm hay muộn tùy nụ',
          'Chăm sóc quất cảnh, ớt cảnh đang nuôi quả',
          'Lắp bình tưới bấc hoặc hẹn giờ nếu về quê dài ngày'
        ],
        pest_alert: 'Bọ trĩ cắn cánh hoa, kiến mang rệp lên ngọn',
        pro_tip: 'Quấn một vòng băng dính hai mặt quanh gốc chậu để ngăn đàn kiến tha rệp sáp trèo lên ngọn cây.',
        recommended_plant_ids: ['fruit-04', 'fruit-05', 'orn-01', 'orn-02', 'herb-04']
      }
    }
  }
};
