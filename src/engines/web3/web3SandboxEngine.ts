/**
 * Yêu Trồng Cây - Pure Web3 Studio & Botanical Passport Logic Engine
 * Không phụ thuộc React / DOM để chạy trực tiếp trong trình duyệt lẫn Node.js unit tests.
 */

export type Web3MissionId = 'quiz' | 'sha256' | 'faucet' | 'passport' | 'escrow' | 'defi';

export interface SecurityQuizQuestion {
  id: string;
  questionVi: string;
  questionEn: string;
  optionsVi: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationVi: string;
  explanationEn: string;
}

export interface GlossaryTerm {
  id: string;
  termVi: string;
  termEn: string;
  category: 'wallet' | 'crypto' | 'nft' | 'defi';
  definitionVi: string;
  definitionEn: string;
  botanicalAnalogyVi: string;
  botanicalAnalogyEn: string;
}

export interface Web3MissionItem {
  id: Web3MissionId;
  order: number;
  titleVi: string;
  titleEn: string;
  descVi: string;
  descEn: string;
  targetTab: 'learn' | 'faucet' | 'mint' | 'verify' | 'escrow' | 'defi';
  rewardHearts: number;
}

export interface TestnetFaucetLink {
  name: string;
  amount: string;
  url: string;
  noteVi: string;
  noteEn: string;
  requiresLogin: boolean;
}

export interface TestnetCatalogItem {
  id: string;
  name: string;
  shortName: string;
  chainIdHex: string;
  chainIdDecimal: number;
  currencySymbol: string;
  typeVi: string;
  typeEn: string;
  avgTxCostEth: number;
  explorerUrl: string;
  gasTipVi: string;
  gasTipEn: string;
  faucets: TestnetFaucetLink[];
}

export interface GasReadinessResult {
  status: 'empty' | 'low' | 'ready' | 'abundant';
  balanceNum: number;
  estimatedTxCount: number;
  labelVi: string;
  labelEn: string;
}

export type EscrowStageStatus =
  | 'IDLE'
  | 'DEPOSIT_LOCKED'
  | 'DISPATCHED_QUARANTINE'
  | 'INSPECTION_PASSED'
  | 'DISPUTE_OPENED'
  | 'DISPUTE_RESOLVED';

export interface EscrowChecklistItem {
  id: string;
  labelVi: string;
  labelEn: string;
  checked: boolean;
}

export interface EscrowEventLogEntry {
  id: string;
  eventName: string;
  timestamp: string;
  summaryVi: string;
  summaryEn: string;
  payload: Record<string, string | number | boolean>;
}

export interface EscrowScenarioConfig {
  id: string;
  titleVi: string;
  titleEn: string;
  plantDescVi: string;
  plantDescEn: string;
  defaultDepositTokens: number;
  defaultQuarantineDays: number;
  checklist: Array<{ id: string; labelVi: string; labelEn: string }>;
}

export interface EscrowSimulationState {
  scenarioId: string;
  status: EscrowStageStatus;
  depositTokens: number;
  quarantineDays: number;
  checklist: EscrowChecklistItem[];
  disputeReason: string | null;
  disputeEvidenceSha256: string | null;
  resolutionOutcome: 'refund_buyer' | 'split_50_50' | null;
  buyerRefundedTokens: number;
  sellerReleasedTokens: number;
  events: EscrowEventLogEntry[];
}

export interface StakingMonthPoint {
  month: number;
  simpleSeeds: number;
  compoundSeeds: number;
  bioFertilizerBags: number;
}

export interface StakingProjectionResult {
  principalSeeds: number;
  apyPercent: number;
  months: number;
  points: StakingMonthPoint[];
  simpleTotalSeeds: number;
  compoundTotalSeeds: number;
  totalFertilizerBags: number;
}

export interface ForestReFiLot {
  id: string;
  nameVi: string;
  nameEn: string;
  regionVi: string;
  regionEn: string;
  co2TonsPerHaYear: number;
  highlightVi: string;
  highlightEn: string;
}

export interface DaoProposalItem {
  id: number;
  isOnChainDefault: boolean;
  categoryVi: string;
  categoryEn: string;
  titleVi: string;
  titleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  budgetTokens: number;
  quorumVotes: number;
  initialYesVotes: number;
  initialNoVotes: number;
  daysRemaining: number;
}

export interface PassportLikeRecord {
  id?: string;
  token_id: string;
  plant_name: string;
  scientific_name: string;
  plant_key?: string;
  image_sha256: string;
  owner_address: string;
  creator_wallet?: string;
  creator_username?: string;
  current_owner_username?: string;
  network: string;
  evolution_stage: number;
  transaction_hash: string;
  contract_address?: string;
  is_onchain?: boolean;
  status: string;
  nft_class?: string;
  lot_number?: number;
}

export interface RegistryStatsSummary {
  total: number;
  activeCount: number;
  burnedCount: number;
  onChainCount: number;
  forestLotsCount: number;
  protectedForestHa: number;
  classBreakdown: Record<string, number>;
}

/**
 * Chuẩn hóa chuỗi tiếng Việt (bỏ dấu + đổi đ/Đ -> d) phục vụ tìm kiếm không dấu.
 */
