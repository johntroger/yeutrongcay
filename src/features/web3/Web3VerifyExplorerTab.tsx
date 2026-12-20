import React, { useState, useMemo, useEffect } from 'react';
import {
  SearchCheck,
  ShieldCheck,
  Upload,
  Check,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  Copy,
  Eye,
  Printer,
  Layers,
  Code2,
  Sparkles,
  Flame
} from 'lucide-react';
import {
  plantPassportRegistryService,
  type RegisteredPlantPassport
} from '../../services/plantPassportRegistryService.ts';
import { web3WalletService } from '../../services/web3WalletService.ts';
import { CONTRACT_ADDRESSES } from '../../contracts/PlantPassportABI.ts';
import { AGRI_DEFI_CONTRACT_ADDRESSES } from '../../contracts/AgriDeFiABI.ts';
import {
  NFT_ASSET_CLASSES_LIST,
  getNftClassConfig,
  inferNftClassFromPassport
} from '../../config/ecosystemRegistry.ts';
import {
  computeRegistryStats,
  filterRegistryPassports,
  computeHexHammingDiff
} from '../../engines/web3/web3SandboxEngine.ts';
import type { Web3MissionId } from '../../engines/web3/web3SandboxEngine.ts';
import { tx } from '../../utils/localeUtils.ts';

interface Web3VerifyExplorerTabProps {
  isEn: boolean;
  initialTokenQuery?: string | null;
  onMissionComplete: (id: Web3MissionId) => void;
}

