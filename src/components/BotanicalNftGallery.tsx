import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  ShieldCheck,
  ExternalLink,
  Layers,
  Copy,
  Check,
  Printer,
  PlusCircle,
  AlertOctagon,
  Eye
} from 'lucide-react';
import { plantPassportRegistryService, RegisteredPlantPassport } from '../services/plantPassportRegistryService';
import { useWallet } from '../context/WalletContext.tsx';
import { getNftClassConfig, inferNftClassFromPassport } from '../config/ecosystemRegistry';
import { tx } from '../utils/localeUtils.ts';

interface BotanicalNftGalleryProps {
  currentUserId?: string;
  userEmail?: string;
  isEn?: boolean;
  onNavigateToMint?: () => void;
}

export const BotanicalNftGallery: React.FC<BotanicalNftGalleryProps> = ({
  currentUserId = 'usr-local-me',
  userEmail,
  isEn: _isEn = false,
  onNavigateToMint
}) => {
  const { wallet, connectWallet, isConnecting: isSyncingWallet } = useWallet();
  const [passports, setPassports] = useState<RegisteredPlantPassport[]>([]);
  const [copiedSha, setCopiedSha] = useState<string | null>(null);
  const [selectedPassport, setSelectedPassport] = useState<RegisteredPlantPassport | null>(null);
  const [selectedClassTab, setSelectedClassTab] = useState<string>('all');

  const classCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: passports.length,
      botanical: 0,
      space_method: 0,
      eco_invention: 0,
      culinary_recipe: 0,
      geo_forest_10000m2: 0,
      forestAreaM2: 0
    };
    passports.forEach(p => {
      const cls = p.nft_class || inferNftClassFromPassport(p);
      if (counts[cls] !== undefined) {
        counts[cls]++;
        if (cls === 'geo_forest_10000m2') {
          counts.forestAreaM2 += 10000;
        }
      }
    });
    return counts;
  }, [passports]);

  const filteredPassports = useMemo(() => {
    if (selectedClassTab === 'all') return passports;
    return passports.filter(p => (p.nft_class || inferNftClassFromPassport(p)) === selectedClassTab);
  }, [passports, selectedClassTab]);

  // Tải danh bạ NFT độc bản của người dùng đăng nhập hiện tại
  const loadGallery = () => {
    const list = plantPassportRegistryService.getUserVerifiedGallery(wallet?.address, currentUserId, userEmail);
    setPassports(list);
  };

  useEffect(() => {
    loadGallery();
    plantPassportRegistryService.syncWithCloud().then(() => loadGallery()).catch(() => {});

    const handleRegistryUpdate = () => {
      loadGallery();
    };

    window.addEventListener('ytc_passport_registry_updated', handleRegistryUpdate);
    return () => {
      window.removeEventListener('ytc_passport_registry_updated', handleRegistryUpdate);
    };
  }, [wallet?.address, currentUserId, userEmail]);

  // Đồng bộ lại ví MetaMask thật
  const handleConnectOrSyncWallet = async () => {
    const state = await connectWallet();
    if (state) {
      const updatedList = plantPassportRegistryService.getUserVerifiedGallery(state.address, currentUserId, userEmail);
      setPassports(updatedList);
    }
  };

  const handleCopySha = (sha: string) => {
    navigator.clipboard.writeText(sha);
    setCopiedSha(sha);
    setTimeout(() => setCopiedSha(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Triển Lãm & Trạng Thái Độc Bản */}
      <div className="bg-gradient-to-br from-forest-900 via-forest-950 to-charcoal-900 rounded-3xl p-6 sm:p-8 border border-amber-500/30 text-white shadow-xl relative overflow-hidden">
        {/* Glow hiệu ứng nền */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/40 tracking-wide uppercase">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{tx({ vi: "Bộ Sưu Tập Hộ Chiếu Cây Trồng Số Độc Bản", en: "Exclusive Living Botanical NFT Gallery", zh: "独家活体植物数字护照画廊" })}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{tx({ vi: "Bảo Vệ Độc Bản Tuyệt Đối", en: "100% Unique Protection", zh: "100% 独家保护" })}</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-white tracking-tight">
              {tx({ vi: "Gia Tài Thực Vật Số Của Bạn", en: "Your Cryptographic Plant Heritages", zh: "您的加密植物遗产" })}
            </h2>

            <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
              {tx({ vi: "Mỗi hộ chiếu cây trong bộ sưu tập này là một thực thể độc bản duy nhất, được bảo chứng bằng Smart Contract ERC-721 và mã băm SHA-256. Bất kỳ cây nào bị đúc trùng lặp sẽ bị hệ thống loại bỏ khỏi hồ sơ cá nhân.", en: "Each plant passport in this gallery represents a unique, non-duplicable botanical specimen secured by on-chain smart contracts and SHA-256 genetic hashing. Duplicates from other users are strictly rejected and hidden.", zh: "此图库中的每一个植物护照代表一个独特的、不可复制的植物标本，由链上智能合约和 SHA-256 基因哈希保护。来自其他用户的重复项将被严格拒绝并隐藏。" })}
            </p>
          </div>

          {/* Cụm hành động: Kết nối ví + Đúc cây mới */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            {wallet?.isConnected ? (
              <div className="px-3.5 py-2 rounded-2xl bg-forest-950/80 border border-emerald-500/40 text-xs space-y-0.5 shadow-inner">
                <div className="text-[10px] text-gray-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{tx({ vi: "Ví MetaMask liên kết:", en: "Linked MetaMask wallet:", zh: "已连接 MetaMask 钱包：" })}</span>
                </div>
                <div className="font-mono font-bold text-emerald-300">
                  {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                </div>
              </div>
            ) : (
              <button
                onClick={handleConnectOrSyncWallet}
                disabled={isSyncingWallet}
                className="px-4 py-2.5 rounded-2xl bg-forest-800 hover:bg-forest-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 border border-forest-600 shadow-md cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{isSyncingWallet ? (tx({ vi: "Đang kết nối...", en: "Connecting...", zh: "正在连接..." })) : (tx({ vi: "Kết nối ví MetaMask", en: "Connect MetaMask", zh: "连接 MetaMask 钱包" }))}</span>
              </button>
            )}

            {onNavigateToMint && (
              <button
                onClick={onNavigateToMint}
                className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-forest-950 text-xs font-bold transition flex items-center justify-center gap-2 shadow-lg shadow-amber-900/30 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{tx({ vi: "Đúc Hộ Chiếu Cây Mới", en: "Mint New Unique Plant", zh: "铸造新植物护照" })}</span>
              </button>
            )}
          </div>
        </div>

        {/* Thống kê nhanh */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-forest-800/80">
          <div className="bg-forest-950/60 p-3 rounded-2xl border border-forest-800">
            <span className="text-[11px] text-gray-400 block">{tx({ vi: "Tài Sản NFT Đã Đúc", en: "Verified Passports", zh: "已验证的护照" })}</span>
            <span className="text-xl font-bold font-serif text-amber-300">{passports.length}</span>
          </div>
          <div className="bg-forest-950/60 p-3 rounded-2xl border border-forest-800">
            <span className="text-[11px] text-gray-400 block">{tx({ vi: "Sổ Cái Blockchain", en: "On-chain Ledger", zh: "链上账本" })}</span>
            <span className="text-xs font-semibold text-emerald-300">Sepolia / Base</span>
          </div>
          <div className="bg-forest-950/60 p-3 rounded-2xl border border-forest-800">
            <span className="text-[11px] text-gray-400 block">{tx({ vi: "Chuẩn Smart Contract", en: "Standard", zh: "标准" })}</span>
            <span className="text-xs font-semibold text-white">ERC-721 OpenZeppelin</span>
          </div>
          <div className="bg-forest-950/60 p-3 rounded-2xl border border-forest-800">
            <span className="text-[11px] text-gray-400 block">{tx({ vi: "Chống Trùng Lặp", en: "Anti-Duplication", zh: "防重复" })}</span>
            <span className="text-xs font-semibold text-teal-300">{tx({ vi: "Bật (Active Shield)", en: "Active Shield", zh: "已开启（Active Shield）" })}</span>
          </div>
        </div>

        {/* Breakdown 5 lớp tài sản */}
        <div className="mt-4 pt-3 border-t border-forest-800/40 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-forest-400 text-[11px]">{tx({ vi: "Phân bổ tài sản:", en: "Portfolio breakdown:", zh: "资产明细：" })}</span>
          <span className="px-2.5 py-1 rounded-xl bg-forest-950/80 border border-emerald-500/30 text-emerald-300 font-medium">
            🌱 {classCounts.botanical} {tx({ vi: "Thực vật", en: "Botanical", zh: "植物" })}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-forest-950/80 border border-teal-500/30 text-teal-300 font-medium">
            📐 {classCounts.space_method} {tx({ vi: "Không gian", en: "Space", zh: "空间" })}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-forest-950/80 border border-lime-500/30 text-lime-300 font-medium">
            ♻️ {classCounts.eco_invention} {tx({ vi: "Sáng chế", en: "Eco Invention", zh: "生态发明" })}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-forest-950/80 border border-amber-500/30 text-amber-300 font-medium">
            🍵 {classCounts.culinary_recipe} {tx({ vi: "Bí phương", en: "Recipe", zh: "配方" })}
          </span>
          <span className="px-2.5 py-1 rounded-xl bg-forest-950/80 border border-emerald-400/30 text-emerald-200 font-medium">
            🌲 {classCounts.geo_forest_10000m2} {tx({ vi: "Lô Rừng", en: "Forest Lots", zh: "林地批次" })} ({classCounts.forestAreaM2.toLocaleString('vi-VN')} m² ~ {(classCounts.forestAreaM2 / 10000).toLocaleString('vi-VN')} ha)
          </span>
        </div>
      </div>

      {/* 2. Banner Quy Tắc Độc Bản Tuyệt Đối (Exclusivity Rule) */}
      <div className="p-4 rounded-2xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 flex items-start gap-3">
        <AlertOctagon className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 dark:text-amber-200/90 space-y-1">
          <span className="font-bold block text-sm">
            {tx({ vi: "Luật Độc Bản trong thế giới Yêu Trồng Cây:", en: "Exclusivity Shield Activated", zh: "YeuTrongCay 世界中的独占规则：" })}
          </span>
          <p>
            {tx({ vi: "Trong thế giới yeutrongcay.com, mỗi giống cây trồng và mã định danh hình ảnh chỉ có DUY NHẤT một Hộ Chiếu Số gốc. Nếu người khác cố tình đúc lại, hệ thống sẽ tự động gắn cờ Trùng Lặp và KHÔNG CHO HIỂN THỊ trong hồ sơ cá nhân. Riêng các Lô Rừng Sinh Thái (10.000 m²/lô) được bảo tồn theo tọa độ GPS thực địa.", en: "In the world of yeutrongcay.com, each plant variety or cryptographic image fingerprint can only have ONE true master passport. For Geo Forest NFTs, each lot corresponds to 10,000 m² (1 ha) preserved via GPS check-in.", zh: "在 yeutrongcay.com 的世界中，每个植物品种或加密图像指纹只能有一个真正的母版护照。对于地理森林 NFT，每个批次对应通过 GPS 签到保护的 10,000 平方米（1 公顷）。" })}
          </p>
        </div>
      </div>

      {/* Bộ Lọc 5 Lớp Tài Sản (Filter Tabs) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none">
        <button
          onClick={() => setSelectedClassTab('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'all'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          {tx({ vi: "Tất cả", en: "All", zh: "全部" })} ({passports.length})
        </button>
        <button
          onClick={() => setSelectedClassTab('botanical')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'botanical'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          🌱 {tx({ vi: "Thực Vật", en: "Botanical", zh: "植物" })} ({classCounts.botanical})
        </button>
        <button
          onClick={() => setSelectedClassTab('space_method')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'space_method'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          📐 {tx({ vi: "Không Gian", en: "Space", zh: "空间" })} ({classCounts.space_method})
        </button>
        <button
          onClick={() => setSelectedClassTab('eco_invention')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'eco_invention'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          ♻️ {tx({ vi: "Sáng Chế", en: "Eco Invention", zh: "生态发明" })} ({classCounts.eco_invention})
        </button>
        <button
          onClick={() => setSelectedClassTab('culinary_recipe')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'culinary_recipe'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          🍵 {tx({ vi: "Bí Phương", en: "Recipe", zh: "配方" })} ({classCounts.culinary_recipe})
        </button>
        <button
          onClick={() => setSelectedClassTab('geo_forest_10000m2')}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
            selectedClassTab === 'geo_forest_10000m2'
              ? 'bg-forest-900 text-white dark:bg-amber-500 dark:text-forest-950 shadow'
              : 'bg-white dark:bg-charcoal-800 text-forest-700 dark:text-forest-300 hover:bg-forest-50 dark:hover:bg-charcoal-700 border border-forest-100 dark:border-forest-800'
          }`}
        >
          🌲 {tx({ vi: "Lô Rừng", en: "Forest Lots", zh: "林地批次" })} ({classCounts.geo_forest_10000m2})
        </button>
      </div>

      {/* 3. Danh Sách Thẻ Hộ Chiếu Cây (Card Grid) */}
      {filteredPassports.length === 0 ? (
        <div className="bg-white dark:bg-charcoal-800 rounded-3xl p-10 border border-forest-100 dark:border-forest-800 text-center space-y-4 shadow-sm">
          <div className="w-16 h-16 rounded-3xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-base font-bold text-forest-900 dark:text-cream-100">
              {selectedClassTab === 'all'
                ? (tx({ vi: "Chưa có Hộ Chiếu Cây nào trong bộ sưu tập", en: "No Plant Passports Minted Yet", zh: "尚未铸造植物护照" }))
                : (tx({ vi: "Chưa có tài sản nào thuộc nhóm này", en: "No NFT items in this category", zh: "此类别中没有 NFT 项目" }))}
            </h3>
            <p className="text-xs text-forest-600 dark:text-forest-400">
              {tx({ vi: "Hãy dùng ví MetaMask đúc Hộ Chiếu đầu tiên trên mạng thử nghiệm (0đ tiền thật) để ghi nhận quyền sở hữu độc bản của bạn.", en: "Mint your first passport with your MetaMask wallet on testnet ($0 gas) to establish your botanical ownership.", zh: "使用测试网上的 MetaMask 钱包铸造您的第一个护照（¥0 Gas费），以建立您的植物所有权。" })}
            </p>
          </div>
          {onNavigateToMint && (
            <button
              onClick={onNavigateToMint}
              className="px-5 py-2.5 rounded-2xl bg-forest-900 dark:bg-forest-700 hover:bg-forest-950 text-white text-xs font-bold transition inline-flex items-center gap-2 shadow-md cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>{tx({ vi: "Đến Vườn Ươm Đúc Hộ Chiếu (Miễn phí)", en: "Go to Minting Sandbox", zh: "前往铸造沙盒" })}</span>
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPassports.map((item) => {
            const nftClass = item.nft_class || inferNftClassFromPassport(item);
            const classConfig = getNftClassConfig(nftClass);
            const stageLabel = classConfig.evolutionStages[(item.evolution_stage || 1) - 1] || 'Giai đoạn 1';

            const blockscoutUrl = item.network.includes('Base')
              ? `https://base-sepolia.blockscout.com/token/${item.contract_address}/instance/${item.token_id}`
              : `https://eth-sepolia.blockscout.com/token/${item.contract_address}/instance/${item.token_id}`;

            const etherscanUrl = item.network.includes('Base')
              ? `https://sepolia.basescan.org/tx/${item.transaction_hash}`
              : `https://sepolia.etherscan.io/tx/${item.transaction_hash}`;

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-charcoal-900 rounded-3xl border border-forest-100 dark:border-forest-800 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Phần hình ảnh cây thực tế */}
                <div className="relative aspect-4/3 w-full bg-forest-950 overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.plant_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Badge Token ID & Status */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-xl bg-forest-950/85 backdrop-blur-md text-amber-300 font-mono font-bold text-xs border border-amber-500/40 shadow-sm flex items-center gap-1">
                      <span>{classConfig.icon}</span>
                      <span>#{item.token_id}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-xl bg-emerald-950/85 backdrop-blur-md text-emerald-300 font-semibold text-[10px] border border-emerald-500/40 shadow-sm flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>{nftClass === 'geo_forest_10000m2' ? `Lô Rừng #${item.lot_number || item.token_id}` : (tx({ vi: "Độc Bản Gốc", en: "Master Original", zh: "原创母版" }))}</span>
                    </span>
                  </div>

                  {/* Badge Sổ Cái Mạng */}
                  <div className="absolute bottom-3 right-3">
                    <span className="px-2.5 py-1 rounded-xl bg-forest-950/90 backdrop-blur-md text-white font-medium text-[10px] border border-forest-700 shadow-sm">
                      {item.network}
                    </span>
                  </div>
                </div>

                {/* Nội dung chi tiết */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 pb-0.5">
                        <span>{classConfig.icon}</span>
                        <span>{classConfig.name}</span>
                      </div>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-forest-900 dark:text-cream-100 line-clamp-1">
                        {item.plant_name}
                      </h4>
                      <p className="text-xs italic text-forest-500 dark:text-forest-400">
                        {item.scientific_name}
                      </p>
                    </div>

                    {/* Tiến trình sinh trưởng / phát triển theo lớp NFT */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-gray-500 dark:text-gray-400 font-medium">{tx({ vi: `Tiến trình ${classConfig.shortName}:`, en: `${classConfig.shortName} progress:`, zh: `${classConfig.shortName} 进度：` })}</span>
                        <span className="font-bold text-amber-600 dark:text-amber-400">
                          {item.evolution_stage}/3 - {stageLabel}
                        </span>
                      </div>
                      <div className="w-full bg-forest-100 dark:bg-charcoal-700 h-2 rounded-full overflow-hidden flex gap-0.5">
                        <div className={`h-full flex-1 rounded-full ${item.evolution_stage >= 1 ? 'bg-emerald-500' : 'bg-transparent'}`} />
                        <div className={`h-full flex-1 rounded-full ${item.evolution_stage >= 2 ? 'bg-teal-500' : 'bg-transparent'}`} />
                        <div className={`h-full flex-1 rounded-full ${item.evolution_stage >= 3 ? 'bg-amber-500' : 'bg-transparent'}`} />
                      </div>
                      {nftClass === 'geo_forest_10000m2' && (
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono flex items-center gap-1 pt-0.5">
                          <span>{tx({ vi: "🌲 10.000 m² (1 ha) bảo tồn sinh thái", en: "🌲 10,000 m² (1 ha) conservation lot", zh: "🌲 10,000 m²（1公顷）生态保护地块" })}</span>
                        </div>
                      )}
                    </div>

                    {/* Bằng chứng mật mã học SHA-256 */}
                    <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-charcoal-800/80 border border-forest-100 dark:border-forest-700/60 text-[11px] space-y-1">
                      <div className="flex items-center justify-between text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1 font-mono">
                          <Layers className="w-3 h-3 text-emerald-500" />
                          <span>{tx({ vi: "Mã SHA-256 Ảnh Cây:", en: "Image SHA-256 Hash:", zh: "植物图片 SHA-256：" })}</span>
                        </span>
                        <button
                          onClick={() => handleCopySha(item.image_sha256)}
                          className="hover:text-forest-900 dark:hover:text-white transition flex items-center gap-1 cursor-pointer"
                          title={tx({ vi: "Sao chép mã SHA-256", en: "Copy SHA-256 hash", zh: "复制 SHA-256 哈希" })}
                        >
                          {copiedSha === item.image_sha256 ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                      <div className="font-mono text-forest-700 dark:text-cream-200 truncate">
                        {item.image_sha256}
                      </div>
                    </div>
                  </div>

                  {/* Các nút liên kết & Xem ảnh trực tiếp */}
                  <div className="pt-2 border-t border-forest-100 dark:border-forest-800/80 space-y-2">
                    {/* NÚT QUAN TRỌNG: XEM TRỰC TIẾP TRÊN BLOCKSCOUT */}
                    <a
                      href={blockscoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
                      title="Xem trực tiếp hình ảnh, metadata và thuộc tính cây trên Blockscout Explorer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{tx({ vi: "Xem Ảnh & Metadata Trên Blockscout", en: "View Live on Blockscout", zh: "在 Blockscout 上实时查看" })}</span>
                      <ExternalLink className="w-3 h-3 ml-0.5 opacity-80" />
                    </a>

                    <div className="flex items-center gap-2">
                      <a
                        href={etherscanUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-1.5 px-2.5 rounded-xl bg-forest-100 dark:bg-charcoal-800 hover:bg-forest-200 dark:hover:bg-charcoal-700 text-forest-800 dark:text-forest-200 text-[11px] font-medium transition flex items-center justify-center gap-1 border border-forest-200 dark:border-forest-700"
                      >
                        <span>Etherscan</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>

                      <button
                        onClick={() => setSelectedPassport(item)}
                        className="flex-1 py-1.5 px-2.5 rounded-xl bg-forest-100 dark:bg-charcoal-800 hover:bg-forest-200 dark:hover:bg-charcoal-700 text-forest-800 dark:text-forest-200 text-[11px] font-medium transition flex items-center justify-center gap-1 border border-forest-200 dark:border-forest-700 cursor-pointer"
                      >
                        <Printer className="w-2.5 h-2.5" />
                        <span>{tx({ vi: "Chứng Nhận", en: "Tag Card", zh: "标签卡" })}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Xem Chi Tiết Thẻ Cây & In Hộ Chiếu */}
      {selectedPassport && (() => {
        const selClass = selectedPassport.nft_class || inferNftClassFromPassport(selectedPassport);
        const selConfig = getNftClassConfig(selClass);
        const selStageLabel = selConfig.evolutionStages[(selectedPassport.evolution_stage || 1) - 1] || 'Giai đoạn 1';

        return (
          <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-md w-full p-6 border border-amber-500/40 shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-3 border-b border-forest-100 dark:border-forest-800">
                <span className="font-bold text-sm text-forest-900 dark:text-white flex items-center gap-1.5">
                  <span>{selConfig.icon}</span>
                  <span>{selConfig.certificateTitle} #{selectedPassport.token_id}</span>
                </span>
                <button
                  onClick={() => setSelectedPassport(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xs font-bold"
                >
                  ✕ Đóng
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
                    {selConfig.name}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-forest-900 dark:text-cream-100">
                    {selectedPassport.plant_name}
                  </h4>
                  <p className="text-xs italic text-forest-600 dark:text-forest-400">
                    {selectedPassport.scientific_name}
                  </p>
                </div>
              </div>

              <div className="bg-forest-50 dark:bg-charcoal-800 p-3 rounded-2xl text-xs space-y-1 font-mono text-gray-600 dark:text-gray-300">
                <div>Chủ nhân: <span className="text-emerald-500">{selectedPassport.creator_username ? `@${selectedPassport.creator_username}` : selectedPassport.owner_address}</span></div>
                <div>Sổ cái: <span className="text-amber-500">{selectedPassport.network}</span></div>
                <div>Tiến trình: <span className="text-teal-400">{selectedPassport.evolution_stage}/3 ({selStageLabel})</span></div>
                {selClass === 'geo_forest_10000m2' && (
                  <div>Quy mô: <span className="text-emerald-400 font-bold">10.000 m² (1 ha) • Lô #{selectedPassport.lot_number || selectedPassport.token_id}</span></div>
                )}
                <div className="truncate">SHA-256: {selectedPassport.image_sha256}</div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-2 rounded-xl bg-forest-900 hover:bg-forest-950 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{tx({ vi: "In Chứng Nhận Số", en: "Print Certificate", zh: "打印证书" })}</span>
                </button>
                <button
                  onClick={() => setSelectedPassport(null)}
                  className="py-2 px-4 rounded-xl bg-gray-200 dark:bg-charcoal-700 text-gray-800 dark:text-gray-200 text-xs font-bold transition cursor-pointer"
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
