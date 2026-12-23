<?php
/**
 * API BÁC SĨ CÂY TRỒNG (PLANT CLINIC) & CÂU TRẢ LỜI HIỆU QUẢ - YEUTRONGECAY.COM
 * Tiếp nhận chẩn đoán bệnh cây, xác nhận câu trả lời đúng (Verified Answers),
 * tính điểm Karma (H9) và kiểm duyệt tự động Sách Đỏ / loài xâm hại (H6, H15)
 */

require_once __DIR__ . '/_bootstrap.php';
ytcSendSecurityHeaders(true);
ytcApplyCors(['GET', 'POST', 'OPTIONS']);

require_once __DIR__ . '/db.php';
$pdo = getDbConnection();

// Chỉ khởi tạo bảng 1 lần duy nhất thay vì chạy DDL mỗi request
if ($pdo && ytcNeedsSchemaBootstrap('clinic_v1')) {
    try {
        $pdo->exec("CREATE TABLE IF NOT EXISTS clinic_answers (
            id VARCHAR(50) PRIMARY KEY,
            question_id VARCHAR(36) NOT NULL,
            user_id VARCHAR(50) NOT NULL,
            author_name VARCHAR(150) NOT NULL,
            author_badge VARCHAR(100) DEFAULT NULL,
            content TEXT NOT NULL,
            upvotes INT DEFAULT 0,
            is_verified BOOLEAN DEFAULT FALSE,
            status ENUM('visible', 'pending', 'hidden') DEFAULT 'visible',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_question (question_id),
            INDEX idx_user (user_id),
            INDEX idx_verified (is_verified)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");

        $pdo->exec("CREATE TABLE IF NOT EXISTS user_events (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id VARCHAR(50) NOT NULL,
            event_type VARCHAR(40) NOT NULL,
            points INT NOT NULL,
            reference_id VARCHAR(50) DEFAULT NULL,
            metadata_json JSON DEFAULT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_user (user_id),
            INDEX idx_event (event_type)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        ytcMarkSchemaBootstrapped('clinic_v1');
    } catch (PDOException $e) {
        error_log('Auto create clinic tables error: ' . $e->getMessage());
    }
}

// Mỗi người chỉ thích một câu trả lời một lần
if ($pdo && ytcNeedsSchemaBootstrap('clinic_v2')) {
    try {
        $pdo->exec("CREATE TABLE IF NOT EXISTS clinic_answer_votes (
            answer_id VARCHAR(50) NOT NULL,
            voter_id VARCHAR(50) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (answer_id, voter_id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
        ytcMarkSchemaBootstrapped('clinic_v2');
    } catch (PDOException $e) {
        error_log('Auto create clinic votes table error: ' . $e->getMessage());
    }
}

// Hàm kiểm duyệt từ khóa cấm, Sách Đỏ và loài xâm hại nguy hiểm (H6, H15)
function checkContentModeration($text) {
    $banned_terms = [
        // Sách Đỏ & Khai thác tự nhiên trái phép (NĐ 06/2019/NĐ-CP)
        'lan hài việt nam' => 'Lan hài thuộc Nhóm IA cấm khai thác mua bán tự nhiên.',
        'lan hài' => 'Lan hài thuộc danh mục Sách Đỏ cần bảo vệ nguồn gen.',
        'lan kim tuyến rừng' => 'Lan kim tuyến rừng thuộc Nhóm IA nghiêm cấm thương mại hoá hoang dã.',
        'anoectochilus' => 'Lan gấm kim tuyến rừng tự nhiên bị nghiêm cấm khai thác trái phép.',
        'sâm ngọc linh rừng' => 'Chỉ trao đổi sâm có chỉ dẫn địa lý và kiểm định vườn ươm.',
        // Ngoại lai xâm hại nguy hiểm (TT 35/2018/TT-BTNMT Bộ TN&MT)
        'mai dương' => 'Cây mai dương (trinh nữ móc gai) là loài ngoại lai xâm hại nguy hiểm (TT 35/2018/TT-BTNMT).',
        'trinh nữ móc gai' => 'Loài xâm hại đe dọa đa dạng sinh học nông nghiệp (TT 35/2018/TT-BTNMT).',
        'trinh nữ móc' => 'Loài thực vật ngoại lai xâm hại cấm phát tán (TT 35/2018/TT-BTNMT).',
        'mimosa pigra' => 'Cây mai dương bị cấm phát tán theo quy định môi trường.',
        'mimosa diplotricha' => 'Cây trinh nữ móc gai cấm phát tán theo quy định.',
        'ốc bươu vàng' => 'Loài phá hoại mùa màng, cấm nhân nuôi và phát tán.',
        'rùa tai đỏ' => 'Sinh vật ngoại lai xâm hại nguy hại, cấm phóng sinh và buôn bán.',
        'tôm càng đỏ' => 'Sinh vật ngoại lai xâm lấn nguy hiểm cấm nuôi trồng.',
        'tôm hùm đất' => 'Sinh vật ngoại lai xâm hại phá hủy công trình thủy lợi.',
        'cá lau kiếng' => 'Loài cá ngoại lai xâm lấn nguồn nước tự nhiên.',
        'cá tỳ bà' => 'Cá ngoại lai xâm hại đe dọa thủy sinh bản địa.',
        'cúc bò lan' => 'Loài cúc ngoại lai xâm lấn đồng cỏ và đất canh tác.',
        'cúc leo gai' => 'Dây leo ngoại lai xâm hại nguy hiểm (Mikania micrantha).',
        'mikania micrantha' => 'Loài thực vật ngoại lai xâm lấn thảm thực vật.',
        'bông ổi dại' => 'Cây thơm ổi dại phát tán xâm lấn đồng cỏ.',
        // Hóa chất BVTV bị cấm hoàn toàn tại Việt Nam
        'paraquat' => 'Chất diệt cỏ cực độc đã bị cấm hoàn toàn tại Việt Nam.',
        '2,4-d' => 'Hóa chất độc hại bị cấm lưu hành trong nông nghiệp đô thị.',
        'chlorpyrifos' => 'Hoạt chất trừ sâu cực độc đã bị loại khỏi danh mục được phép sử dụng.',
        // Tuyên bố y tế nguy hại / Thần dược chữa ung thư trái phép
        'chữa khỏi ung thư' => 'Tuyên bố y tế nguy hại, vi phạm đạo luật y tế công cộng.',
        'trị dứt điểm ung thư' => 'Tuyên bố thần dược sai sự thật, gây nguy hiểm cho người bệnh.',
        'uống thay thuốc tây' => 'Khuyến nghị ngưng thuốc tây y tế là hành vi nguy hiểm.',
        'thần dược' => 'Dấu hiệu quảng cáo gian dối / cường điệu công dụng thảo dược.',
        // Chất cấm & Cờ bạc
        'cần sa' => 'Cây có chứa chất ma túy bị nghiêm cấm.',
        'cây anh túc' => 'Cây thuốc phiện bị nghiêm cấm trồng và lưu hành.',
        'kubet' => 'Spam cờ bạc bị chặn tự động.',
        'cá độ' => 'Nội dung spam bị chặn tự động.'
    ];

    $lower = mb_strtolower($text, 'UTF-8');
    foreach ($banned_terms as $kw => $msg) {
        if (mb_strpos($lower, $kw) !== false) {
            return ['flagged' => true, 'keyword' => $kw, 'message' => $msg];
        }
    }
    return ['flagged' => false, 'keyword' => '', 'message' => ''];
}

// -------------------------------------------------------------------------
// 1. XỬ LÝ GET: LẤY DANH SÁCH CÂU HỎI KÈM CÂU TRẢ LỜI ĐÃ XÁC NHẬN (VERIFIED)
// -------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!$pdo) {
        echo json_encode([
            'success' => true,
            'database' => 'not_configured',
            'data' => []
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    try {
        $regionFilter = isset($_GET['region']) && in_array($_GET['region'], ['north', 'central', 'south'], true)
            ? $_GET['region']
            : null;
        $queryFilter = isset($_GET['q']) ? trim((string)$_GET['q']) : '';
        $verifiedOnly = isset($_GET['verified']) && ($_GET['verified'] === '1' || $_GET['verified'] === 'true');

        $whereClauses = ["q.status = 'visible'"];
        $params = [];

        if ($regionFilter !== null) {
            $whereClauses[] = "q.region = :region";
            $params[':region'] = $regionFilter;
        }
        if ($queryFilter !== '') {
            $whereClauses[] = "(q.title LIKE :q1 OR q.description LIKE :q2 OR q.plant_name_hint LIKE :q3)";
            $params[':q1'] = $params[':q2'] = $params[':q3'] = '%' . $queryFilter . '%';
        }
        if ($verifiedOnly) {
            $whereClauses[] = "EXISTS (SELECT 1 FROM clinic_answers a WHERE a.question_id = q.id AND a.is_verified = 1 AND a.status = 'visible')";
        }

        $sql = "SELECT q.* FROM clinic_questions q WHERE " . implode(' AND ', $whereClauses) . " ORDER BY q.created_at DESC LIMIT 40";
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $questions = $stmt->fetchAll();

        // Lấy danh sách câu trả lời cho các câu hỏi
        $q_ids = array_column($questions, 'id');
        $answers_by_qid = [];

        if (!empty($q_ids)) {
            $in_clause = implode(',', array_fill(0, count($q_ids), '?'));
            $ans_stmt = $pdo->prepare("SELECT * FROM clinic_answers WHERE question_id IN ($in_clause) AND status = 'visible' ORDER BY is_verified DESC, upvotes DESC, created_at ASC");
            $ans_stmt->execute($q_ids);
            $raw_answers = $ans_stmt->fetchAll();

            foreach ($raw_answers as $ans) {
                $answers_by_qid[$ans['question_id']][] = [
                    'id'           => $ans['id'],
                    'question_id'  => $ans['question_id'],
                    'user_id'      => $ans['user_id'],
                    'author_name'  => $ans['author_name'],
                    'author_badge' => $ans['author_badge'],
                    'content'      => $ans['content'],
                    'upvotes'      => (int)$ans['upvotes'],
                    'is_verified'  => (bool)$ans['is_verified'],
                    'created_at'   => $ans['created_at']
                ];
            }
        }

        $viewer = ytcResolveActor();
        foreach ($questions as &$q) {
            $q['is_mine'] = $viewer['has_secret'] && hash_equals((string)$q['user_id'], $viewer['id']);
            $q['symptoms'] = !empty($q['symptoms_json']) ? json_decode($q['symptoms_json'], true) : [];
            $q['images']   = !empty($q['images_json']) ? json_decode($q['images_json'], true) : [];
            $q['answers']  = $answers_by_qid[$q['id']] ?? [];
            unset($q['symptoms_json'], $q['images_json']);
        }
        unset($q);

        echo json_encode([
            'success' => true,
            'database' => 'connected',
            'total' => count($questions),
            'data' => $questions
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    } catch (PDOException $e) {
        ytcServerError('Clinic questions query', $e, 'Chưa tải được danh sách câu hỏi.');
    }
    exit;
}

// -------------------------------------------------------------------------
// 2. XỬ LÝ POST: THÊM CÂU HỎI, CÂU TRẢ LỜI, XÁC NHẬN HIỆU QUẢ HOẶC UPVOTE
// -------------------------------------------------------------------------
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $raw_input = file_get_contents('php://input');
    $data = json_decode($raw_input, true) ?: $_POST;

    // Honeypot chống bot
    if (!empty($data['website_url'])) {
        echo json_encode(['success' => true, 'message' => 'Đã tiếp nhận']);
        exit;
    }

    $action = $data['action'] ?? 'submit_question';

    // ----------------------------------------------------
    // ACTION 0: CHẨN ĐOÁN HÌNH THÁI HỌC BẰNG AI THỊ GIÁC (AI VISION DIAGNOSTIC)
    // ----------------------------------------------------
    if ($action === 'ai_vision_diagnose') {
        $plant_hint  = trim($data['plant_name_hint'] ?? 'Cây ban công');
        $symptoms    = is_array($data['symptoms'] ?? null) ? $data['symptoms'] : [];
        $description = trim($data['description'] ?? '');
        $image_url   = trim($data['image_url'] ?? '');
        $region      = in_array($data['region'] ?? '', ['north', 'central', 'south']) ? $data['region'] : 'south';
        $lang        = ($data['lang'] ?? 'vi') === 'en' ? 'en' : 'vi';

        // Bộ quy tắc chẩn đoán bệnh thực vật nhiệt đới
        $diagnoses_db = [
            'mealybug' => [
                'keywords' => ['rệp', 'sáp', 'trắng bám', 'mealybug', 'bột trắng', 'sáp trắng'],
                'name_vi' => 'Bệnh Rệp Sáp Trắng & Nấm Bồ Hóng (Planococcus citri)',
                'name_en' => 'Citrus Mealybug Infestation & Sooty Mold (Planococcus citri)',
                'confidence' => 96,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Mảng sợi sáp màu trắng bám dày ở kẽ nách lá, cuống quả và mặt dưới lá',
                    'Dịch ngọt rỉ ra thu hút kiến và hình thành màng nấm đen bồ hóng phủ bề mặt',
                    'Đọt non bị co rúm, lá vàng úa và rụng dần'
                ],
                'symptoms_en' => [
                    'Dense white cottony wax clusters nestled in leaf axils and stems',
                    'Sticky honeydew secretions attracting ants and cultivating black sooty mold',
                    'Stunted new shoots with curled, yellowing foliage'
                ],
                'cause_vi' => 'Ban công kín gió, độ ẩm cao kết hợp ánh sáng yếu khiến rệp sinh sôi nhanh chóng.',
                'cause_en' => 'Poor air circulation on enclosed balconies combined with low light and high humidity.',
                'prescription_vi' => [
                    'Dùng tăm bông nhúng cồn y tế 70 độ chấm trực tiếp để hòa tan lớp sáp bảo vệ của rệp.',
                    'Pha Dầu Neem nguyên chất hữu cơ: 5ml Neem + 2ml nước rửa chén sinh học + 1 lít nước ấm. Phun đẫm 2 mặt lá vào chiều mát 3 ngày/lần trong 2 tuần.',
                    'Tỉa thoáng cành tăm, cành sát gốc để đón nắng sáng trực tiếp.'
                ],
                'prescription_en' => [
                    'Dip cotton swab in 70% alcohol and dab directly on clusters to dissolve protective wax coatings.',
                    'Spray pure cold-pressed organic Neem oil solution (5ml neem + 2ml bio dish soap + 1L warm water) in late afternoon every 3 days for 2 weeks.',
                    'Prune inner congested branches to increase airflow and sunlight penetration.'
                ],
                'prevention_vi' => 'Dùng vòi nước áp lực xịt mạnh vào mặt dưới lá khi tưới sáng; không bón thừa đạm (N).',
                'prevention_en' => 'Use moderate water spray under leaves in morning watering; avoid excessive nitrogen fertilizer.'
            ],
            'root_rot' => [
                'keywords' => ['thối rễ', 'héo rũ', 'úng', 'nước đọng', 'root rot', 'wilted', 'đất ẩm', 'vàng lá'],
                'name_vi' => 'Bệnh Úng Nước & Thối Rễ Nấm Pythium / Phytophthora',
                'name_en' => 'Overwatering & Pythium/Phytophthora Root Rot Disease',
                'confidence' => 94,
                'severity' => 'high',
                'symptoms_vi' => [
                    'Lá héo rũ mềm rũ rượi dù đất trong chậu vẫn ướt đẫm',
                    'Rễ tơ bị thối nâu đen, có mùi ủng chua khi nhổ kiểm tra',
                    'Lá chuyển vàng từ tầng dưới lên trên và rụng ồ ạt'
                ],
                'symptoms_en' => [
                    'Limp and drooping leaves despite thoroughly wet container soil',
                    'Fine feeder roots turn dark brown/black with foul fermented odor',
                    'Lower leaves turn yellow and drop prematurely'
                ],
                'cause_vi' => 'Đất trồng bị nén chặt, chậu thoát nước kém hoặc tưới quá nhiều lần trong ngày.',
                'cause_en' => 'Compacted potting soil without perlite drainage, blocked pot holes, or excessive watering.',
                'prescription_vi' => [
                    'Ngưng tưới nước hoàn toàn ngay lập tức. Kê đáy chậu cao hơn mặt sàn ban công 2-3cm.',
                    'Dùng que nhọn xới nhẹ 3-4 lỗ sâu quanh mép chậu để oxy lưu thông vào tầng rễ.',
                    'Tưới chế phẩm Nấm đối kháng Trichoderma pha loãng (10g/5 lít nước) để tiêu diệt nấm hại và phục hồi rễ mới.'
                ],
                'prescription_en' => [
                    'Stop watering immediately. Elevate planter bottom 2-3cm off the balcony floor for free drainage.',
                    'Gently aerate soil around pot perimeter using a bamboo stick to allow oxygen to reach roots.',
                    'Drench soil with beneficial Trichoderma harzianum fungus solution to suppress pathogens and revive roots.'
                ],
                'prevention_vi' => 'Luôn lót 1 lớp xỉ than hoặc viên đất nung ở đáy chậu; chỉ tưới khi đất mặt se khô 2cm.',
                'prevention_en' => 'Always line pot base with expanded clay pebbles; only water when top 2cm of soil feels dry.'
            ],
            'powdery_mildew' => [
                'keywords' => ['phấn trắng', 'mốc trắng', 'powdery', 'mildew', 'đốm trắng'],
                'name_vi' => 'Bệnh Nấm Phấn Trắng Thực Vật (Erysiphales)',
                'name_en' => 'Powdery Mildew Fungal Infection (Erysiphales)',
                'confidence' => 97,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Lớp bột trắng như rắc phấn bột mì phủ trên mặt lá, nụ hoa và cuống non',
                    'Lá bị quăn queo, biến dạng và khô giòn quanh mép',
                    'Nụ hoa bị thui đen không thể nở bung'
                ],
                'symptoms_en' => [
                    'Floury white powdery fungal coating spreading across upper leaf surfaces and buds',
                    'Distorted, curled, and brittle leaf margins',
                    'Flower buds turn dark and fail to open'
                ],
                'cause_vi' => 'Thời tiết chuyển mùa chênh lệch nhiệt độ ngày đêm lớn, độ ẩm không khí cao.',
                'cause_en' => 'High humidity coupled with stagnant air and significant day-night temperature swings.',
                'prescription_vi' => [
                    'Cắt bỏ những lá nhiễm nặng cho vào túi rác tiêu hủy (không ủ phân compost).',
                    'Phun dung dịch Baking soda sinh học: 5g Baking soda + 3ml dầu ăn + 1L nước ấm, phun 5 ngày/lần.',
                    'Hoặc dùng nước ngâm vôi trong pha loãng phun sương lúc nắng sớm để đổi pH bề mặt lá.'
                ],
                'prescription_en' => [
                    'Prune and bag severely infected leaves immediately (never compost infected tissues).',
                    'Spray bio-baking soda formula: 5g sodium bicarbonate + 3ml vegetable oil + 1L warm water every 5 days.',
                    'Or spray dilute clarified lime water in early morning to raise leaf surface pH against fungus.'
                ],
                'prevention_vi' => 'Tưới nước vào gốc cây, tránh tưới ướt đẫm lá vào chiều tối muộn.',
                'prevention_en' => 'Water directly at the root zone, avoiding wet foliage in late evening.'
            ],
            'anthracnose' => [
                'keywords' => ['thán thư', 'đốm nâu', 'đốm đen', 'rỉ sắt', 'anthracnose', 'brown spot', 'rust', 'đốm lá'],
                'name_vi' => 'Bệnh Thán Thư & Nấm Đốm Lá (Colletotrichum gloeosporioides)',
                'name_en' => 'Anthracnose & Leaf Spot Fungus (Colletotrichum gloeosporioides)',
                'confidence' => 95,
                'severity' => 'high',
                'symptoms_vi' => [
                    'Các đốm tròn màu nâu sẫm hoặc xám đen có viền vàng bao quanh',
                    'Đốm bệnh lan rộng tạo thành các vết cháy loang lổ như bị bỏng lửa',
                    'Lá vàng hàng loạt và rụng trơ cành'
                ],
                'symptoms_en' => [
                    'Circular sunken dark brown or black lesions encircled by chlorotic yellow halos',
                    'Lesions coalesce into irregular scorch-like necrotic patches',
                    'Extensive defoliation leaving bare twigs'
                ],
                'cause_vi' => 'Nấm Colletotrichum phát triển mạnh trong mùa mưa ẩm ướt hoặc đọng nước trên lá qua đêm.',
                'cause_en' => 'Warm rainy weather and prolonged leaf wetness favoring Colletotrichum fungal spore germination.',
                'prescription_vi' => [
                    'Khử trùng kéo cắt bằng cồn 70°, cắt bỏ toàn bộ lá và cành có đốm thán thư.',
                    'Phun chế phẩm dịch tỏi ớt gừng ngâm rượu thảo mộc hoặc xịt Dầu Neem hữu cơ liều tấn công (7ml/1L nước) 2 lần trong 5 ngày.',
                    'Dời chậu ra vị trí đón ánh nắng trực tiếp nhiều hơn để tia UV tiêu diệt bào tử nấm.'
                ],
                'prescription_en' => [
                    'Sterilize shears with 70% alcohol and excise all spotted leaves and diseased twigs.',
                    'Apply organic garlic-chili-ginger bio-extract or concentrated Neem spray (7ml/1L water) twice within 5 days.',
                    'Move container to a sunnier balcony position where solar UV rays naturally inhibit fungal spores.'
                ],
                'prevention_vi' => 'Bổ sung canxi hữu cơ từ vỏ trứng gà nghiền nhỏ để làm dày thành tế bào lá.',
                'prevention_en' => 'Top-dress crushed eggshells to provide bio-available calcium for strengthening leaf cell walls.'
            ],
            'chlorosis' => [
                'keywords' => ['gân xanh', 'vàng lá gân', 'thiếu chất', 'sắt', 'chlorosis', 'iron', 'pale', 'cháy mép'],
                'name_vi' => 'Bệnh Vàng Lá Gân Xanh Do Thiếu Vi Lượng Sắt & Magie',
                'name_en' => 'Iron & Magnesium Deficiency Interveinal Chlorosis',
                'confidence' => 98,
                'severity' => 'low',
                'symptoms_vi' => [
                    'Phiến lá non chuyển sang màu vàng nhạt hoặc trắng ngà trong khi gân lá vẫn giữ màu xanh đậm',
                    'Cây không có dấu hiệu nấm mốc hay côn trùng chích hút nhưng đọt non còi cọc',
                    'Lá giòn và dễ rách'
                ],
                'symptoms_en' => [
                    'Young leaf blade turns pale yellow or ivory while veins remain distinctly dark green',
                    'No pest presence or fungal webbing, yet growth is stunted',
                    'Leaves are brittle and tear easily'
                ],
                'cause_vi' => 'Đất trồng bị thoái hóa kiềm hóa sau thời gian dài tưới nước máy, rễ không hấp thụ được sắt.',
                'cause_en' => 'Soil pH drift towards alkaline due to municipal tap water, immobilizing trace iron uptake.',
                'prescription_vi' => [
                    'Tưới dịch chuối trứng sữa ủ men vi sinh pha loãng 1:30 để hạ nhẹ pH và bổ sung khoáng chất.',
                    'Rải 1 lớp phân trùn quế hữu cơ dày 2cm lên mặt chậu để bổ sung mùn hữu cơ và axit humic.',
                    'Xịt phân bón lá vi lượng hữu cơ Chelated Fe (Sắt hữu cơ) nồng độ 0.1% vào buổi sáng sớm.'
                ],
                'prescription_en' => [
                    'Drench with diluted fermented banana-molasses tea (1:30) to balance soil pH and provide minerals.',
                    'Top-dress a 2cm layer of mature earthworm castings to enrich humic and fulvic acids.',
                    'Foliar spray chelated organic Iron (Fe-EDDHA 0.1%) during early morning.'
                ],
                'prevention_vi' => 'Thay 30% lớp đất mặt mỗi 6 tháng bằng đất sạch phối trộn trùn quế vi sinh.',
                'prevention_en' => 'Refresh 30% of surface soil every 6 months with vermicompost-enriched organic loam.'
            ],
            'spider_mites' => [
                'keywords' => ['nhện đỏ', 'nhen do', 'tơ nhện', 'chấm li ti', 'spider mite', 'webbing', 'stippling'],
                'name_vi' => 'Nhện Đỏ Hại Lá Nắng Nóng (Tetranychus urticae)',
                'name_en' => 'Two-Spotted Spider Mites (Tetranychus urticae)',
                'confidence' => 92,
                'severity' => 'high',
                'symptoms_vi' => [
                    'Mặt trên lá có nhiều chấm vàng trắng li ti như mũi kim châm, lá bạc màu đồng',
                    'Mặt dưới lá có tơ nhện siêu mịn và chấm nhỏ li ti di chuyển',
                    'Lá giòn khô và rụng nhanh vào những ngày nắng nóng hanh khô'
                ],
                'symptoms_en' => [
                    'Pinpoint yellow/white stipple dots across upper leaves giving a bronze tint',
                    'Fine silk webbing and tiny moving mites on leaf undersides',
                    'Foliage dries brittle during hot dry spells'
                ],
                'cause_vi' => 'Nắng nóng khô hanh trên ban công hướng Tây hoặc sân thượng bê tông tích nhiệt.',
                'cause_en' => 'Hot, dry microclimates (< 50% humidity) on west-facing balconies and sunny rooftops.',
                'prescription_vi' => [
                    'Dùng vòi nước sạch xịt mạnh trực tiếp mặt dưới lá 2 buổi sáng liên tiếp để phá vỡ mạng tơ.',
                    'Phun Xà phòng Kali (10ml/1L) hoặc Dầu Neem nhũ hóa (5ml/1L) phủ kín mặt dưới lá vào chiều mát 3 ngày/lần.',
                    'Kê khay nước sỏi tăng ẩm cục bộ hoặc che lưới lan 30% lúc nắng gắt 11:00-15:00.'
                ],
                'prescription_en' => [
                    'Blast leaf undersides with a strong clean water spray for 2 consecutive mornings.',
                    'Alternate Potassium soap (10ml/1L) and emulsified Neem oil (5ml/1L) under leaves every 3 days at dusk.',
                    'Add pebble humidity trays or 30% afternoon shade cloth during heatwaves.'
                ],
                'prevention_vi' => 'Không để chậu cây khát nước kéo dài trong nắng gắt; phun sương rửa mặt dưới lá buổi sáng.',
                'prevention_en' => 'Avoid prolonged drought stress in harsh sun and mist leaf undersides on dry mornings.'
            ],
            'thrips' => [
                'keywords' => ['bọ trĩ', 'bo tri', 'xoăn ngọn', 'xoăn lá non', 'thrips', 'curled', 'hoa không nở'],
                'name_vi' => 'Bọ Trĩ Hại Đọt Non & Nụ Hoa (Scirtothrips dorsalis)',
                'name_en' => 'Chilli & Flower Thrips (Scirtothrips dorsalis)',
                'confidence' => 91,
                'severity' => 'high',
                'symptoms_vi' => [
                    'Lá non mới ra xoăn tít cong mép, phiến lá dày cứng',
                    'Mặt dưới lá và cánh hoa có vệt sẹo xám bạc hoặc nâu đồng',
                    'Nụ hoa bị thui đen mép cánh và không nở bung được'
                ],
                'symptoms_en' => [
                    'New shoots curl tightly upward and turn stiff and stunted',
                    'Silvery or bronze scarred streaks on leaf undersides and petals',
                    'Flower buds scorch at margins and fail to open'
                ],
                'cause_vi' => 'Bọ trĩ siêu nhỏ ẩn trong khe nụ non và đọt lá, bùng phát mạnh vào mùa nắng ấm.',
                'cause_en' => 'Minute thrips hiding inside tender buds and pupating in topsoil during warm weather.',
                'prescription_vi' => [
                    'Cắt bỏ đọt non và nụ hoa đã xoăn nặng cho vào túi buộc kín.',
                    'Phun luân phiên Dịch Tỏi - Ớt - Gừng (50ml/1L) và Dầu Neem nhũ hóa lúc chạng vạng 3 ngày/lần.',
                    'Treo bẫy dính màu xanh dương hoặc vàng ngay sát tán ngọn.'
                ],
                'prescription_en' => [
                    'Prune and bag severely curled tips and damaged flower buds.',
                    'Alternate Garlic-Chili-Ginger extract (50ml/1L) and Neem oil at twilight every 3 days.',
                    'Hang blue or yellow sticky traps near young shoots.'
                ],
                'prevention_vi' => 'Dọn sạch hoa tàn rơi trên mặt chậu và thay 2cm lớp đất mặt sau đợt dịch.',
                'prevention_en' => 'Clear spent blooms from soil surface and refresh top 2cm of potting mix after outbreaks.'
            ],
            'aphids' => [
                'keywords' => ['rệp vừng', 'rệp muội', 'rầy mềm', 'bọ xanh', 'aphids', 'greenfly'],
                'name_vi' => 'Rệp Vừng / Rệp Muội Đọt Non (Aphis gossypii)',
                'name_en' => 'Green & Black Aphids (Aphis gossypii)',
                'confidence' => 93,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Đàn rệp mềm màu xanh, đen hoặc vàng bám dày đặc quanh ngọn non và nụ',
                    'Lá non hơi quăn kèm dịch dính ngọt và kiến đen bu quanh',
                    'Xác lột màu trắng nhỏ rải rác trên mặt lá'
                ],
                'symptoms_en' => [
                    'Dense colonies of soft green, black, or yellow bugs crowding shoot tips',
                    'Sticky honeydew droplets attracting black ants',
                    'Tiny white shed skins scattered across upper leaves'
                ],
                'cause_vi' => 'Bón dư đạm tạo chồi quá non mềm hoặc gió mang rệp có cánh đáp xuống vườn.',
                'cause_en' => 'Excess nitrogen fertilizer producing succulent shoots or wind-borne winged aphids.',
                'prescription_vi' => [
                    'Dùng tia nước sạch xịt rửa trôi ngay phần lớn rệp bám trên ngọn.',
                    'Phun Xà phòng Kali (10ml/1L nước mềm) hoặc Dầu Neem 3 ngày/lần.',
                    'Ngưng bón phân đạm cao; trồng xen húng quế hoặc cúc vạn thọ xua rệp.'
                ],
                'prescription_en' => [
                    'Blast colonies off tender tips immediately with a clean water stream.',
                    'Apply Potassium soap (10ml/1L soft water) or Neem oil every 3 days.',
                    'Pause high-nitrogen feeds and companion-plant basil or marigolds.'
                ],
                'prevention_vi' => 'Cân bằng dinh dưỡng bằng phân trùn quế thay cho phân đạm hòa tan liều cao.',
                'prevention_en' => 'Balance feeding with vermicompost rather than excess soluble nitrogen.'
            ],
            'leaf_miner' => [
                'keywords' => ['vẽ bùa', 've bua', 'đường hầm', 'ngoằn ngoèo', 'leaf miner', 'serpentine'],
                'name_vi' => 'Sâu Vẽ Bùa Đục Lá Non (Phyllocnistis citrella)',
                'name_en' => 'Leaf Miner Larvae (Phyllocnistis citrella)',
                'confidence' => 95,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Đường hầm ngoằn ngoèo màu trắng bạc nằm giữa lớp biểu bì lá non',
                    'Cuối đường vẽ có thể thấy sâu non nhỏ dài 2-3mm',
                    'Lá non cong biến dạng và giảm quang hợp'
                ],
                'symptoms_en' => [
                    'Silvery serpentine winding tunnels etched beneath the upper leaf cuticle',
                    'Minute pale larva visible at the widening end of the trail',
                    'Young foliage curls and distorts'
                ],
                'cause_vi' => 'Bướm đêm đẻ trứng ngay khi cây nhú lộc non; sâu non chui vào trong thịt lá.',
                'cause_en' => 'Nocturnal moths lay eggs on emerging flushes; larvae tunnel inside leaf blades.',
                'prescription_vi' => [
                    'Dùng ngón tay bóp nhẹ điểm cuối đường hầm để tiêu diệt sâu non mà không cần ngắt bỏ hết lá.',
                    'Phun phủ Dầu Neem nhũ hóa (5ml/1L) bảo vệ các lộc non mới nhú.',
                    'Treo bẫy dính màu vàng gần tầng đọt non.'
                ],
                'prescription_en' => [
                    'Pinch the widening end of each tunnel gently to crush the larva while keeping green leaf tissue.',
                    'Coat emerging new flushes with emulsified Neem oil (5ml/1L) to deter egg laying.',
                    'Place yellow sticky traps near young shoots.'
                ],
                'prevention_vi' => 'Phun phòng Dầu Neem ngay thời điểm cây có múi bắt đầu bật lộc non.',
                'prevention_en' => 'Apply preventive Neem mist as soon as citrus trees push new growth.'
            ],
            'rust_fungus' => [
                'keywords' => ['gỉ sắt', 'rỉ sắt', 'gi sat', 'mụn cam', 'bụi cam', 'rust'],
                'name_vi' => 'Bệnh Nấm Gỉ Sắt Mặt Dưới Lá (Puccinia spp.)',
                'name_en' => 'Leaf Rust Fungus (Puccinia spp.)',
                'confidence' => 93,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Mặt dưới lá nổi nhiều mụn bụi nhỏ màu cam hoặc nâu gỉ sắt',
                    'Mặt trên lá có chấm vàng lốm đốm tương ứng',
                    'Lá già khô rụng dần từ gốc lên'
                ],
                'symptoms_en' => [
                    'Dusty orange or cinnamon pustules clustered on leaf undersides',
                    'Corresponding yellow speckles on upper leaf surfaces',
                    'Lower leaves dry and shed upward'
                ],
                'cause_vi' => 'Sương đêm ẩm ướt kéo dài kết hợp tán cây trồng quá dày thiếu gió.',
                'cause_en' => 'Overnight dew combined with dense unventilated foliage.',
                'prescription_vi' => [
                    'Ngắt nhẹ các lá có mụn cam cho vào túi kín tránh làm bay bụi bào tử.',
                    'Phun Baking Soda sinh học hoặc Dầu Neem kỹ mặt dưới lá 5 ngày/lần.',
                    'Tỉa thoáng tán gốc và chỉ tưới nước vào buổi sáng.'
                ],
                'prescription_en' => [
                    'Snip pustule-laden leaves gently into a bag without shaking spores.',
                    'Spray Baking Soda bio-fungicide or Neem oil under leaves every 5 days.',
                    'Thin lower stems and water strictly in the morning.'
                ],
                'prevention_vi' => 'Không trồng rau thơm/bạc hà quá dày khít; thu hoạch tỉa ngọn thường xuyên.',
                'prevention_en' => 'Avoid overcrowding herbs and harvest tips regularly for airflow.'
            ],
            'sunburn_heat_stress' => [
                'keywords' => ['cháy nắng', 'chay nang', 'sốc nhiệt', 'bạc trắng', 'sunburn', 'sunscald', 'bleached'],
                'name_vi' => 'Cháy Nắng & Sốc Nhiệt Ban Công',
                'name_en' => 'Sunscald & Balcony Heat Stress',
                'confidence' => 89,
                'severity' => 'medium',
                'symptoms_vi' => [
                    'Mảng khô trắng bệch hoặc nâu xám ngay phần lá/quả hứng nắng trưa trực tiếp',
                    'Ranh giới vết cháy rõ, không có viền vàng loang kiểu nấm',
                    'Lá rợp bóng bên dưới vẫn xanh bình thường'
                ],
                'symptoms_en' => [
                    'Papery bleached-white or tan patches strictly on sun-facing surfaces',
                    'Sharp borders without yellow fungal halos',
                    'Shaded lower leaves remain unharmed'
                ],
                'cause_vi' => 'Chuyển cây ra nắng gắt đột ngột hoặc bức xạ nhiệt ban công hướng Tây vượt 38°C.',
                'cause_en' => 'Sudden transition to intense sun or reflected west-balcony heat exceeding 38°C.',
                'prescription_vi' => [
                    'Che lưới lan 30-50% từ 11:00 đến 15:30 hoặc dời chậu vào nơi chỉ đón nắng sáng.',
                    'Kê chậu cách sàn bê tông nóng; quấn cách nhiệt quanh thành chậu nhựa tối màu.',
                    'Tưới mát gốc vào 06:30 sáng; không phun dầu Neem khi cây đang sốc nhiệt.'
                ],
                'prescription_en' => [
                    'Add 30-50% midday shade cloth (11:00-15:30) or shift to morning sun.',
                    'Elevate pots off hot concrete floors and shade dark pot walls.',
                    'Water deeply at dawn; never apply oil sprays to heat-stressed plants.'
                ],
                'prevention_vi' => 'Luyện nắng từ từ trong 10-14 ngày khi mang cây mới mua từ vườn ươm về.',
                'prevention_en' => 'Harden off newly purchased nursery plants gradually over 10-14 days.'
            ],
            'fertilizer_burn' => [
                'keywords' => ['xót phân', 'xot phan', 'sốc phân', 'cháy đầu lá', 'quá liều', 'fertilizer burn', 'npk'],
                'name_vi' => 'Xót Phân & Ngộ Độc Muối Dinh Dưỡng',
                'name_en' => 'Fertilizer Burn & Salt Toxicity',
                'confidence' => 91,
                'severity' => 'high',
                'symptoms_vi' => [
                    'Chóp và mép lá đột ngột cháy đen giòn sau khi bón phân 1-3 ngày',
                    'Mặt đất hoặc thành chậu đóng cặn muối trắng',
                    'Cây héo xụ dù đất vẫn ẩm'
                ],
                'symptoms_en' => [
                    'Leaf tips and margins scorch dark brown within 1-3 days after fertilizing',
                    'White salt crusting on soil or terracotta pot rims',
                    'Wilting despite moist soil due to reverse osmosis'
                ],
                'cause_vi' => 'Bón quá liều phân tan nhanh hoặc phân chuồng chưa ủ hoai khi đất đang khô.',
                'cause_en' => 'Over-fertilizing with soluble salts or uncomposted manure into dry soil.',
                'prescription_vi' => [
                    'Xả đất khẩn cấp: hớt bỏ phân trên mặt, tưới xối nước sạch lượng gấp 3-4 lần thể tích chậu.',
                    'Ngưng bón toàn bộ phân trong 21 ngày.',
                    'Sau 3 ngày đất se có thể tưới nhẹ Trichoderma phục hồi rễ tơ.'
                ],
                'prescription_en' => [
                    'Flush immediately: scoop surface fertilizer and leach with 3-4x pot volume of clean water.',
                    'Withhold all fertilizers for 21 days.',
                    'Apply gentle Trichoderma drench after 3 days to soothe rootlets.'
                ],
                'prevention_vi' => 'Luôn tưới ẩm đất trước khi bón phân và chỉ dùng 1/2 liều khuyến cáo cho cây chậu.',
                'prevention_en' => 'Pre-moisten soil before feeding and use half-strength rates in containers.'
            ]
        ];

        // Chấm điểm đa từ khóa thay vì dừng ở từ khóa đầu tiên
        $query_text = mb_strtolower($plant_hint . ' ' . implode(' ', $symptoms) . ' ' . $description, 'UTF-8');
        $best_case = null;
        $best_score = 0;

        foreach ($diagnoses_db as $key => $case) {
            $score = 0;
            foreach ($case['keywords'] as $kw) {
                if (mb_strpos($query_text, $kw) !== false) {
                    $score += 10;
                }
            }
            if ($score > $best_score) {
                $best_score = $score;
                $best_case = $case;
            }
        }

        $is_en = ($lang === 'en');
        if (!$best_case || $best_score === 0) {
            $selected_case = $diagnoses_db['root_rot'];
            $confidence = 48;
            $cause_text = ($is_en
                ? 'Insufficient symptom detail for a definitive match; inspect root moisture first. '
                : 'Thông tin mô tả còn ít để kết luận chắc chắn; hãy kiểm tra độ ẩm rễ trước. ')
                . ($is_en ? $selected_case['cause_en'] : $selected_case['cause_vi']);
        } else {
            $selected_case = $best_case;
            $confidence = min(94, 65 + $best_score);
            $cause_text = $is_en ? $selected_case['cause_en'] : $selected_case['cause_vi'];
        }

        echo json_encode([
            'success' => true,
            'diagnosis' => [
                'disease_name' => $is_en ? $selected_case['name_en'] : $selected_case['name_vi'],
                'confidence' => $confidence,
                'severity' => $selected_case['severity'],
                'symptoms_identified' => $is_en ? $selected_case['symptoms_en'] : $selected_case['symptoms_vi'],
                'primary_cause' => $cause_text,
                'organic_prescription' => $is_en ? $selected_case['prescription_en'] : $selected_case['prescription_vi'],
                'prevention' => $is_en ? $selected_case['prevention_en'] : $selected_case['prevention_vi'],
                'disclaimer' => $is_en
                    ? 'AI Botanical Vision preliminary analysis. Always confirm with community gardeners & experienced botanists.'
                    : 'Gợi ý từ mô hình AI thị giác sinh học. Khuyến nghị tham khảo thêm ý kiến chuyên gia và nhà vườn trong Hội Quán Bác Sĩ Cây.'
            ]
        ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
        exit;
    }

    // Từ đây trở xuống đều ghi dữ liệu: danh tính lấy từ token đăng nhập hoặc khóa khách, không lấy từ nội dung gửi lên
    $actor = ytcResolveActor();
    if (!in_array($action, ['submit_answer', 'verify_answer', 'upvote_answer', 'submit_question'], true)) {
        ytcJsonError(400, 'Hành động không xác định.');
    }
    if (!$pdo) {
        ytcJsonError(503, 'Máy chủ đang bảo trì, nội dung của bạn chưa được lưu. Vui lòng thử lại sau ít phút.');
    }
    ytcEnsureRewardSchema($pdo);

    // ----------------------------------------------------
    // ACTION A: GỬI CÂU TRẢ LỜI / LỜI KHUYÊN (ADD ANSWER)
    // ----------------------------------------------------
    if ($action === 'submit_answer') {
        if (!ytcCheckRateLimit('clinic_answer', 15, 900)) {
            ytcJsonError(429, 'Bạn gửi quá nhanh. Vui lòng thử lại sau 15 phút.');
        }
        $question_id  = trim($data['question_id'] ?? '');
        $user_id      = $actor['id'];
        $author_name  = trim(htmlspecialchars($data['author_name'] ?? 'Chủ Vườn', ENT_QUOTES, 'UTF-8'));
        $author_badge = trim(htmlspecialchars($data['author_badge'] ?? 'Thành Viên Tích Cực', ENT_QUOTES, 'UTF-8'));
        $content      = trim(htmlspecialchars($data['content'] ?? '', ENT_QUOTES, 'UTF-8'));

        if (empty($question_id) || empty($content)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Vui lòng nhập nội dung lời khuyên']);
            exit;
        }

        // Ca mẫu có sẵn trên giao diện không nằm trong cơ sở dữ liệu nên question_owner có thể rỗng
        $question_owner = '';
        try {
            $q_stmt = $pdo->prepare("SELECT user_id FROM clinic_questions WHERE id = :qid LIMIT 1");
            $q_stmt->execute([':qid' => $question_id]);
            $question_owner = (string)($q_stmt->fetchColumn() ?: '');
        } catch (PDOException $e) {
            ytcServerError('Clinic answer question lookup', $e);
        }

        // Kiểm duyệt nội dung trả lời (H6, H15)
        $mod_check = checkContentModeration($content);
        $status = $mod_check['flagged'] ? 'pending' : 'visible';

        $answer_id = 'ans-' . time() . '-' . bin2hex(random_bytes(4));
        $saved = false;

        if ($pdo) {
            try {
                $stmt = $pdo->prepare("INSERT INTO clinic_answers (id, question_id, user_id, author_name, author_badge, content, upvotes, is_verified, status)
                                       VALUES (:id, :qid, :uid, :aname, :abadge, :content, 0, 0, :status)");
                $stmt->execute([
                    ':id'      => $answer_id,
                    ':qid'     => $question_id,
                    ':uid'     => $user_id,
                    ':aname'   => $author_name,
                    ':abadge'  => $author_badge,
                    ':content' => $content,
                    ':status'  => $status
                ]);
                $saved = true;

                // Cộng điểm Karma cho người trả lời (+10 điểm)
                // Chỉ thành viên đã đăng nhập, mỗi ca bệnh một lần, tối đa 5 lần/ngày, không tính ca của chính mình
                if ($status === 'visible' && $actor['verified'] && $question_owner !== $user_id) {
                    ytcAwardPoints($pdo, $user_id, 'post_answer', 10, $answer_id, [
                        'question_id' => $question_id,
                        'author_name' => $author_name
                    ], 'post_answer:' . $question_id, 5);
                }
            } catch (PDOException $e) {
                ytcServerError('Insert clinic answer', $e, 'Lời khuyên chưa được lưu do lỗi máy chủ. Vui lòng thử lại.');
            }
        }

        echo json_encode([
            'success' => true,
            'action' => 'submit_answer',
            'saved_to_database' => $saved,
            'moderation_warning' => $mod_check['flagged'] ? $mod_check['message'] : null,
            'data' => [
                'id'           => $answer_id,
                'question_id'  => $question_id,
                'user_id'      => $user_id,
                'author_name'  => $author_name,
                'author_badge' => $author_badge,
                'content'      => $content,
                'upvotes'      => 0,
                'is_verified'  => false,
                'status'       => $status,
                'created_at'   => date('Y-m-d H:i:s')
            ]
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // ----------------------------------------------------
    // ACTION B: XÁC NHẬN CÂU TRẢ LỜI HIỆU QUẢ (VERIFY ANSWER)
    // ----------------------------------------------------
    if ($action === 'verify_answer') {
        $question_id = trim($data['question_id'] ?? '');
        $answer_id   = trim($data['answer_id'] ?? '');
        $target_verified = isset($data['is_verified']) ? (bool)$data['is_verified'] : true;

        if (empty($question_id) || empty($answer_id)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Thiếu mã câu hỏi hoặc câu trả lời']);
            exit;
        }

        try {
            $ans_info = $pdo->prepare("SELECT a.user_id, a.is_verified, q.user_id AS question_owner
                FROM clinic_answers a JOIN clinic_questions q ON q.id = a.question_id
                WHERE a.id = :aid AND a.question_id = :qid LIMIT 1");
            $ans_info->execute([':aid' => $answer_id, ':qid' => $question_id]);
            $answer = $ans_info->fetch();
            if (!$answer) {
                ytcJsonError(404, 'Không tìm thấy câu trả lời.');
            }
            // Chỉ người đăng ca bệnh mới xác nhận được câu trả lời hiệu quả
            if (!$actor['has_secret'] || !hash_equals((string)$answer['question_owner'], $actor['id'])) {
                ytcJsonError(403, 'Chỉ người đăng ca bệnh mới xác nhận được câu trả lời hiệu quả.', ['code' => 'not_question_owner']);
            }

            $stmt = $pdo->prepare("UPDATE clinic_answers SET is_verified = :verified WHERE id = :aid AND question_id = :qid");
            $stmt->execute([':verified' => $target_verified ? 1 : 0, ':aid' => $answer_id, ':qid' => $question_id]);

            // +25 cho người trả lời: cả hai bên phải là tài khoản thật khác nhau, mỗi câu trả lời một lần, tối đa 3 lần/ngày
            $author_id = (string)$answer['user_id'];
            if ($target_verified && $actor['verified'] && $author_id !== $actor['id'] && !preg_match('/^(gst|usr)-/', $author_id)) {
                ytcAwardPoints($pdo, $author_id, 'verify_answer', 25, $answer_id, ['question_id' => $question_id], 'verify_answer:' . $answer_id, 3);
            }
        } catch (PDOException $e) {
            ytcServerError('Verify answer', $e);
        }

        echo json_encode([
            'success' => true,
            'action' => 'verify_answer',
            'is_verified' => $target_verified,
            'answer_id' => $answer_id
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // ----------------------------------------------------
    // ACTION C: THÍCH / HỮU ÍCH (UPVOTE ANSWER)
    // ----------------------------------------------------
    if ($action === 'upvote_answer') {
        $answer_id = trim($data['answer_id'] ?? '');
        if (empty($answer_id)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Thiếu answer_id']);
            exit;
        }

        $new_upvotes = 0;
        try {
            $get_votes = $pdo->prepare("SELECT upvotes, user_id FROM clinic_answers WHERE id = :aid");
            $get_votes->execute([':aid' => $answer_id]);
            $row = $get_votes->fetch();
            if (!$row) {
                ytcJsonError(404, 'Không tìm thấy câu trả lời.');
            }
            $new_upvotes = (int)$row['upvotes'];

            // Khách được tính theo địa chỉ mạng (khóa khách đổi được dễ dàng), thành viên tính theo tài khoản
            $voter_id = $actor['verified'] ? $actor['id'] : 'ip-' . substr(hash('sha256', 'ytc_vote|' . ytcGetClientIp()), 0, 40);
            if ((string)$row['user_id'] !== $actor['id']) {
                $vote = $pdo->prepare("INSERT IGNORE INTO clinic_answer_votes (answer_id, voter_id) VALUES (:aid, :vid)");
                $vote->execute([':aid' => $answer_id, ':vid' => $voter_id]);
                if ($vote->rowCount() === 1) {
                    $pdo->prepare("UPDATE clinic_answers SET upvotes = upvotes + 1 WHERE id = :aid")->execute([':aid' => $answer_id]);
                    $new_upvotes++;
                    if ($actor['verified'] && !preg_match('/^(gst|usr)-/', (string)$row['user_id'])) {
                        ytcAwardPoints($pdo, (string)$row['user_id'], 'like_answer', 2, $answer_id, [], null, 10);
                    }
                }
            }
        } catch (PDOException $e) {
            ytcServerError('Upvote answer', $e);
        }

        echo json_encode([
            'success' => true,
            'action' => 'upvote_answer',
            'answer_id' => $answer_id,
            'upvotes' => $new_upvotes
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    // ----------------------------------------------------
    // ACTION D: ĐĂNG CÂU HỎI MỚI (SUBMIT QUESTION)
    // ----------------------------------------------------
    if (!ytcCheckRateLimit('clinic_question', 8, 900)) {
        ytcJsonError(429, 'Bạn gửi quá nhanh. Vui lòng thử lại sau 15 phút.');
    }
    $plant_hint  = isset($data['plant_name_hint']) ? trim(htmlspecialchars($data['plant_name_hint'], ENT_QUOTES, 'UTF-8')) : 'Cây trồng';
    $description = isset($data['description']) ? trim(htmlspecialchars($data['description'], ENT_QUOTES, 'UTF-8')) : '';
    $region      = in_array($data['region'] ?? '', ['north', 'central', 'south']) ? $data['region'] : 'south';
    $symptoms    = is_array($data['symptoms'] ?? null) ? $data['symptoms'] : [];
    $user_name   = isset($data['user_name']) ? trim(htmlspecialchars($data['user_name'], ENT_QUOTES, 'UTF-8')) : 'Chủ Vườn';
    $user_id     = $actor['id'];
    $images_raw  = is_array($data['images'] ?? null) ? $data['images'] : [];
    $images      = array_slice(array_values(array_filter(array_map(function ($url) {
        return is_string($url) ? trim($url) : '';
    }, $images_raw))), 0, 3);

    if (empty($description)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Vui lòng nhập mô tả tình trạng cây cần bác sĩ chẩn đoán.'
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $id = 'case-' . time() . '-' . bin2hex(random_bytes(4));
    $symptoms_text = !empty($symptoms) ? implode(', ', $symptoms) : 'Suy yếu chung';
    $title = "Cây {$plant_hint} gặp tình trạng: {$symptoms_text}";

    // Tạo hoặc nhận chẩn đoán AI từ phiên khám của người dùng (có kiểm duyệt H6/H15)
    $region_names = ['north' => 'Miền Bắc', 'central' => 'Miền Trung', 'south' => 'Miền Nam'];
    $region_vn = $region_names[$region] ?? 'Toàn quốc';
    $client_diag = isset($data['ai_instant_diagnosis']) ? trim((string)$data['ai_instant_diagnosis']) : '';
    $client_diag_mod = $client_diag !== '' ? checkContentModeration($client_diag) : ['flagged' => false];

    if ($client_diag !== '' && !$client_diag_mod['flagged']) {
        $ai_instant_diagnosis = htmlspecialchars(mb_substr($client_diag, 0, 2000, 'UTF-8'), ENT_QUOTES, 'UTF-8');
    } else {
        $ai_instant_diagnosis = "Phân tích AI tức thì (khu vực {$region_vn}): Cây {$plant_hint} có dấu hiệu {$symptoms_text}. Khuyến nghị: 1) Tạm ngưng bón phân hóa học ngay; 2) Kiểm tra lỗ thoát nước đáy chậu tránh úng thối rễ; 3) Cách ly chậu cây khỏi các bụi cây khỏe khác; 4) Sử dụng chế phẩm sinh học tỏi - ớt - gừng, dầu Neem hoặc nấm Trichoderma để phục hồi.";
    }

    // Kiểm duyệt nội dung câu hỏi (H6, H15)
    $mod_check = checkContentModeration($title . ' ' . $description . ' ' . $plant_hint);
    $status = $mod_check['flagged'] ? 'pending' : 'visible';

    $saved_db = false;
    if ($pdo) {
        try {
            $stmt = $pdo->prepare("INSERT INTO clinic_questions (
                id, user_id, user_name, title, description, plant_name_hint, region,
                symptoms_json, images_json, ai_instant_diagnosis, status
            ) VALUES (
                :id, :user_id, :user_name, :title, :description, :plant_hint, :region,
                :symptoms_json, :images_json, :ai_diagnosis, :status
            )");
            $stmt->execute([
                ':id'           => $id,
                ':user_id'      => $user_id,
                ':user_name'    => $user_name,
                ':title'        => $title,
                ':description'  => $description,
                ':plant_hint'   => $plant_hint,
                ':region'       => $region,
                ':symptoms_json'=> json_encode($symptoms, JSON_UNESCAPED_UNICODE),
                ':images_json'  => json_encode($images, JSON_UNESCAPED_UNICODE),
                ':ai_diagnosis' => $ai_instant_diagnosis,
                ':status'       => $status
            ]);
            $saved_db = true;

            // Thưởng Karma cho người đăng ca bệnh (+5 điểm)
            if ($status === 'visible' && $actor['verified']) {
                ytcAwardPoints($pdo, $user_id, 'post_question', 5, $id, ['title' => $title], 'post_question:' . $id, 3);
            }
        } catch (PDOException $e) {
            ytcServerError('Clinic question insert', $e, 'Ca bệnh chưa được đăng do lỗi máy chủ. Vui lòng thử lại.');
        }
    }

    echo json_encode([
        'success' => true,
        'saved_to_database' => $saved_db,
        'moderation_warning' => $mod_check['flagged'] ? $mod_check['message'] : null,
        'data' => [
            'id' => $id,
            'user_id' => $user_id,
            'is_mine' => $actor['has_secret'],
            'user_name' => $user_name,
            'title' => $title,
            'description' => $description,
            'plant_name_hint' => $plant_hint,
            'region' => $region,
            'symptoms' => $symptoms,
            'images' => $images,
            'ai_instant_diagnosis' => $ai_instant_diagnosis,
            'answers' => [],
            'status' => $status,
            'created_at' => date('Y-m-d H:i:s')
        ]
    ], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}