export function normalizeSearchText(input: string): string {
  return (input || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export const WEB3_SECURITY_QUIZ: SecurityQuizQuestion[] = [
  {
    id: 'seed-phrase',
    questionVi: 'Một trang web "tặng NFT cây hiếm" yêu cầu bạn nhập 12 từ khóa khôi phục (Seed Phrase) để xác minh ví. Bạn nên làm gì?',
    questionEn: 'A site offering a "free rare plant NFT" asks you to enter your 12-word Seed Phrase to verify your wallet. What should you do?',
    optionsVi: [
      'Nhập 12 từ nếu trang có biểu tượng ổ khóa HTTPS',
      'Đóng trang ngay lập tức — không bao giờ chia sẻ Seed Phrase cho bất kỳ ai hoặc trang web nào',
      'Chỉ nhập 6 từ đầu tiên để thử'
    ],
    optionsEn: [
      'Enter the 12 words if the website uses HTTPS',
      'Close the page immediately — never share your Seed Phrase with anyone or any website',
      'Only enter the first 6 words to test'
    ],
    correctIndex: 1,
    explanationVi: '12 từ khóa khôi phục là quyền kiểm soát toàn bộ ví. Các ứng dụng Web3 hợp pháp chỉ yêu cầu kết nối địa chỉ công khai (0x...) hoặc ký thông điệp/giao dịch qua cửa sổ ví.',
    explanationEn: 'Your 12-word Seed Phrase grants full control of your wallet. Legitimate Web3 apps only ask for your public address (0x...) or a wallet popup signature/transaction.'
  },
  {
    id: 'mainnet-guard',
    questionVi: 'Khi mở Yêu Trồng Cây Web3 Sandbox, ví của bạn đang chọn mạng Ethereum Mainnet (0x1). Thao tác nào an toàn nhất?',
    questionEn: 'When opening the Yeu Trong Cay Web3 Sandbox, your wallet is connected to Ethereum Mainnet (0x1). What is the safest action?',
    optionsVi: [
      'Tiếp tục bấm Đúc NFT vì trang web ghi miễn phí',
      'Chuyển ví sang mạng Testnet (Sepolia, Base Sepolia...) trước khi ký giao dịch',
      'Tăng phí gas lên mức cao nhất'
    ],
    optionsEn: [
      'Continue minting because the website says free',
      'Switch your wallet to a Testnet (Sepolia, Base Sepolia...) before signing any transaction',
      'Raise the gas limit to maximum'
    ],
    correctIndex: 1,
    explanationVi: 'Mainnet tiêu tốn ETH tiền thật. Sandbox luôn chặn giao dịch trên Mainnet và chỉ dùng Testnet (Sepolia, Base Sepolia, BNB Testnet, Polygon Amoy, Arbitrum Sepolia) với chi phí 0đ.',
    explanationEn: 'Mainnet uses real money ETH. The sandbox blocks Mainnet transactions and operates exclusively on Testnets at 0 real cost.'
  },
  {
    id: 'approval-scam',
    questionVi: 'Popup ví hiện thông báo `setApprovalForAll` hoặc `Approve Unlimited` khi bạn chỉ muốn ký nhận hộ chiếu miễn phí. Điều này có nghĩa là gì?',
    questionEn: 'Your wallet popup shows `setApprovalForAll` or `Approve Unlimited` when you only wanted to sign a free plant passport. What does it mean?',
    optionsVi: [
      'Đây là lời mời cấp toàn quyền rút token/NFT trong ví cho địa chỉ lạ — cần bấm Từ chối (Reject)',
      'Đây là bước bắt buộc để tạo mã SHA-256',
      'Ví đang tự động sao lưu ảnh cây'
    ],
    optionsEn: [
      'It grants a third party permission to move all your tokens/NFTs — click Reject immediately',
      'It is required to compute a SHA-256 hash',
      'The wallet is backing up your plant photo'
    ],
    correctIndex: 0,
    explanationVi: 'Ký chữ ký EIP-191 để chứng thực dữ liệu hoặc gọi `mintPassport` không bao giờ yêu cầu quyền `setApprovalForAll` chi tiêu tài sản khác trong ví.',
    explanationEn: 'Signing an EIP-191 proof or calling `mintPassport` never requires granting `setApprovalForAll` permission over other assets in your wallet.'
  },
  {
    id: 'sha256-tamper',
    questionVi: 'Nếu bạn đổi dù chỉ 1 pixel hoặc 1 ký tự trong tên ảnh cây trước khi tạo mã SHA-256, kết quả mã băm sẽ thay đổi như thế nào?',
    questionEn: 'If you change even 1 pixel or 1 character in the plant record before hashing with SHA-256, what happens to the digest?',
    optionsVi: [
      'Chỉ đổi 1 ký tự cuối của mã SHA-256',
      'Giữ nguyên không đổi để tiết kiệm dung lượng',
      'Thay đổi hoàn toàn ~50% số bit đầu ra (hiệu ứng tuyết lở - Avalanche Effect)'
    ],
    optionsEn: [
      'Only the last character of the SHA-256 hash changes',
      'It stays identical to save storage',
      'Roughly 50% of output bits flip completely (Avalanche Effect)'
    ],
    correctIndex: 2,
    explanationVi: 'Nhờ hiệu ứng tuyết lở (Avalanche Effect), bất kỳ chỉnh sửa nhỏ nào vào ảnh gốc đều tạo ra dấu vân tay SHA-256 hoàn toàn khác, giúp phát hiện sửa ảnh giả mạo ngay lập tức.',
    explanationEn: 'Because of the cryptographic Avalanche Effect, any tiny modification flips ~50% of output bits, making image tampering immediately detectable.'
  },
  {
    id: 'faucet-hygiene',
    questionVi: 'Để nhận ETH Testnet từ Faucet (vòi cấp coin thử nghiệm), bạn cần cung cấp thông tin gì?',
    questionEn: 'To claim free Testnet ETH from a public Faucet, what information should you paste?',
    optionsVi: [
      'Chỉ dán địa chỉ ví công khai bắt đầu bằng 0x...',
      'Dán Private Key (khóa bí mật) để Faucet gửi nhanh hơn',
      'Chuyển trước 0.01 ETH thật để kích hoạt'
    ],
    optionsEn: [
      'Only your public wallet address starting with 0x...',
      'Your Private Key so the faucet can deposit faster',
      'Send 0.01 real ETH first to activate'
    ],
    correctIndex: 0,
    explanationVi: 'Faucet hợp pháp chỉ cần địa chỉ công khai `0x...` và hoàn toàn miễn phí. Tuyệt đối không bao giờ trả tiền thật hoặc nhập Private Key cho bất kỳ Faucet nào.',
    explanationEn: 'Legitimate faucets only ever need your public `0x...` address and are 100% free. Never pay real money or share a Private Key.'
  }
];

export function evaluateSecurityQuiz(answers: Record<string, number>): {
  total: number;
  answered: number;
  correctCount: number;
  scorePct: number;
  passed: boolean;
} {
  const total = WEB3_SECURITY_QUIZ.length;
  let answered = 0;
  let correctCount = 0;

  for (const q of WEB3_SECURITY_QUIZ) {
    const selected = answers[q.id];
    if (typeof selected === 'number') {
      answered += 1;
      if (selected === q.correctIndex) {
        correctCount += 1;
      }
    }
  }

  const scorePct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  return {
    total,
    answered,
    correctCount,
    scorePct,
    passed: correctCount >= 4
  };
}

export const WEB3_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'wallet',
    termVi: 'Ví Web3 (Non-custodial Wallet)',
    termEn: 'Non-Custodial Web3 Wallet',
    category: 'wallet',
    definitionVi: 'Phần mềm giữ cặp khóa mật mã giúp bạn ký duyệt giao dịch trực tiếp mà không phụ thuộc ngân hàng trung gian.',
    definitionEn: 'Software managing your cryptographic keys so you can sign transactions directly without a central custodian.',
    botanicalAnalogyVi: 'Giống như chìa khóa riêng của nhà kính sinh thái: chỉ bạn mới mở được cửa vườn số của mình.',
    botanicalAnalogyEn: 'Like the private key to your own greenhouse: only you hold the key to open and manage it.'
  },
  {
    id: 'seed-phrase',
    termVi: 'Cụm 12 Từ Khôi Phục (Seed Phrase)',
    termEn: '12-Word Seed Phrase',
    category: 'wallet',
    definitionVi: 'Dãy 12 hoặc 24 từ tiếng Anh dùng để khôi phục toàn bộ ví trên thiết bị mới. Phải ghi ra giấy và giữ tuyệt mật.',
    definitionEn: 'A 12 or 24 word backup phrase that restores your entire wallet. Keep offline and strictly confidential.',
    botanicalAnalogyVi: 'Như bộ gen gốc của giống cây quý: ai giữ được bộ gen gốc sẽ toàn quyền nhân bản và định đoạt.',
    botanicalAnalogyEn: 'Like the master genetic blueprint of a rare cultivar: whoever holds it controls the entire lineage.'
  },
  {
    id: 'testnet',
    termVi: 'Mạng Thử Nghiệm (Testnet)',
    termEn: 'Testnet Network',
    category: 'wallet',
    definitionVi: 'Blockchain chạy song song với mạng chính (Mainnet) cho phép kiểm thử hợp đồng thông minh bằng token 0đ.',
    definitionEn: 'A parallel blockchain where developers and learners test smart contracts using zero-value tokens.',
    botanicalAnalogyVi: 'Như luống ươm thử nghiệm trước khi đưa cây ra trồng đại trà ngoài đồng ruộng.',
    botanicalAnalogyEn: 'Like a nursery trial bed where you practice grafting before planting out in the main orchard.'
  },
  {
    id: 'faucet',
    termVi: 'Vòi Cấp Coin Thử Nghiệm (Faucet)',
    termEn: 'Testnet Faucet',
    category: 'wallet',
    definitionVi: 'Dịch vụ miễn phí phát một lượng nhỏ token Testnet (SepoliaETH, BaseETH, tBNB...) để trả phí gas thực hành.',
    definitionEn: 'A free service dispensing small amounts of Testnet coins so anyone can pay testnet gas for learning.',
    botanicalAnalogyVi: 'Như vòi nước tưới miễn phí tại trạm vườn cộng đồng giúp người mới tập chăm cây.',
    botanicalAnalogyEn: 'Like a shared community garden water tap providing free water for learners.'
  },
  {
    id: 'gas-fee',
    termVi: 'Phí Gas (Gas Fee)',
    termEn: 'Gas Fee',
    category: 'crypto',
    definitionVi: 'Khoản phí tính toán trả cho mạng blockchain khi ghi dữ liệu hoặc chạy hàm Smart Contract. Trên Testnet chi phí là 0đ tiền thật.',
    definitionEn: 'The computation fee paid to validators to record transactions. On Testnets, it uses free valueless test tokens.',
    botanicalAnalogyVi: 'Như công chăm sóc cần thiết để đóng dấu chứng thực vào sổ cái vườn chung.',
    botanicalAnalogyEn: 'Like the stamp duty required to permanently record an entry in the public botanical ledger.'
  },
  {
    id: 'sha256',
    termVi: 'Hàm Băm Mật Mã SHA-256',
    termEn: 'SHA-256 Cryptographic Hash',
    category: 'crypto',
    definitionVi: 'Thuật toán biến dữ liệu (ảnh cây, thông tin giống) thành chuỗi 64 ký tự hex cố định. Không thể dịch ngược và đổi 1 bit là ra chuỗi mới.',
    definitionEn: 'A one-way algorithm converting an image or record into a unique 64-char hex fingerprint.',
    botanicalAnalogyVi: 'Như dấu vân tay DNA độc nhất của từng bức ảnh cây và nhật ký chăm sóc tại thời điểm chụp.',
    botanicalAnalogyEn: 'Like a unique DNA fingerprint for each plant photograph taken at a specific milestone.'
  },
  {
    id: 'eip191',
    termVi: 'Chữ Ký Số EIP-191 (0đ Gas)',
    termEn: 'EIP-191 Off-chain Signature',
    category: 'crypto',
    definitionVi: 'Chuẩn ký thông điệp xác nhận danh tính chủ ví mà không cần gửi giao dịch lên mạng nên không tốn phí gas.',
    definitionEn: 'A standard for signing a readable message with your private key to prove authorship with zero gas.',
    botanicalAnalogyVi: 'Như việc ký tên đóng dấu tay lên tem nhãn chậu cây trước khi gửi đi triển lãm.',
    botanicalAnalogyEn: 'Like signing a physical nursery tag in ink to verify you cultivated the plant.'
  },
  {
    id: 'erc721',
    termVi: 'Chuẩn Độc Bản ERC-721 (NFT)',
    termEn: 'ERC-721 Non-Fungible Token',
    category: 'nft',
    definitionVi: 'Chuẩn hợp đồng thông minh đại diện cho tài sản số độc nhất có `tokenId` riêng biệt và lịch sử chuyển nhượng minh bạch.',
    definitionEn: 'Smart contract standard for unique tokens, each with its own `tokenId` and verifiable transfer history.',
    botanicalAnalogyVi: 'Như số khung định danh cho một cây cổ thụ hoặc lô rừng 10.000 m² không thể đánh tráo.',
    botanicalAnalogyEn: 'Like a tamper-proof serial tag for a heritage specimen or a 10,000 m² forest conservation lot.'
  },
  {
    id: 'dynamic-nft',
    termVi: 'Hộ Chiếu Tiến Hóa (Dynamic NFT)',
    termEn: 'Dynamic / Evolving NFT',
    category: 'nft',
    definitionVi: 'NFT có siêu dữ liệu (metadata) cập nhật theo thời gian thực khi chủ sở hữu ghi nhận cột mốc mới (`recordGrowthMilestone`).',
    definitionEn: 'An NFT whose metadata evolves over time as the owner records real growth milestones on-chain.',
    botanicalAnalogyVi: 'Hộ chiếu cây cập nhật từ Giai đoạn 1 (Mầm non) -> Giai đoạn 2 (Sinh trưởng) -> Giai đoạn 3 (Ra hoa kết trái).',
    botanicalAnalogyEn: 'A passport updating from Stage 1 (Seedling) -> Stage 2 (Vegetative) -> Stage 3 (Flowering & Fruiting).'
  },
  {
    id: 'escrow',
    termVi: 'Hợp Đồng Ký Quỹ (Escrow Smart Contract)',
    termEn: 'Escrow Smart Contract',
    category: 'defi',
    definitionVi: 'Hợp đồng tự động giữ tài sản đặt cọc của hai bên và chỉ giải ngân khi điều kiện nghiệm thu được xác nhận.',
    definitionEn: 'An automated contract holding deposits in neutral custody until delivery conditions are met.',
    botanicalAnalogyVi: 'Người trọng tài công tâm giữ cọc hạt giống trong 7 ngày cách ly trừ sâu bệnh khi hai nhà vườn đổi cây.',
    botanicalAnalogyEn: 'An impartial digital referee holding deposits during the 7-day plant quarantine period.'
  },
  {
    id: 'staking-apy',
    termVi: 'Staking Hạt Giống & APY',
    termEn: 'Seed Staking & APY',
    category: 'defi',
    definitionVi: 'Khóa tạm thời token/hạt giống vào kho giao thức để nhận lợi suất theo năm (APY) và có thể rút gốc bất cứ lúc nào.',
    definitionEn: 'Depositing seeds into a vault smart contract to earn simulated annual yield while retaining withdrawal rights.',
    botanicalAnalogyVi: 'Gửi hạt giống bản địa vào ngân hàng hạt giống cộng đồng để nhận thêm phân bón vi sinh chăm vườn.',
    botanicalAnalogyEn: 'Lending heirloom seeds to a community seed bank and receiving organic bio-fertilizer rewards.'
  },
  {
    id: 'refi-dao',
    termVi: 'ReFi (Tài Chính Tái Tạo) & DAO',
    termEn: 'Regenerative Finance (ReFi) & DAO',
    category: 'defi',
    definitionVi: 'ReFi gắn giá trị on-chain với bảo tồn hệ sinh thái/carbon rừng; DAO cho phép mỗi ví biểu quyết minh bạch ngân sách chung.',
    definitionEn: 'ReFi links on-chain records to ecological conservation; a DAO enables transparent community voting.',
    botanicalAnalogyVi: 'Cư dân cùng bỏ phiếu chọn loài dược liệu bản địa được cấp quỹ nhân giống và ghi nhận bảo vệ rừng.',
    botanicalAnalogyEn: 'Gardeners voting transparently to fund native medicinal plant propagation and forest protection.'
  }
];