async function computeSha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const Web3VerifyExplorerTab: React.FC<Web3VerifyExplorerTabProps> = ({
  isEn,
  initialTokenQuery,
  onMissionComplete
}) => {
  // 1. Live SHA-256 & Avalanche Lab State
  const [sampleInput, setSampleInput] = useState('Polyscias fruticosa - Đinh Lăng Nếp Lá Nhỏ 3 Năm Tuổi');
  const [tamperedInput, setTamperedInput] = useState('Polyscias fruticosa - Đinh Lăng Nếp Lá Nhỏ 3 Năm Tuổi!');
  const [hashA, setHashA] = useState<string>('');
  const [hashB, setHashB] = useState<string>('');
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // 2. Registry & Filters
  const [allPassports, setAllPassports] = useState<RegisteredPlantPassport[]>(() =>
    plantPassportRegistryService.getAllRegistrations()
  );
  const [isSyncing, setIsSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialTokenQuery || '');
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ACTIVE_ORIGINAL' | 'BURNED_RELEASED'>('all');
  const [selectedPassport, setSelectedPassport] = useState<RegisteredPlantPassport | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // 3. On-Chain ownerOf Live Verification State
  const [verifyingTokenKey, setVerifyingTokenKey] = useState<string | null>(null);
  const [onChainChecks, setOnChainChecks] = useState<
    Record<string, { exists: boolean; owner: string | null; error?: string }>
  >({});

  useEffect(() => {
    if (initialTokenQuery) {
      setSearchQuery(initialTokenQuery);
    }
  }, [initialTokenQuery]);

  useEffect(() => {
    let active = true;
    Promise.all([computeSha256Hex(sampleInput), computeSha256Hex(tamperedInput)])
      .then(([a, b]) => {
        if (active) {
          setHashA(a);
          setHashB(b);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [sampleInput, tamperedInput]);

  useEffect(() => {
    const refresh = () => {
      setAllPassports(plantPassportRegistryService.getAllRegistrations());
    };
    window.addEventListener('ytc_passport_registry_updated', refresh);
    window.addEventListener('ytc_passport_transferred', refresh);
    window.addEventListener('ytc_passport_burned', refresh);
    return () => {
      window.removeEventListener('ytc_passport_registry_updated', refresh);
      window.removeEventListener('ytc_passport_transferred', refresh);
      window.removeEventListener('ytc_passport_burned', refresh);
    };
  }, []);

  const handleSyncCloud = async () => {
    setIsSyncing(true);
    try {
      const merged = await plantPassportRegistryService.syncWithCloud();
      setAllPassports(merged);
    } finally {
      setIsSyncing(false);
    }
  };

  const handleFileShaTest = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target?.result as string;
      setUploadedPreview(dataUrl);
      setSampleInput(`${dataUrl.slice(0, 8000)}${file.size}${file.name}`);
      setTamperedInput(`${dataUrl.slice(0, 8000)}${file.size}${file.name}-edited`);
      onMissionComplete('sha256');
    };
    reader.readAsDataURL(file);
  };

  const handleRunVerifyShaInput = () => {
    onMissionComplete('sha256');
  };

  const avalancheDiff = useMemo(() => computeHexHammingDiff(hashA, hashB), [hashA, hashB]);

  const shaExclusivityMatch = useMemo(() => {
    if (!hashA) return undefined;
    return allPassports.find(
      (p) => p.status === 'ACTIVE_ORIGINAL' && p.image_sha256.toLowerCase() === hashA.toLowerCase()
    );
  }, [allPassports, hashA]);

  const stats = useMemo(() => computeRegistryStats(allPassports), [allPassports]);

  const filteredPassports = useMemo(() => {
    return filterRegistryPassports(allPassports, {
      query: searchQuery,
      nftClass: selectedClass,
      status: statusFilter
    });
  }, [allPassports, searchQuery, selectedClass, statusFilter]);

  const handleVerifyOnChain = async (item: RegisteredPlantPassport) => {
    const numericId = parseInt(String(item.token_id).replace(/\D/g, ''), 10);
    const key = `${item.contract_address || CONTRACT_ADDRESSES.sepolia}:${item.token_id}`;
    if (Number.isNaN(numericId) || numericId <= 0) {
      setOnChainChecks((prev) => ({
        ...prev,
        [key]: { exists: false, owner: null, error: tx({ vi: "Bản ghi ký số EIP-191", en: "Off-chain signature record", zh: "链下签名记录" }) }
      }));
      return;
    }

    setVerifyingTokenKey(key);
    try {
      const chainIdHint = item.network.toLowerCase().includes('base') ? '0x14a34' : '0xaa36a7';
      const result = await web3WalletService.checkPassportOnChain({
        tokenId: numericId,
        contractAddress: (item.contract_address as `0x${string}`) || undefined,
        chainId: chainIdHint
      });
      setOnChainChecks((prev) => ({ ...prev, [key]: result }));
      onMissionComplete('sha256');
    } finally {
      setVerifyingTokenKey(null);
    }
  };

  const handleCopy = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedText(val);
    setTimeout(() => setCopiedText(null), 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* 1. Cryptographic SHA-256 & Avalanche Lab (No Wallet Required) */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              <SearchCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-white">
                {tx({ vi: "Phòng Thí Nghiệm Vân Tay SHA-256 & Phát Hiện Sửa Ảnh (Không Cần Ví)", en: "SHA-256 Plant DNA Fingerprint & Tamper Lab (No Wallet Required)", zh: "SHA-256 植物 DNA 指纹与防篡改实验室 (无需钱包)" })}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {tx({ vi: "Thử thay đổi 1 ký tự hoặc tải ảnh lên để thấy ~50% bit SHA-256 đảo chiều (Avalanche Effect) và kiểm tra trùng lặp ngay lập tức.", en: "Test how any 1-character change flips ~50% of SHA-256 bits (Avalanche Effect) and check against the live community registry.", zh: "测试任意 1 个字符的更改如何翻转 ~50% 的 SHA-256 位（雪崩效应），并对照实时社区注册表进行检查。" })}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 self-start sm:self-auto">
            {tx({ vi: "Chạy Trực Tiếp Trên Trình Duyệt", en: "100% Client-side WebCrypto", zh: "100% 客户端 WebCrypto" })}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left: Input A + File Upload */}
          <div className="lg:col-span-6 space-y-3 p-4 rounded-2xl bg-cream-50/80 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-forest-900 dark:text-cream-50">
                {tx({ vi: "Dữ Liệu Hoặc Ảnh Cây Gốc (Bản A):", en: "Original Plant Record / Photo:", zh: "原始植物记录/照片：" })}
              </label>
              <label className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition">
                <Upload className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Băm Ảnh Thật", en: "Hash Local Image", zh: "哈希本地图像" })}</span>
                <input type="file" accept="image/*" onChange={handleFileShaTest} className="hidden" />
              </label>
            </div>

            {uploadedPreview && (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-700">
                <img src={uploadedPreview} alt="Preview" className="w-12 h-12 rounded-lg object-cover shrink-0" />
                <div className="min-w-0 flex-1 text-xs">
                  <p className="font-bold text-forest-900 dark:text-white truncate">{uploadedFileName}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadedPreview(null);
                      setUploadedFileName(null);
                      setSampleInput('Polyscias fruticosa - Đinh Lăng Nếp Lá Nhỏ 3 Năm Tuổi');
                      setTamperedInput('Polyscias fruticosa - Đinh Lăng Nếp Lá Nhỏ 3 Năm Tuổi!');
                    }}
                    className="text-[11px] text-rose-600 hover:underline cursor-pointer"
                  >
                    {tx({ vi: "Quay lại mẫu văn bản", en: "Reset to text sample", zh: "重置为文本样本" })}
                  </button>
                </div>
              </div>
            )}

            <textarea
              rows={2}
              value={sampleInput}
              onChange={(e) => {
                setSampleInput(e.target.value);
                handleRunVerifyShaInput();
              }}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-xs text-forest-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />

            <div className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>SHA-256 Digest A (256-bit):</span>
                <button
                  type="button"
                  onClick={() => handleCopy(hashA)}
                  className="hover:text-emerald-600 flex items-center gap-1 cursor-pointer"
                >
                  {copiedText === hashA ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                  <span>{tx({ vi: "Chép", en: "Copy", zh: "复制" })}</span>
                </button>
              </div>
              <p className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300 break-all">{hashA}</p>
            </div>

            {/* Exclusivity Check Result */}
            <div
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                shaExclusivityMatch
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                  : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              }`}
            >
              {shaExclusivityMatch ? (
                <>
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? `Match found in Registry: Token #${shaExclusivityMatch.token_id} (${shaExclusivityMatch.plant_name}).`
                      : `Trùng khớp sổ cái: Hộ chiếu #${shaExclusivityMatch.token_id} (${shaExclusivityMatch.plant_name}) đã đăng ký mã SHA-256 này!`}
                  </span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    {tx({ vi: "Mã SHA-256 độc bản — Chưa có ai đăng ký trên sổ cái toàn cầu.", en: "Unique SHA-256 fingerprint — Not yet claimed in the global registry.", zh: "唯一 SHA-256 指纹 — 全局注册表中尚未认领。" })}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right: Modified Input B + Avalanche Comparison */}
          <div className="lg:col-span-6 space-y-3 p-4 rounded-2xl bg-cream-50/80 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-forest-900 dark:text-cream-50">
                {tx({ vi: "Dữ Liệu Thử Sửa Đổi 1 Ký Tự (Bản B):", en: "Modified Record (Test 1-char Tamper):", zh: "修改记录（测试1字符篡改）：" })}
              </label>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                {tx({ vi: "So Sánh Tuyết Lở", en: "Avalanche Comparator", zh: "雪崩比较器" })}
              </span>
            </div>

            <textarea
              rows={2}
              value={tamperedInput}
              onChange={(e) => {
                setTamperedInput(e.target.value);
                handleRunVerifyShaInput();
              }}
              className="w-full px-3 py-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 text-xs text-forest-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            />

            <div className="p-2.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-500 font-mono block">SHA-256 Digest B (256-bit):</span>
              <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300 break-all">{hashB}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-200 dark:border-slate-700 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-forest-900 dark:text-cream-50">
                  {tx({ vi: "Độ Sai Khác Ở Mức Bit (Hamming Distance):", en: "Bit-Level Difference (Hamming Distance):", zh: "比特级差异（汉明距离）：" })}
                </span>
                <span className="font-mono font-extrabold text-terracotta-600 dark:text-terracotta-400">
                  {avalancheDiff.differingBits}/{avalancheDiff.totalBits} bits ({avalancheDiff.diffPercent}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-forest-100 dark:bg-charcoal-950 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-terracotta-500 transition-all duration-300"
                  style={{ width: `${avalancheDiff.diffPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                {avalancheDiff.diffPercent === 0
                  ? tx({ vi: "Dữ liệu giống hệt nhau tạo ra cùng 1 mã SHA-256 (0% bit khác).", en: "Identical inputs produce the exact same SHA-256 hash (0% bit difference).", zh: "相同的输入会产生完全相同的 SHA-256 哈希（0% 比特差异）。" })
                  : tx({ vi: "Chỉ cần khác 1 dấu chấm hay 1 pixel, khoảng ~50% tổng số bit bị đảo lộn — giúp phát hiện ảnh chỉnh sửa tức thì.", en: "Even a tiny 1-character change flips ~50% of all 256 bits, proving why falsified plant photos are caught immediately.", zh: "哪怕只有 1 个字符的微小改动也会翻转约 50% 的 256 位比特，证明了为什么伪造的植物照片会被立即识破。" })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Live Community Passport Registry & On-Chain Verifier */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-forest-950 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <span>
                {tx({ vi: "Sổ Cái Hộ Chiếu Cộng Đồng & Tra Cứu On-Chain Trực Tiếp", en: "Community Plant Passport Explorer & Live RPC Verifier", zh: "社区植物护照浏览器与实时 RPC 验证器" })}
              </span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {isEn
                ? `${stats.activeCount} active passports • ${stats.onChainCount} on-chain • ${stats.burnedCount} burned/reincarnated • ${stats.protectedForestHa} ha forest lots`
                : `${stats.activeCount} hộ chiếu hợp lệ • ${stats.onChainCount} bản ghi on-chain • ${stats.burnedCount} đã hóa vàng • ${stats.protectedForestHa} ha rừng`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSyncCloud}
            disabled={isSyncing}
            className="px-4 py-2 rounded-2xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer self-start md:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{tx({ vi: "Đồng Bộ Blockscout & Cloud", en: "Sync Blockscout & Cloud", zh: "同步 Blockscout 与云端" })}</span>
          </button>
        </div>

        {/* Search + Filter Controls */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                tx({ vi: "Tìm theo Token ID (#3), tên cây, tên khoa học, mã SHA-256, ví hoặc @username...", en: "Search by token ID (#3), plant name, scientific name, SHA-256, or wallet...", zh: "按 Token ID (#3)、植物名称、学名、SHA-256 或钱包搜索..." })
              }
              className="md:col-span-8 px-4 py-2.5 rounded-2xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 text-xs text-forest-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as 'all' | 'ACTIVE_ORIGINAL' | 'BURNED_RELEASED')
              }
              className="md:col-span-4 px-3.5 py-2.5 rounded-2xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 text-xs font-semibold text-forest-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">{tx({ vi: "Tất cả trạng thái", en: "All Statuses", zh: "所有状态" })}</option>
              <option value="ACTIVE_ORIGINAL">{tx({ vi: "Chỉ Độc Bản Đang Hiệu Lực", en: "Active Original Only", zh: "仅有效独占版" })}</option>
              <option value="BURNED_RELEASED">{tx({ vi: "Đã Hóa Vàng (Burned)", en: "Burned / Released", zh: "已销毁 / 已释放" })}</option>
            </select>
          </div>

          {/* 5-Class Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <button
              type="button"
              onClick={() => setSelectedClass('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                selectedClass === 'all'
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900'
                  : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700'
              }`}
            >
              {tx({ vi: "Tất Cả", en: "All Classes", zh: "所有类别" })} ({allPassports.length})
            </button>
            {NFT_ASSET_CLASSES_LIST.map((cls) => (
              <button
                key={cls.id}
                type="button"
                onClick={() => setSelectedClass(cls.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                  selectedClass === cls.id
                    ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900'
                    : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700'
                }`}
              >
                {cls.icon} {isEn ? cls.shortName : cls.shortName} ({stats.classBreakdown[cls.id] || 0})
              </button>
            ))}
          </div>
        </div>

        {/* Registry Grid */}
        {filteredPassports.length === 0 ? (
          <div className="p-8 rounded-2xl bg-cream-50 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 text-center space-y-2">
            <p className="text-sm font-bold text-forest-900 dark:text-white">
              {tx({ vi: "Không tìm thấy hộ chiếu nào khớp bộ lọc", en: "No matching passports found", zh: "未找到符合条件的植物护照" })}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedClass('all');
                setStatusFilter('all');
              }}
              className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
            >
              {tx({ vi: "Xóa Bộ Lọc", en: "Reset Filters", zh: "重置筛选" })}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPassports.map((item) => {
              const cls = item.nft_class || inferNftClassFromPassport(item);
              const cfg = getNftClassConfig(cls);
              const stageList = isEn ? cfg.stagesEn : cfg.stagesVi;
              const stageLabel = stageList[(item.evolution_stage || 1) - 1] || stageList[0];
              const isBurned = item.status === 'BURNED_RELEASED';
              const verifyKey = `${item.contract_address || CONTRACT_ADDRESSES.sepolia}:${item.token_id}`;
              const checkState = onChainChecks[verifyKey];
              const blockscoutUrl = web3WalletService.getBlockscoutTokenUrl(
                item.contract_address || CONTRACT_ADDRESSES.sepolia,
                item.token_id,
                item.network
              );
              const txUrl = web3WalletService.getExplorerTxUrlByNetwork(
                item.burn_tx_hash || item.transaction_hash,
                item.network
              );
              const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://yeutrongcay.com'}/web3-sandbox/tra-cuu-sha256?token=${encodeURIComponent(item.token_id)}`;

              return (
                <div
                  key={item.id || `${item.token_id}-${item.transaction_hash}`}
                  className="rounded-3xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition"
                >
                  <div>
                    <div className="relative aspect-video bg-forest-950 overflow-hidden">
                      <img
                        src={item.image_url}
                        alt={item.plant_name}
                        className={`w-full h-full object-cover ${isBurned ? 'grayscale opacity-70' : ''}`}
                        loading="lazy"
                      />
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-forest-950/85 text-amber-300 font-mono font-bold text-[11px] border border-amber-500/40">
                          {cfg.icon} #{item.token_id}
                        </span>
                        {isBurned ? (
                          <span className="px-2 py-0.5 rounded-full bg-rose-950/90 text-rose-300 font-bold text-[10px] border border-rose-500/50 flex items-center gap-1">
                            <Flame className="w-3 h-3" />
                            <span>{tx({ vi: "ĐÃ HÓA VÀNG", en: "BURNED", zh: "已销毁" })}</span>
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-950/85 text-emerald-300 font-bold text-[10px] border border-emerald-500/40">
                            {item.is_onchain ? 'ERC-721 On-chain' : tx({ vi: 'EIP-191 0đ', en: 'EIP-191 FREE', zh: 'EIP-191 免费' })}
                          </span>
                        )}
                      </div>
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-forest-950/85 text-white text-[10px] font-semibold border border-forest-700">
                        {item.network}
                      </span>
                    </div>

                    <div className="p-4 space-y-2.5">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                          {isEn ? cfg.nameEn : cfg.nameVi}
                        </span>
                        <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-white line-clamp-1">
                          {item.plant_name}
                        </h3>
                        <p className="text-[11px] italic text-slate-500 dark:text-slate-400 truncate">
                          {item.scientific_name}
                        </p>
                      </div>

                      <div className="text-[11px] space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">
                            {tx({ vi: "Giai đoạn:", en: "Stage:", zh: "阶段：" })}
                          </span>
                          <span className="font-bold text-forest-900 dark:text-amber-300">
                            {item.evolution_stage}/3 · {stageLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 dark:text-slate-400">
                            {tx({ vi: "Chủ sở hữu:", en: "Owner:", zh: "所有者：" })}
                          </span>
                          <span className="font-mono text-forest-800 dark:text-emerald-300">
                            {isBurned
                              ? '0x0000...0000'
                              : `${item.owner_address.slice(0, 6)}...${item.owner_address.slice(-4)}`}
                          </span>
                        </div>
                      </div>

                      <div className="p-2 rounded-xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 flex items-center justify-between gap-2">
                        <span className="truncate flex items-center gap-1">
                          <Layers className="w-3 h-3 text-emerald-500 shrink-0" />
                          <span className="truncate">{item.image_sha256}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(item.image_sha256)}
                          className="hover:text-emerald-600 shrink-0 cursor-pointer"
                          title={tx({ vi: "Sao chép SHA-256", en: "Copy SHA-256", zh: "复制 SHA-256" })}
                        >
                          {copiedText === item.image_sha256 ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>

                      {/* Live On-Chain Verification Result */}
                      {checkState && (
                        <div
                          className={`p-2 rounded-xl text-[11px] font-mono border ${
                            checkState.exists
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                              : 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {checkState.exists
                            ? `✓ ownerOf(#${item.token_id}) = ${checkState.owner?.slice(0, 8)}...${checkState.owner?.slice(-6)}`
                            : `ℹ ${checkState.error || 'Token nonexistent / Burned on-chain'}`}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-4 pt-0 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleVerifyOnChain(item)}
                        disabled={verifyingTokenKey === verifyKey}
                        className="py-2 px-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                      >
                        {verifyingTokenKey === verifyKey ? (
                          <RefreshCw className="w-3 h-3 animate-spin" />
                        ) : (
                          <ShieldCheck className="w-3 h-3" />
                        )}
                        <span>{tx({ vi: "Kiểm Tra On-Chain", en: "Verify ownerOf", zh: "验证 ownerOf" })}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedPassport(item)}
                        className="py-2 px-2.5 rounded-xl bg-white dark:bg-charcoal-800 border border-forest-200 dark:border-slate-700 hover:border-emerald-400 text-forest-800 dark:text-cream-100 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                      >
                        <Printer className="w-3 h-3" />
                        <span>{tx({ vi: "Chứng Nhận", en: "Certificate", zh: "证书" })}</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <a
                        href={blockscoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Blockscout</span>
                      </a>
                      <a
                        href={txUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-700 dark:text-amber-400 hover:underline font-semibold flex items-center gap-1"
                      >
                        <span>Tx Explorer</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopy(shareUrl)}
                        className="text-slate-600 dark:text-slate-300 hover:text-emerald-600 font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedText === shareUrl ? (
                          <Check className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{tx({ vi: "Link Chia Sẻ", en: "Share Link", zh: "分享链接" })}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Smart Contract Transparency Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-white">
              {tx({ vi: "Minh Bạch Hợp Đồng Thông Minh Testnet", en: "Verified Smart Contract Architecture (100% Testnet)", zh: "已验证的智能合约架构（100% Testnet）" })}
            </h3>
          </div>
          <a
            href="https://remix.ethereum.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>{tx({ vi: "Mở Remix IDE Kiểm Chứng", en: "Inspect / Deploy via Remix IDE", zh: "通过 Remix IDE 检查 / 部署" })}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-forest-950 dark:text-white">PlantPassportNFT (ERC-721)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                contracts/PlantPassportNFT.sol
              </span>
            </div>
            <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2 bg-white dark:bg-charcoal-900 p-2 rounded-xl border border-forest-100 dark:border-slate-800">
              <span className="truncate">{CONTRACT_ADDRESSES.sepolia}</span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(String(CONTRACT_ADDRESSES.sepolia))}
                  className="hover:text-emerald-500 cursor-pointer"
                >
                  {copiedText === CONTRACT_ADDRESSES.sepolia ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={web3WalletService.getExplorerAddressUrl(String(CONTRACT_ADDRESSES.sepolia), 'sepolia')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {tx({ vi: "Hàm chính: mintPassport(), recordGrowthMilestone(), transferFrom(), burn(), ownerOf().", en: "Functions: mintPassport(), recordGrowthMilestone(), transferFrom(), burn(), ownerOf().", zh: "函数：mintPassport(), recordGrowthMilestone(), transferFrom(), burn(), ownerOf()。" })}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cream-50 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-forest-950 dark:text-white">AgriDeFiVault (Staking · ReFi · DAO)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                contracts/AgriDeFiVault.sol
              </span>
            </div>
            <div className="font-mono text-[11px] text-amber-700 dark:text-amber-300 flex items-center justify-between gap-2 bg-white dark:bg-charcoal-900 p-2 rounded-xl border border-forest-100 dark:border-slate-800">
              <span className="truncate">{AGRI_DEFI_CONTRACT_ADDRESSES.sepolia}</span>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(AGRI_DEFI_CONTRACT_ADDRESSES.sepolia)}
                  className="hover:text-amber-500 cursor-pointer"
                >
                  {copiedText === AGRI_DEFI_CONTRACT_ADDRESSES.sepolia ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <a
                  href={web3WalletService.getExplorerAddressUrl(AGRI_DEFI_CONTRACT_ADDRESSES.sepolia, 'sepolia')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400">
              {tx({ vi: "Hàm chính: stakeSeeds(), unstakeSeeds(), claimBioFertilizer(), offsetCarbonWithForest(), castVote().", en: "Functions: stakeSeeds(), unstakeSeeds(), claimBioFertilizer(), offsetCarbonWithForest(), castVote().", zh: "函数：stakeSeeds(), unstakeSeeds(), claimBioFertilizer(), offsetCarbonWithForest(), castVote()。" })}
            </p>
          </div>
        </div>
      </div>

      {/* Printable Certificate Modal */}
      {selectedPassport && (() => {
        const selClass = selectedPassport.nft_class || inferNftClassFromPassport(selectedPassport);
        const selConfig = getNftClassConfig(selClass);
        const selStageList = isEn ? selConfig.stagesEn : selConfig.stagesVi;
        const selStageLabel = selStageList[(selectedPassport.evolution_stage || 1) - 1] || selStageList[0];

        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-md w-full p-6 border border-amber-500/40 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-slate-800">
                <span className="font-bold text-sm text-forest-950 dark:text-white flex items-center gap-1.5">
                  <span>{selConfig.icon}</span>
                  <span>
                    {selConfig.certificateTitle} #{selectedPassport.token_id}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPassport(null)}
                  className="text-slate-400 hover:text-forest-900 dark:hover:text-white text-xs font-bold cursor-pointer"
                >
                  ✕ {tx({ vi: "Đóng", en: "Close", zh: "关闭" })}
                </button>
              </div>

              <div className="text-center space-y-3">
                <img
                  src={selectedPassport.image_url}
                  alt={selectedPassport.plant_name}
                  className="w-48 h-48 mx-auto rounded-2xl object-cover border-2 border-amber-500/50 shadow-md"
                />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {isEn ? selConfig.nameEn : selConfig.nameVi}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-100">
                    {selectedPassport.plant_name}
                  </h4>
                  <p className="text-xs italic text-forest-600 dark:text-forest-400">
                    {selectedPassport.scientific_name}
                  </p>
                </div>
              </div>

              <div className="bg-cream-50 dark:bg-charcoal-800 p-3.5 rounded-2xl text-xs space-y-1 font-mono text-slate-600 dark:text-slate-300">
                <div>
                  {tx({ vi: "Chủ nhân:", en: "Owner:", zh: "所有者：" })}{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {selectedPassport.creator_username
                      ? `@${selectedPassport.creator_username}`
                      : selectedPassport.owner_address}
                  </span>
                </div>
                <div>
                  {tx({ vi: "Sổ cái:", en: "Ledger:", zh: "账本：" })}{' '}
                  <span className="text-amber-600 dark:text-amber-400">{selectedPassport.network}</span>
                </div>
                <div>
                  {tx({ vi: "Tiến trình:", en: "Stage:", zh: "进度：" })}{' '}
                  <span className="text-teal-600 dark:text-teal-400">
                    {selectedPassport.evolution_stage}/3 ({selStageLabel})
                  </span>
                </div>
                <div className="truncate">SHA-256: {selectedPassport.image_sha256}</div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-950 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "In Chứng Nhận Số", en: "Print Certificate", zh: "打印证书" })}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPassport(null)}
                  className="py-2.5 px-4 rounded-xl bg-forest-100 dark:bg-charcoal-700 text-forest-900 dark:text-gray-200 text-xs font-bold transition cursor-pointer"
                >
                  {tx({ vi: "Đóng", en: "Close", zh: "关闭" })}
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