export function filterGlossaryTerms(query: string, category: string = 'all'): GlossaryTerm[] {
  const normQuery = normalizeSearchText(query);
  return WEB3_GLOSSARY.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (!normQuery) return true;
    const haystack = normalizeSearchText(
      `${item.termVi} ${item.termEn} ${item.definitionVi} ${item.definitionEn} ${item.botanicalAnalogyVi} ${item.botanicalAnalogyEn}`
    );
    return haystack.includes(normQuery);
  });
}

export const WEB3_MISSIONS: Web3MissionItem[] = [
  {
    id: 'quiz',
    order: 1,
    titleVi: 'Vượt Bài Kiểm Tra Bảo Mật Web3',
    titleEn: 'Pass Web3 Security Quiz',
    descVi: 'Đạt tối thiểu 4/5 câu chống lừa đảo Seed Phrase & Mainnet',
    descEn: 'Score at least 4/5 on anti-scam & safety questions',
    targetTab: 'learn',
    rewardHearts: 15
  },
  {
    id: 'sha256',
    order: 2,
    titleVi: 'Kiểm Chứng Vân Tay SHA-256',
    titleEn: 'Verify SHA-256 Fingerprint',
    descVi: 'Băm thử ảnh/hồ sơ cây và kiểm tra tính độc bản trong Phòng Tra Cứu',
    descEn: 'Hash a plant photo or note and verify uniqueness in Explorer',
    targetTab: 'verify',
    rewardHearts: 10
  },
  {
    id: 'faucet',
    order: 3,
    titleVi: 'Chuẩn Bị Gas Testnet 0đ',
    titleEn: 'Prepare Free Testnet Gas',
    descVi: 'Sao chép địa chỉ ví & kiểm tra trạm Faucet 5 mạng Testnet',
    descEn: 'Copy wallet address & inspect 5-chain Testnet Faucets',
    targetTab: 'faucet',
    rewardHearts: 10
  },
  {
    id: 'passport',
    order: 4,
    titleVi: 'Đúc Hoặc Ký Số Hộ Chiếu Cây',
    titleEn: 'Mint or Sign Plant Passport',
    descVi: 'Tạo Hộ Chiếu Thực Vật Số chuẩn ERC-721 hoặc EIP-191',
    descEn: 'Issue an ERC-721 on-chain or EIP-191 gasless Plant Passport',
    targetTab: 'mint',
    rewardHearts: 25
  },
  {
    id: 'escrow',
    order: 5,
    titleVi: 'Thực Hành Hợp Đồng Escrow 7 Ngày',
    titleEn: 'Complete 7-Day Escrow Flow',
    descVi: 'Hoàn tất chu trình khóa cọc, cách ly 7 ngày & nghiệm thu hoặc xử lý tranh chấp',
    descEn: 'Run deposit lock, 7-day quarantine & inspection or dispute resolution',
    targetTab: 'escrow',
    rewardHearts: 15
  },
  {
    id: 'defi',
    order: 6,
    titleVi: 'Trải Nghiệm Agri-DeFi & ReFi DAO',
    titleEn: 'Experience Agri-DeFi & ReFi DAO',
    descVi: 'Thử nghiệm Staking hạt giống, bù trừ Carbon hoặc bỏ phiếu DAO',
    descEn: 'Try Seed Staking, Forest Carbon ReFi, or DAO voting',
    targetTab: 'defi',
    rewardHearts: 20
  }
];

export function computeMissionProgress(completedIds: Web3MissionId[]): {
  completedCount: number;
  totalCount: number;
  percent: number;
  rankVi: string;
  rankEn: string;
  nextMissionId: Web3MissionId | null;
} {
  const uniqueSet = new Set(completedIds);
  const totalCount = WEB3_MISSIONS.length;
  const completedCount = WEB3_MISSIONS.filter((m) => uniqueSet.has(m.id)).length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  let rankVi = 'Mầm Non Khám Phá';
  let rankEn = 'Web3 Seedling';
  if (completedCount >= 6) {
    rankVi = 'Kỹ Sư Thực Vật Số Bậc Thầy';
    rankEn = 'Master Botanical Web3 Architect';
  } else if (completedCount >= 4) {
    rankVi = 'Người Giám Hộ Chuỗi Khối Xanh';
    rankEn = 'Green Chain Guardian';
  } else if (completedCount >= 2) {
    rankVi = 'Nhà Vườn Tập Sự Web3';
    rankEn = 'Web3 Apprentice Gardener';
  }

  const nextMission = WEB3_MISSIONS.find((m) => !uniqueSet.has(m.id));
  return {
    completedCount,
    totalCount,
    percent,
    rankVi,
    rankEn,
    nextMissionId: nextMission ? nextMission.id : null
  };
}

export const TESTNET_NETWORK_CATALOG: TestnetCatalogItem[] = [
  {
    id: 'sepolia',
    name: 'Ethereum Sepolia Testnet',
    shortName: 'Sepolia',
    chainIdHex: '0xaa36a7',
    chainIdDecimal: 11155111,
    currencySymbol: 'SepoliaETH',
    typeVi: 'EVM Layer 1 (Chuẩn gốc)',
    typeEn: 'EVM Layer 1 (Canonical)',
    avgTxCostEth: 0.0025,
    explorerUrl: 'https://sepolia.etherscan.io',
    gasTipVi: 'Hợp đồng PlantPassportNFT & AgriDeFiVault mặc định hoạt động ổn định nhất trên Sepolia.',
    gasTipEn: 'Default PlantPassportNFT & AgriDeFiVault deployments run smoothly on Ethereum Sepolia.',
    faucets: [
      {
        name: 'Google Cloud Web3 Faucet',
        amount: '0.05 SepoliaETH / 24h',
        url: 'https://cloud.google.com/application/web3/faucet/ethereum/sepolia',
        noteVi: 'Đăng nhập Google để nhận thẳng 0.05 SepoliaETH, không cần số dư Mainnet.',
        noteEn: 'Sign in with Google to receive 0.05 SepoliaETH with zero mainnet balance required.',
        requiresLogin: true
      },
      {
        name: 'Sepolia PoW Faucet (pk910)',
        amount: 'Đào CPU linh hoạt',
        url: 'https://sepolia-faucet.pk910.de',
        noteVi: 'Dùng CPU trình duyệt nhận ETH thử nghiệm không cần đăng nhập tài khoản.',
        noteEn: 'Browser CPU mining faucet with no account sign-in required.',
        requiresLogin: false
      },
      {
        name: 'Alchemy Sepolia Faucet',
        amount: '0.1 SepoliaETH / 24h',
        url: 'https://www.alchemy.com/faucets/ethereum-sepolia',
        noteVi: 'Vòi phổ biến từ Alchemy, hỗ trợ tài khoản developer miễn phí.',
        noteEn: 'Popular developer faucet from Alchemy with free account sign-in.',
        requiresLogin: true
      }
    ]
  },
  {
    id: 'base-sepolia',
    name: 'Base Sepolia Testnet',
    shortName: 'Base Sepolia',
    chainIdHex: '0x14a34',
    chainIdDecimal: 84532,
    currencySymbol: 'BaseETH',
    typeVi: 'Layer 2 Rollup (Phí cực thấp)',
    typeEn: 'Layer 2 Rollup (Ultra-low Gas)',
    avgTxCostEth: 0.0002,
    explorerUrl: 'https://sepolia.basescan.org',
    gasTipVi: 'Tốc độ xác nhận ~2 giây, mỗi giao dịch tốn khoảng 0.0002 BaseETH.',
    gasTipEn: '~2s block time and ultra-low ~0.0002 BaseETH per transaction.',
    faucets: [
      {
        name: 'Coinbase Developer Faucet',
        amount: '0.05 BaseETH / 24h',
        url: 'https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet',
        noteVi: 'Vòi chính thức từ Coinbase cho mạng Layer 2 Base Sepolia.',
        noteEn: 'Official Coinbase Developer faucet for Base Sepolia Layer 2.',
        requiresLogin: true
      },
      {
        name: 'Superchain Faucet (Optimism)',
        amount: '0.05 BaseETH / 24h',
        url: 'https://console.optimism.io/faucet',
        noteVi: 'Hỗ trợ cấp ETH thử nghiệm cho hệ sinh thái Superchain gồm Base Sepolia.',
        noteEn: 'Dispenses test ETH across Superchain networks including Base Sepolia.',
        requiresLogin: true
      },
      {
        name: 'QuickNode Base Sepolia Faucet',
        amount: '0.05 BaseETH',
        url: 'https://faucet.quicknode.com/base/sepolia',
        noteVi: 'Tốc độ truyền tức thì, hỗ trợ ví kết nối trực tiếp.',
        noteEn: 'Instant delivery for connected wallets.',
        requiresLogin: true
      }
    ]
  },
  {
    id: 'bsc-testnet',
    name: 'BNB Smart Chain Testnet',
    shortName: 'BNB Testnet',
    chainIdHex: '0x61',
    chainIdDecimal: 97,
    currencySymbol: 'tBNB',
    typeVi: 'BNB Chain Testnet',
    typeEn: 'BNB Chain Ecosystem',
    avgTxCostEth: 0.0008,
    explorerUrl: 'https://testnet.bscscan.com',
    gasTipVi: 'Dùng đồng tBNB làm gas thử nghiệm, tốc độ tạo khối nhanh (~3 giây).',
    gasTipEn: 'Uses valueless tBNB for gas with fast ~3s block confirmations.',
    faucets: [
      {
        name: 'BNB Chain Official Faucet',
        amount: '0.3 tBNB / 24h',
        url: 'https://www.bnbchain.org/en/testnet-faucet',
        noteVi: 'Vòi chính thức từ BNB Chain cho phép nhận 0.3 tBNB mỗi ngày.',
        noteEn: 'Official BNB Chain faucet granting 0.3 tBNB daily.',
        requiresLogin: false
      }
    ]
  },
  {
    id: 'polygon-amoy',
    name: 'Polygon Amoy Testnet',
    shortName: 'Polygon Amoy',
    chainIdHex: '0x13882',
    chainIdDecimal: 80002,
    currencySymbol: 'MATIC (Testnet)',
    typeVi: 'Polygon PoS Testnet',
    typeEn: 'Polygon PoS Testnet',
    avgTxCostEth: 0.001,
    explorerUrl: 'https://amoy.polygonscan.com',
    gasTipVi: 'Thay thế mạng Mumbai cũ; kiểm tra biến thể gas POL/MATIC Testnet.',
    gasTipEn: 'Modern Polygon PoS testnet using test POL/MATIC tokens.',
    faucets: [
      {
        name: 'Polygon Official Faucet',
        amount: '0.2 POL / 24h',
        url: 'https://faucet.polygon.technology/',
        noteVi: 'Cổng chính thức của Polygon Technology hỗ trợ mạng Amoy.',
        noteEn: 'Official Polygon Technology faucet for Amoy Testnet.',
        requiresLogin: true
      }
    ]
  },
  {
    id: 'arbitrum-sepolia',
    name: 'Arbitrum Sepolia Testnet',
    shortName: 'Arbitrum Sepolia',
    chainIdHex: '0x66eee',
    chainIdDecimal: 421614,
    currencySymbol: 'ArbETH',
    typeVi: 'Arbitrum Nitro L2',
    typeEn: 'Arbitrum Nitro Layer 2',
    avgTxCostEth: 0.0002,
    explorerUrl: 'https://sepolia.arbiscan.io',
    gasTipVi: 'Môi trường Nitro Layer 2 phí gas cực thấp (~0.0002 ArbETH/lệnh).',
    gasTipEn: 'Arbitrum Nitro Layer 2 with ultra-low ~0.0002 ArbETH tx cost.',
    faucets: [
      {
        name: 'Chainlink Multi-Faucet',
        amount: 'ArbETH / LINK Testnet',
        url: 'https://faucets.chain.link/',
        noteVi: 'Vòi đa chuỗi uy tín của Chainlink hỗ trợ Arbitrum Sepolia.',
        noteEn: 'Trusted Chainlink multi-chain faucet supporting Arbitrum Sepolia.',
        requiresLogin: true
      },
      {
        name: 'QuickNode Arbitrum Sepolia Faucet',
        amount: '0.05 ArbETH',
        url: 'https://faucet.quicknode.com/arbitrum/sepolia',
        noteVi: 'Cấp ArbETH thử nghiệm nhanh chóng cho giao dịch L2.',
        noteEn: 'Quickly dispenses test ArbETH for Layer 2 practice.',
        requiresLogin: true
      }
    ]
  }
];

export function evaluateGasReadiness(balanceEthStr: string, chainId: string | null): GasReadinessResult {
  const parsed = Number.parseFloat((balanceEthStr || '0').replace(/[^0-9.]/g, ''));
  const balanceNum = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  const lower = (chainId || '').toLowerCase();
  const net = TESTNET_NETWORK_CATALOG.find(
    (item) => item.chainIdHex.toLowerCase() === lower || String(item.chainIdDecimal) === lower
  );
  const avgCost = net?.avgTxCostEth ?? 0.002;
  const estimatedTxCount = Math.floor(balanceNum / avgCost);

  if (balanceNum <= 0) {
    return {
      status: 'empty',
      balanceNum: 0,
      estimatedTxCount: 0,
      labelVi: 'Chưa có gas Testnet — Hãy dùng Faucet 0đ hoặc dùng Chế độ Ký số EIP-191',
      labelEn: 'No Testnet gas yet — Claim from a free Faucet or use gasless EIP-191 signing'
    };
  }
  if (estimatedTxCount < 3) {
    return {
      status: 'low',
      balanceNum,
      estimatedTxCount,
      labelVi: `Gas thấp (~${estimatedTxCount} giao dịch còn lại) — Nên lấy thêm từ Faucet`,
      labelEn: `Low gas (~${estimatedTxCount} txs left) — Top up from a Faucet soon`
    };
  }
  if (estimatedTxCount < 25) {
    return {
      status: 'ready',
      balanceNum,
      estimatedTxCount,
      labelVi: `Sẵn sàng thực hành (~${estimatedTxCount} giao dịch On-chain Testnet)`,
      labelEn: `Ready to practice (~${estimatedTxCount} on-chain testnet txs)`
    };
  }
  return {
    status: 'abundant',
    balanceNum,
    estimatedTxCount,
    labelVi: `Dồi dào gas Testnet (~${estimatedTxCount}+ giao dịch)`,
    labelEn: `Abundant Testnet gas (~${estimatedTxCount}+ txs)`
  };
}

export const ESCROW_SCENARIOS: EscrowScenarioConfig[] = [
  {
    id: 'monstera-node',
    titleVi: 'Đổi Mắt Ngủ Monstera Albo Variegata',
    titleEn: 'Variegated Monstera Albo Node Swap',
    plantDescVi: 'Trao đổi 1 mắt ngủ Monstera Albo đã ra rễ phụ lấy 2 chậu Sen Đá Đột Biến.',
    plantDescEn: 'Swapping 1 rooted Monstera Albo node for 2 rare variegated succulents.',
    defaultDepositTokens: 50,
    defaultQuarantineDays: 7,
    checklist: [
      { id: 'mealybug', labelVi: 'Kiểm tra nách lá & cổ rễ không có rệp sáp trắng', labelEn: 'Inspect leaf axils & crown for mealybugs' },
      { id: 'root-rot', labelVi: 'Rễ trắng/kem cứng cáp, không thối nhũn mùi chua', labelEn: 'Confirm firm white/cream roots without soft rot' },
      { id: 'isolation', labelVi: 'Đặt cách ly riêng biệt 7 ngày xa vườn chính', labelEn: 'Isolate separately for 7 days away from main collection' }
    ]
  },
  {
    id: 'sam-dai-hanh',
    titleVi: 'Trao Đổi Bụi Sâm Đại Hành Bản Địa Sạch Bệnh',
    titleEn: 'Heirloom Eleutherine Bulb Clump Swap',
    plantDescVi: 'Giao lưu 5 củ Sâm Đại Hành giống chuẩn vùng Tây Nguyên, đóng gói rêu giữ ẩm.',
    plantDescEn: 'Swapping 5 heirloom Eleutherine bulbs packed in damp sphagnum moss.',
    defaultDepositTokens: 20,
    defaultQuarantineDays: 7,
    checklist: [
      { id: 'firm-bulb', labelVi: 'Củ chắc, vỏ đỏ tím tự nhiên, không mốc xanh/đen', labelEn: 'Check bulbs are firm with natural red skin and no mold' },
      { id: 'nematode', labelVi: 'Rễ không sưng u bướu tuyến trùng', labelEn: 'Verify roots have no nematode galls or knots' },
      { id: 'fungal-soak', labelVi: 'Ngâm phòng nấm sinh học Trichoderma trước khi xuống bầu', labelEn: 'Drench with biological Trichoderma before potting' }
    ]
  },
  {
    id: 'guava-airlayer',
    titleVi: 'Đổi Nhánh Chiết Ổi Lê Ruột Đỏ Ban Công',
    titleEn: 'Dwarf Red-Fleshed Guava Air-Layer Swap',
    plantDescVi: 'Nhánh chiết bầu xơ dừa đã kín rễ tơ, chiều cao ~45 cm.',
    plantDescEn: 'Coir-balled air-layered branch with full feeder roots (~45 cm tall).',
    defaultDepositTokens: 30,
    defaultQuarantineDays: 7,
    checklist: [
      { id: 'aphids', labelVi: 'Mặt dưới lá non không có rệp muội hay bọ trĩ', labelEn: 'Check undersides of young leaves for aphids/thrips' },
      { id: 'root-ball', labelVi: 'Bầu rễ nguyên vẹn, không nứt gãy điểm chiết', labelEn: 'Confirm root ball intact without stem fracture' },
      { id: 'shade-acclimate', labelVi: 'Dưỡng mát 5–7 ngày trước khi đưa ra nắng gắt', labelEn: 'Acclimate in partial shade for 5–7 days' }
    ]
  }
];

function nowTimeLabel(): string {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function createInitialEscrowState(
  scenarioId: string = 'monstera-node',
  depositTokens?: number,
  quarantineDays?: number
): EscrowSimulationState {
  const scenario = ESCROW_SCENARIOS.find((s) => s.id === scenarioId) || ESCROW_SCENARIOS[0];
  const deposit = Math.max(5, Math.round(depositTokens ?? scenario.defaultDepositTokens));
  const days = Math.max(3, Math.min(14, Math.round(quarantineDays ?? scenario.defaultQuarantineDays)));

  return {
    scenarioId: scenario.id,
    status: 'IDLE',
    depositTokens: deposit,
    quarantineDays: days,
    checklist: scenario.checklist.map((item) => ({
      ...item,
      checked: false
    })),
    disputeReason: null,
    disputeEvidenceSha256: null,
    resolutionOutcome: null,
    buyerRefundedTokens: 0,
    sellerReleasedTokens: 0,
    events: [
      {
        id: 'ev-init',
        eventName: 'EscrowCreated',
        timestamp: nowTimeLabel(),
        summaryVi: `Khởi tạo hợp đồng mẫu (${deposit} Token Testnet, cách ly ${days} ngày).`,
        summaryEn: `Initialized escrow draft (${deposit} Testnet Tokens, ${days}-day quarantine).`,
        payload: { scenarioId: scenario.id, depositTokens: deposit, quarantineDays: days }
      }
    ]
  };
}

export function toggleEscrowChecklistItem(
  state: EscrowSimulationState,
  itemId: string
): EscrowSimulationState {
  return {
    ...state,
    checklist: state.checklist.map((item) =>
      item.id === itemId ? { ...item, checked: !item.checked } : item
    )
  };
}

export function advanceEscrowSimulation(state: EscrowSimulationState): EscrowSimulationState {
  if (state.status === 'IDLE') {
    const ev: EscrowEventLogEntry = {
      id: `ev-${Date.now()}-lock`,
      eventName: 'DepositLocked',
      timestamp: nowTimeLabel(),
      summaryVi: `Hai bên đã ký khóa ${state.depositTokens} Token cọc vào Smart Contract Escrow.`,
      summaryEn: `Both parties locked ${state.depositTokens} test tokens into the Escrow vault.`,
      payload: { lockedTokens: state.depositTokens * 2, state: 'DEPOSIT_LOCKED' }
    };
    return {
      ...state,
      status: 'DEPOSIT_LOCKED',
      events: [ev, ...state.events]
    };
  }

  if (state.status === 'DEPOSIT_LOCKED') {
    const ev: EscrowEventLogEntry = {
      id: `ev-${Date.now()}-quarantine`,
      eventName: 'QuarantineStarted',
      timestamp: nowTimeLabel(),
      summaryVi: `Đã giao nhận cây! Hợp đồng kích hoạt bộ đếm ${state.quarantineDays} ngày cách ly an toàn sinh học.`,
      summaryEn: `Plant delivered! Contract started the ${state.quarantineDays}-day biosecurity quarantine timer.`,
      payload: { quarantineDays: state.quarantineDays, state: 'DISPATCHED_QUARANTINE' }
    };
    return {
      ...state,
      status: 'DISPATCHED_QUARANTINE',
      events: [ev, ...state.events]
    };
  }

  if (state.status === 'DISPATCHED_QUARANTINE') {
    const ev: EscrowEventLogEntry = {
      id: `ev-${Date.now()}-passed`,
      eventName: 'InspectionPassedAndReleased',
      timestamp: nowTimeLabel(),
      summaryVi: `Nghiệm thu thành công! Hợp đồng tự động hoàn trả cọc (${state.depositTokens} Token/bên) và mở khóa thưởng +15 Trái Tim.`,
      summaryEn: `Inspection passed! Contract released deposits (${state.depositTokens} Tokens/side) & awarded +15 Hearts.`,
      payload: {
        buyerRefunded: state.depositTokens,
        sellerReleased: state.depositTokens,
        state: 'INSPECTION_PASSED'
      }
    };
    return {
      ...state,
      status: 'INSPECTION_PASSED',
      buyerRefundedTokens: state.depositTokens,
      sellerReleasedTokens: state.depositTokens,
      checklist: state.checklist.map((c) => ({ ...c, checked: true })),
      events: [ev, ...state.events]
    };
  }

  return state;
}

export function triggerEscrowDispute(
  state: EscrowSimulationState,
  reason: string,
  evidenceSha256: string
): EscrowSimulationState {
  if (state.status !== 'DISPATCHED_QUARANTINE' && state.status !== 'DEPOSIT_LOCKED') {
    return state;
  }
  const cleanReason = reason.trim() || 'Phát hiện rệp sáp / thối rễ trong thời gian cách ly 7 ngày';
  const cleanSha = evidenceSha256.trim() || '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08';

  const ev: EscrowEventLogEntry = {
    id: `ev-${Date.now()}-dispute`,
    eventName: 'DisputeOpened',
    timestamp: nowTimeLabel(),
    summaryVi: `Đóng băng tiền cọc do khiếu nại: "${cleanReason}" (Bằng chứng SHA-256).`,
    summaryEn: `Escrow frozen due to dispute: "${cleanReason}" (SHA-256 evidence attached).`,
    payload: { reason: cleanReason, evidenceSha256: cleanSha.slice(0, 16) + '...', state: 'DISPUTE_OPENED' }
  };

  return {
    ...state,
    status: 'DISPUTE_OPENED',
    disputeReason: cleanReason,
    disputeEvidenceSha256: cleanSha,
    events: [ev, ...state.events]
  };
}

export function resolveEscrowDispute(
  state: EscrowSimulationState,
  outcome: 'refund_buyer' | 'split_50_50'
): EscrowSimulationState {
  if (state.status !== 'DISPUTE_OPENED') {
    return state;
  }
  const totalPool = state.depositTokens * 2;
  const buyerRefundedTokens = outcome === 'refund_buyer' ? totalPool : state.depositTokens;
  const sellerReleasedTokens = outcome === 'refund_buyer' ? 0 : state.depositTokens;

  const ev: EscrowEventLogEntry = {
    id: `ev-${Date.now()}-resolved`,
    eventName: 'DisputeResolved',
    timestamp: nowTimeLabel(),
    summaryVi:
      outcome === 'refund_buyer'
        ? `Trọng tài cộng đồng phán quyết hoàn 100% quỹ cọc (${buyerRefundedTokens} Token) cho người nhận cây bị sâu bệnh.`
        : `Hai bên thỏa thuận chia đôi hoàn cọc (${buyerRefundedTokens} / ${sellerReleasedTokens} Token) để bù chi phí dưỡng cây.`,
    summaryEn:
      outcome === 'refund_buyer'
        ? `Arbiter ruled 100% refund (${buyerRefundedTokens} Tokens) to the receiver due to verified pest evidence.`
        : `Mutual split resolved (${buyerRefundedTokens} / ${sellerReleasedTokens} Tokens) to cover recovery care.`,
    payload: { outcome, buyerRefundedTokens, sellerReleasedTokens, state: 'DISPUTE_RESOLVED' }
  };

  return {
    ...state,
    status: 'DISPUTE_RESOLVED',
    resolutionOutcome: outcome,
    buyerRefundedTokens,
    sellerReleasedTokens,
    events: [ev, ...state.events]
  };
}

export function simulateSeedStakingProjection(params: {
  principalSeeds: number;
  apyPercent?: number;
  months?: number;
}): StakingProjectionResult {
  const principalSeeds = Math.max(0, Number(params.principalSeeds) || 0);
  const apyPercent = Math.max(0, Number(params.apyPercent ?? 12.5) || 0);
  const months = Math.max(1, Math.min(36, Math.round(params.months ?? 12)));
  const r = apyPercent / 100;

  const points: StakingMonthPoint[] = [];
  for (let m = 1; m <= months; m++) {
    const simpleSeeds = Number((principalSeeds * (1 + r * (m / 12))).toFixed(2));
    const compoundSeeds = Number((principalSeeds * Math.pow(1 + r / 12, m)).toFixed(2));
    const bioFertilizerBags = Number(((compoundSeeds - principalSeeds) * 0.6).toFixed(2));
    points.push({
      month: m,
      simpleSeeds,
      compoundSeeds,
      bioFertilizerBags
    });
  }

  const last = points[points.length - 1] || {
    simpleSeeds: principalSeeds,
    compoundSeeds: principalSeeds,
    bioFertilizerBags: 0
  };

  return {
    principalSeeds,
    apyPercent,
    months,
    points,
    simpleTotalSeeds: last.simpleSeeds,
    compoundTotalSeeds: last.compoundSeeds,
    totalFertilizerBags: last.bioFertilizerBags
  };
}

export const FOREST_REFI_LOTS: ForestReFiLot[] = [
  {
    id: 'CUC-PHUONG-LOT-01',
    nameVi: 'VQG Cúc Phương (Rừng Nhiệt Đới Núi Đá Vôi)',
    nameEn: 'Cuc Phuong National Park (Limestone Rainforest)',
    regionVi: 'Ninh Bình — Miền Bắc',
    regionEn: 'Ninh Binh — North Vietnam',
    co2TonsPerHaYear: 15,
    highlightVi: 'Bảo tồn quần thể cây Chò Chỉ ngàn năm và hệ thực vật đá vôi đặc hữu.',
    highlightEn: 'Conserves ancient Parashorea trees and endemic karst flora.'
  },
  {
    id: 'U-MINH-HA-LOT-01',
    nameVi: 'Đầm Than Bùn U Minh Hạ (Tràm Bản Địa)',
    nameEn: 'U Minh Ha Peat Swamp (Native Melaleuca)',
    regionVi: 'Cà Mau — Miền Nam',
    regionEn: 'Ca Mau — South Vietnam',
    co2TonsPerHaYear: 22,
    highlightVi: 'Đất ngập nước than bùn lưu trữ carbon mật độ cao & bảo vệ rái cá lông mũi.',
    highlightEn: 'Peatland ecosystem storing high-density carbon & protecting hairy-nosed otters.'
  },
  {
    id: 'CAN-GIO-MANGROVE-01',
    nameVi: 'Rừng Ngập Mặn Cần Giờ (Blue Carbon)',
    nameEn: 'Can Gio Mangrove Biosphere (Blue Carbon)',
    regionVi: 'TP. Hồ Chí Minh',
    regionEn: 'Ho Chi Minh City',
    co2TonsPerHaYear: 20,
    highlightVi: 'Lá phổi xanh ven biển bảo vệ vùng đệm trước triều cường và xâm nhập mặn.',
    highlightEn: 'Coastal blue-carbon shield protecting against tidal surges and salinity.'
  },
  {
    id: 'CAT-TIEN-LOT-01',
    nameVi: 'VQG Cát Tiên (Rừng Thấp Nam Bộ)',
    nameEn: 'Cat Tien National Park (Lowland Forest)',
    regionVi: 'Đồng Nai — Lâm Đồng',
    regionEn: 'Dong Nai — Lam Dong',
    co2TonsPerHaYear: 16,
    highlightVi: 'Hành lang đa dạng sinh học cho cây gỗ quý bản địa và linh trưởng đặc hữu.',
    highlightEn: 'Biodiversity corridor for native hardwoods and endemic primates.'
  }
];

export function estimateForestCarbonOffset(lotId: string, hectares: number): {
  lot: ForestReFiLot;
  hectares: number;
  co2TonsAnnual: number;
  equivalentMotorbikeKm: number;
  disclaimerVi: string;
  disclaimerEn: string;
} {
  const lot = FOREST_REFI_LOTS.find((l) => l.id === lotId) || FOREST_REFI_LOTS[0];
  const safeHa = Math.max(1, Math.min(20, Math.round(hectares || 1)));
  const co2TonsAnnual = safeHa * lot.co2TonsPerHaYear;
  // ~0.12 kg CO2/km xe máy xăng tham chiếu ước tính giáo dục => 1 tấn CO2 ~ 8,333 km
  const equivalentMotorbikeKm = Math.round(co2TonsAnnual * 8333);

  return {
    lot,
    hectares: safeHa,
    co2TonsAnnual,
    equivalentMotorbikeKm,
    disclaimerVi: 'Số liệu hấp thụ CO₂ theo hecta là giả định tham khảo giáo dục trên Testnet, không phải chứng chỉ tín chỉ carbon thương mại (Verra/Gold Standard).',
    disclaimerEn: 'Per-hectare CO2 figures are educational Testnet reference assumptions, not commercial verified carbon credits.'
  };
}

export const DAO_PROPOSALS: DaoProposalItem[] = [
  {
    id: 1,
    isOnChainDefault: true,
    categoryVi: 'Bảo tồn nguồn gen',
    categoryEn: 'Gene Conservation',
    titleVi: 'Đề xuất #01: Cấp vốn Testnet nhân giống 500 bầu Sâm Đại Hành bản địa Tây Nguyên',
    titleEn: 'Proposal #01: Allocate Testnet grant for 500 heirloom Eleutherine bulbs in Central Highlands',
    descriptionVi: 'Trích 5.000 Token Hạt Giống từ kho bạc DAO để nhân giống 500 bầu sạch bệnh chia sẻ qua Trạm Đổi Cây 3 miền.',
    descriptionEn: 'Allocate 5,000 Seed Tokens from DAO treasury to propagate 500 disease-free bulbs for community swap.',
    budgetTokens: 5000,
    quorumVotes: 160,
    initialYesVotes: 142,
    initialNoVotes: 18,
    daysRemaining: 4
  },
  {
    id: '2' as unknown as number,
    isOnChainDefault: false,
    categoryVi: 'An toàn sinh học',
    categoryEn: 'Biosecurity',
    titleVi: 'Đề xuất #02: Chuẩn hóa Bộ Kít Cách Ly 7 Ngày miễn phí cho điểm đổi giống mới',
    titleEn: 'Proposal #02: Fund 7-Day Quarantine Kits for new community seed swap hubs',
    descriptionVi: 'Hỗ trợ 200 gói chế phẩm Trichoderma và bẫy dính vàng cho các trạm trao đổi cây khu vực chung cư.',
    descriptionEn: 'Supply 200 biological Trichoderma packs and yellow sticky traps to urban balcony swap hubs.',
    budgetTokens: 3200,
    quorumVotes: 120,
    initialYesVotes: 88,
    initialNoVotes: 14,
    daysRemaining: 6
  },
  {
    id: 3,
    isOnChainDefault: false,
    categoryVi: 'Giáo dục đô thị',
    categoryEn: 'Urban Education',
    titleVi: 'Đề xuất #03: Tài trợ 100 bộ cảm biến độ ẩm đất năng lượng mặt trời cho trường học',
    titleEn: 'Proposal #03: Sponsor 100 solar soil-moisture kits for urban school rooftop gardens',
    descriptionVi: 'Kết nối dữ liệu độ ẩm sân trường với Nhật ký Vườn Số để học sinh thực hành tiết kiệm nước tưới.',
    descriptionEn: 'Connect school garden moisture logs with Digital Garden Studio for student water-saving labs.',
    budgetTokens: 4500,
    quorumVotes: 150,
    initialYesVotes: 112,
    initialNoVotes: 9,
    daysRemaining: 9
  }
];

// Đảm bảo id là số nguyên sạch
DAO_PROPOSALS[1].id = 2;

export function computeRegistryStats(passports: PassportLikeRecord[]): RegistryStatsSummary {
  const classBreakdown: Record<string, number> = {
    botanical: 0,
    space_method: 0,
    eco_invention: 0,
    culinary_recipe: 0,
    geo_forest_10000m2: 0
  };

  let activeCount = 0;
  let burnedCount = 0;
  let onChainCount = 0;
  let forestLotsCount = 0;

  for (const item of passports) {
    if (item.status === 'ACTIVE_ORIGINAL') {
      activeCount += 1;
    } else if (item.status === 'BURNED_RELEASED') {
      burnedCount += 1;
    }

    if (item.is_onchain) {
      onChainCount += 1;
    }

    const cls = item.nft_class || 'botanical';
    classBreakdown[cls] = (classBreakdown[cls] || 0) + 1;
    if (cls === 'geo_forest_10000m2' && item.status === 'ACTIVE_ORIGINAL') {
      forestLotsCount += 1;
    }
  }

  return {
    total: passports.length,
    activeCount,
    burnedCount,
    onChainCount,
    forestLotsCount,
    protectedForestHa: forestLotsCount,
    classBreakdown
  };
}

export function filterRegistryPassports<T extends PassportLikeRecord>(
  passports: T[],
  filters: {
    query?: string;
    nftClass?: string;
    status?: string;
    network?: string;
  }
): T[] {
  const normQ = normalizeSearchText(filters.query || '');
  const clsFilter = filters.nftClass || 'all';
  const statusFilter = filters.status || 'all';
  const netFilter = filters.network || 'all';

  return passports.filter((item) => {
    const itemClass = item.nft_class || 'botanical';
    if (clsFilter !== 'all' && itemClass !== clsFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (netFilter !== 'all' && !normalizeSearchText(item.network).includes(normalizeSearchText(netFilter))) {
      return false;
    }
    if (!normQ) return true;

    const hay = normalizeSearchText(
      `${item.token_id} ${item.plant_name} ${item.scientific_name} ${item.image_sha256} ${item.owner_address} ${item.creator_username || ''} ${item.current_owner_username || ''} ${item.network}`
    );
    return hay.includes(normQ);
  });
}

/**
 * Tính tỷ lệ bit khác nhau (Hamming Distance) giữa 2 chuỗi mã băm SHA-256 dạng hex
 * Minh họa trực quan Avalanche Effect (~50% bit đảo chiều khi thay đổi 1 ký tự).
 */
export function computeHexHammingDiff(hexA: string, hexB: string): {
  differingBits: number;
  totalBits: number;
  diffPercent: number;
} {
  const cleanA = (hexA || '').toLowerCase().replace(/^0x/, '').replace(/[^0-9a-f]/g, '');
  const cleanB = (hexB || '').toLowerCase().replace(/^0x/, '').replace(/[^0-9a-f]/g, '');
  const len = Math.min(cleanA.length, cleanB.length);
  if (len === 0) {
    return { differingBits: 0, totalBits: 0, diffPercent: 0 };
  }

  let differingBits = 0;
  for (let i = 0; i < len; i++) {
    let xor = parseInt(cleanA[i], 16) ^ parseInt(cleanB[i], 16);
    while (xor > 0) {
      differingBits += xor & 1;
      xor >>= 1;
    }
  }

  const totalBits = len * 4;
  const diffPercent = Number(((differingBits / totalBits) * 100).toFixed(1));
  return { differingBits, totalBits, diffPercent };
}
