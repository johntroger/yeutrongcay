import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useWallet } from '../context/WalletContext.tsx';
import { useKarma } from '../context/KarmaContext.tsx';
import { web3WalletService } from '../services/web3WalletService.ts';
import { awardKarmaPoints } from '../services/karmaService.ts';
import { getUserInventory, saveUserInventory } from '../services/gardenGameService.ts';
import {
  plantPassportRegistryService,
  type RegisteredPlantPassport
} from '../services/plantPassportRegistryService.ts';
import {
  web3SandboxStoreService,
  type Web3StudioPersistedState
} from '../services/web3SandboxStoreService.ts';
import { BurnPassportModal } from './BurnPassportModal.tsx';
import {
  Web3LearnTab,
  Web3FaucetTab,
  Web3MintStudioTab,
  Web3EscrowTab,
  Web3DeFiTab
} from './web3';
import {
  Web3StudioHeader,
  Web3ActivityDrawer,
  Web3VerifyExplorerTab,
  WEB3_TAB_PATHS,
  type Web3StudioTabId
} from '../features/web3';
import type { Web3TestnetPassport } from '../types/index.ts';
import type { Web3MissionId } from '../engines/web3/web3SandboxEngine.ts';
import { BrandHeart } from './brand/BrandHeart.tsx';
import { tx } from '../utils/localeUtils.ts';

const VALID_STUDIO_TABS: Web3StudioTabId[] = ['learn', 'faucet', 'mint', 'verify', 'escrow', 'defi'];

interface Web3SandboxSectionProps {
  initialTab?: Web3StudioTabId;
}

export const Web3SandboxSection: React.FC<Web3SandboxSectionProps> = ({
  initialTab = 'learn'
}) => {
  const { isEn } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const mintSlugParam = searchParams.get('mint');
  const tokenParam = searchParams.get('token');
  const tabParam = searchParams.get('tab') as Web3StudioTabId | null;

  const {
    wallet,
    setWallet,
    isConnecting,
    walletError,
    setWalletError,
    connectWallet: handleConnectWallet,
    disconnectWallet: handleDisconnect,
    switchNetwork: handleSwitchNetwork,
    switchToSpecificNetwork: handleSwitchToSpecificNetwork,
    refreshBalance: handleRefreshBalance,
    hasInstalledWallet
  } = useWallet();

  const { karmaState, rewardNotice, setRewardNotice } = useKarma();
  const [copied, setCopied] = useState(false);

  const [activeTab, setActiveTab] = useState<Web3StudioTabId>(() => {
    if (tabParam && VALID_STUDIO_TABS.includes(tabParam)) return tabParam;
    if (mintSlugParam) return 'mint';
    if (tokenParam) return 'verify';
    return initialTab;
  });

  useEffect(() => {
    if (tabParam && VALID_STUDIO_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    } else if (mintSlugParam) {
      setActiveTab('mint');
    } else if (tokenParam) {
      setActiveTab('verify');
    } else {
      setActiveTab(initialTab);
    }
  }, [initialTab, tabParam, mintSlugParam, tokenParam]);

  const handleTabChange = (nextTab: Web3StudioTabId, extraParams?: Record<string, string>) => {
    setActiveTab(nextTab);
    const nextParams = new URLSearchParams();
    if (nextTab === 'mint' && mintSlugParam) {
      nextParams.set('mint', mintSlugParam);
    }
    if (extraParams) {
      Object.entries(extraParams).forEach(([k, v]) => {
        if (v) nextParams.set(k, v);
      });
    }
    const qs = nextParams.toString();
    navigate(`${WEB3_TAB_PATHS[nextTab]}${qs ? `?${qs}` : ''}`);
  };

  // Persistent Studio Store (Missions, Quiz, Activity Ledger, Sandbox DAO votes)
  const [studioState, setStudioState] = useState<Web3StudioPersistedState>(() =>
    web3SandboxStoreService.getState()
  );
  const [isActivityDrawerOpen, setIsActivityDrawerOpen] = useState(false);

  useEffect(() => {
    const syncStudio = () => setStudioState(web3SandboxStoreService.getState());
    window.addEventListener('ytc_web3_studio_updated', syncStudio);
    return () => window.removeEventListener('ytc_web3_studio_updated', syncStudio);
  }, []);

  const handleMarkMission = useCallback((id: Web3MissionId) => {
    const updated = web3SandboxStoreService.markMissionCompleted(id);
    setStudioState(updated);
  }, []);

  // Registry Count & Owned Passports
  const [registryCount, setRegistryCount] = useState<number>(() =>
    plantPassportRegistryService.getAllVerifiedOriginals().length
  );
  const [ownedPassports, setOwnedPassports] = useState<RegisteredPlantPassport[]>([]);

  const loadOwnedPassports = useCallback(() => {
    setRegistryCount(plantPassportRegistryService.getAllVerifiedOriginals().length);
    if (wallet?.address) {
      setOwnedPassports(plantPassportRegistryService.getUserVerifiedGallery(wallet.address));
    } else {
      setOwnedPassports([]);
    }
  }, [wallet?.address]);

  useEffect(() => {
    loadOwnedPassports();
    plantPassportRegistryService.syncWithCloud().then(() => loadOwnedPassports()).catch(() => {});
    const handleUpdate = () => loadOwnedPassports();
    window.addEventListener('ytc_passport_registry_updated', handleUpdate);
    window.addEventListener('ytc_passport_transferred', handleUpdate);
    window.addEventListener('ytc_passport_burned', handleUpdate);
    return () => {
      window.removeEventListener('ytc_passport_registry_updated', handleUpdate);
      window.removeEventListener('ytc_passport_transferred', handleUpdate);
      window.removeEventListener('ytc_passport_burned', handleUpdate);
    };
  }, [loadOwnedPassports]);

  // Burn-to-Reincarnate Modal
  const [isBurnModalOpen, setIsBurnModalOpen] = useState(false);
  const [passportToBurn, setPassportToBurn] = useState<RegisteredPlantPassport | null>(null);
  const [reincarnationNotice, setReincarnationNotice] = useState<string | null>(null);

  const handleOpenBurnModal = (passport: Web3TestnetPassport | RegisteredPlantPassport) => {
    const allRegs = plantPassportRegistryService.getAllRegistrations();
    const cleanId = passport.token_id.replace('#', '').trim();
    const found = allRegs.find((p) => p.token_id === cleanId || p.plant_name === passport.plant_name);

    const target: RegisteredPlantPassport = found || {
      id: `passport-${cleanId}`,
      token_id: cleanId,
      plant_name: passport.plant_name,
      scientific_name: passport.scientific_name,
      plant_key: '',
      image_url: passport.image_url,
      image_sha256: passport.image_sha256,
      owner_address: passport.owner_address,
      creator_wallet: passport.owner_address,
      network: passport.network,
      evolution_stage: passport.evolution_stage as 1 | 2 | 3,
      transaction_hash: passport.transaction_hash,
      contract_address: passport.contract_address || '',
      minted_at: passport.minted_at,
      is_onchain: !!passport.is_onchain,
      status: 'ACTIVE_ORIGINAL'
    };

    setPassportToBurn(target);
    setIsBurnModalOpen(true);
  };

  const handleBurnSuccess = (burnedPassport: RegisteredPlantPassport, txHash: string) => {
    setIsBurnModalOpen(false);
    setPassportToBurn(null);
    loadOwnedPassports();
    handleTabChange('mint');
    web3SandboxStoreService.appendTxRecord({
      hash: txHash,
      type: 'burn',
      mode: 'onchain',
      titleVi: `Hóa vàng Hộ Chiếu #${burnedPassport.token_id} (${burnedPassport.plant_name})`,
      titleEn: `Burned Passport #${burnedPassport.token_id} (${burnedPassport.plant_name})`,
      chainIdOrNetwork: burnedPassport.network || wallet?.chainId || 'Sepolia'
    });
    setReincarnationNotice(
      isEn
        ? `Passport #${burnedPassport.token_id} was burned on-chain (Tx: ${txHash.slice(0, 10)}...)! 24h exclusive re-mint window is active.`
        : `Hộ Chiếu #${burnedPassport.token_id} đã hóa vàng on-chain (Tx: ${txHash.slice(0, 10)}...)! Khóa độc bản được ưu tiên riêng cho ví bạn trong 24 giờ.`
    );
    window.dispatchEvent(
      new CustomEvent('ytc_passport_reincarnate_ready', {
        detail: {
          plantName: burnedPassport.plant_name,
          scientificName: burnedPassport.scientific_name,
          tokenId: burnedPassport.token_id,
          txHash
        }
      })
    );
  };

  // DeFi & Staking State
  const [availableSeeds, setAvailableSeeds] = useState<number>(() => getUserInventory().seeds || 0);
  const [stakeAmount, setStakeAmount] = useState<number>(() => {
    const seeds = getUserInventory().seeds || 0;
    return seeds > 0 ? Math.min(10, seeds) : 10;
  });

  useEffect(() => {
    if (activeTab === 'defi') {
      setAvailableSeeds(getUserInventory().seeds || 0);
    }
  }, [activeTab]);

  useEffect(() => {
    const handleInv = () => setAvailableSeeds(getUserInventory().seeds || 0);
    window.addEventListener('ytc_inventory_updated', handleInv);
    return () => window.removeEventListener('ytc_inventory_updated', handleInv);
  }, []);

  const [stakedBalance, setStakedBalance] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_testnet_staked_seeds');
    return saved ? Number(saved) : 100;
  });
  const [accumulatedYield, setAccumulatedYield] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_testnet_yield');
    return saved ? Number(saved) : 2.5;
  });
  const [lastYieldTime, setLastYieldTime] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_defi_last_yield_time');
    return saved ? Number(saved) : Date.now() - 35 * 60 * 1000;
  });
  const [accruedSeeds, setAccruedSeeds] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_defi_accrued_seeds');
    return saved ? Number(saved) : 1.5;
  });
  const [accruedFert, setAccruedFert] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_defi_accrued_fert');
    return saved ? Number(saved) : 2.5;
  });
  const [liveYieldSeeds, setLiveYieldSeeds] = useState<number>(1.5);
  const [liveYieldFertilizer, setLiveYieldFertilizer] = useState<number>(2.5);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const elapsedSec = Math.max(0, (now - lastYieldTime) / 1000);
      if (stakedBalance > 0) {
        const seedRate = (stakedBalance / 100) * 0.0005;
        const fertRate = (stakedBalance / 100) * 0.0003;
        const pendingS = accruedSeeds + elapsedSec * seedRate;
        const pendingF = accruedFert + elapsedSec * fertRate;
        setLiveYieldSeeds(pendingS);
        setLiveYieldFertilizer(pendingF);
        setAccumulatedYield(pendingF);
      } else {
        setLiveYieldSeeds(accruedSeeds);
        setLiveYieldFertilizer(accruedFert);
        setAccumulatedYield(accruedFert);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [stakedBalance, lastYieldTime, accruedSeeds, accruedFert]);

  const [isStakingRunning, setIsStakingRunning] = useState(false);
  const [stakingNotice, setStakingNotice] = useState<string | null>(null);
  const [daoVoteChoice, setDaoVoteChoice] = useState<'yes' | 'no' | null>(() => {
    return (localStorage.getItem('ytc_testnet_dao_voted') as 'yes' | 'no') || null;
  });
  const [daoYesCount, setDaoYesCount] = useState<number>(142);
  const [daoNoCount, setDaoNoCount] = useState<number>(18);
  const [carbonOffsetCount, setCarbonOffsetCount] = useState<number>(() => {
    const saved = localStorage.getItem('ytc_carbon_offset_count');
    return saved ? Number(saved) : 0;
  });
  const [isCarbonRetiring, setIsCarbonRetiring] = useState(false);
  const [isDaoVoting, setIsDaoVoting] = useState(false);
  const [latestDeFiTx, setLatestDeFiTx] = useState<{
    hash: string;
    type: 'stake' | 'claim' | 'carbon' | 'vote';
    title: string;
    chainId: string;
    timestamp: string;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('ytc_latest_defi_tx');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [hasClaimedFaucetReward, setHasClaimedFaucetReward] = useState(false);

  const handleCopyAddress = () => {
    if (wallet?.address) {
      navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      handleMarkMission('faucet');

      if (!hasClaimedFaucetReward) {
        awardKarmaPoints(
          10,
          'Khám phá vòi Faucet lấy crypto thử nghiệm (0đ Gas Testnet)',
          'Claimed for exploring Testnet Faucets (0đ Gas Testnet)',
          { isTestnet: true, isEn }
        );
        setHasClaimedFaucetReward(true);
        setRewardNotice({
          points: 10,
          title: tx({ vi: "Thưởng Khám Phá Faucet Testnet (+10 Trái Tim ❤️)", en: "Testnet Explorer Reward (+10 Hearts ❤️)", zh: "Testnet 探索奖励 (+10 园艺爱心值 ❤️)" }),
          desc: tx({ vi: "Bạn đã sao chép địa chỉ ví công khai để nhận coin Testnet 0đ từ vòi Faucet!", en: "You copied your public address to claim free Testnet gas from faucets!", zh: "您已复制公钥地址以从水龙头领取免费的 Testnet 燃气费！" })
        });
      }
    }
  };

  // DeFi Action 1: Stake Seeds (On-chain or Sandbox Practice)
  const handleStakeSeeds = async (sandboxMode = false) => {
    if (stakeAmount <= 0) return;
    setWalletError(null);

    if (sandboxMode) {
      const fakeHash = `sandbox-stake-${Date.now().toString(16)}`;
      const now = Date.now();
      const elapsedSec = Math.max(0, (now - lastYieldTime) / 1000);
      const newAccruedS = accruedSeeds + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0005 * elapsedSec : 0);
      const newAccruedF = accruedFert + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0003 * elapsedSec : 0);
      setAccruedSeeds(newAccruedS);
      setAccruedFert(newAccruedF);
      setLastYieldTime(now);
      const nextStaked = stakedBalance + stakeAmount;
      setStakedBalance(nextStaked);
      localStorage.setItem('ytc_testnet_staked_seeds', String(nextStaked));
      localStorage.setItem('ytc_defi_accrued_seeds', newAccruedS.toString());
      localStorage.setItem('ytc_defi_accrued_fert', newAccruedF.toString());
      localStorage.setItem('ytc_defi_last_yield_time', now.toString());

      web3SandboxStoreService.appendTxRecord({
        hash: fakeHash,
        type: 'stake',
        mode: 'sandbox',
        titleVi: `Thử gửi Staking ${stakeAmount} hạt giống (Sandbox)`,
        titleEn: `Simulated Staking ${stakeAmount} seeds (Sandbox)`,
        chainIdOrNetwork: 'Sandbox'
      });
      handleMarkMission('defi');
      setStakingNotice(
        isEn
          ? `Sandbox Simulation: Staked ${stakeAmount} practice seeds into the Vault!`
          : `Thực Hành Sandbox: Đã giả lập gửi ${stakeAmount} hạt giống vào Kho Staking!`
      );
      return;
    }

    const currentInventory = getUserInventory();
    const currentSeeds = currentInventory.seeds || 0;

    if (currentSeeds <= 0) {
      setWalletError(
        tx({ vi: "Bạn chưa có hạt giống nào trong Túi đồ! Hãy thu hoạch ở \"Vườn Của Tôi\" hoặc chuyển sang Thực Hành Không Cần Ví.", en: "You have 0 seeds in your garden backpack! Harvest plants in \"My Garden\" or switch to Sandbox Practice.", zh: "您的花园背包中没有种子！请在“我的花园”中收获植物或切换到沙盒练习。" })
      );
      return;
    }

    if (stakeAmount > currentSeeds) {
      setWalletError(
        isEn
          ? `Insufficient seeds! You only have ${currentSeeds} seeds in backpack.`
          : `Không đủ hạt giống! Túi đồ hiện có ${currentSeeds} hạt.`
      );
      return;
    }

    if (!wallet || !wallet.isConnected) {
      setWalletError(
        tx({ vi: "Vui lòng kết nối ví Web3 để gửi Staking on-chain hoặc chọn Thực Hành Không Cần Ví!", en: "Please connect your Web3 wallet for On-Chain Staking or switch to Practice Sandbox mode.", zh: "请连接您的 Web3 钱包进行链上质押或切换到练习沙盒模式。" })
      );
      return;
    }

    if (wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      setWalletError(
        tx({ vi: "Vì an toàn tài sản, vui lòng chuyển ví sang mạng Testnet được hỗ trợ!", en: "Please switch your wallet to a supported Testnet!", zh: "请将您的钱包切换到受支持的 Testnet！" })
      );
      return;
    }

    setIsStakingRunning(true);
    setStakingNotice(null);

    try {
      const realTxHash = await web3WalletService.stakeSeedsOnChain(
        stakeAmount,
        wallet.address as `0x${string}`,
        wallet.chainId
      );

      currentInventory.seeds = Math.max(0, currentSeeds - stakeAmount);
      saveUserInventory(currentInventory);
      setAvailableSeeds(currentInventory.seeds);

      const now = Date.now();
      const elapsedSec = Math.max(0, (now - lastYieldTime) / 1000);
      const newAccruedS = accruedSeeds + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0005 * elapsedSec : 0);
      const newAccruedF = accruedFert + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0003 * elapsedSec : 0);
      setAccruedSeeds(newAccruedS);
      setAccruedFert(newAccruedF);
      setLastYieldTime(now);
      localStorage.setItem('ytc_defi_accrued_seeds', newAccruedS.toString());
      localStorage.setItem('ytc_defi_accrued_fert', newAccruedF.toString());
      localStorage.setItem('ytc_defi_last_yield_time', now.toString());

      const nextStaked = stakedBalance + stakeAmount;
      setStakedBalance(nextStaked);
      localStorage.setItem('ytc_testnet_staked_seeds', String(nextStaked));

      const txRecord = {
        hash: realTxHash,
        type: 'stake' as const,
        title: isEn ? `Staked ${stakeAmount} Heirloom Seeds` : `Đã gửi ${stakeAmount} Hạt Giống Bản Địa`,
        chainId: wallet.chainId,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      };
      setLatestDeFiTx(txRecord);
      localStorage.setItem('ytc_latest_defi_tx', JSON.stringify(txRecord));

      web3SandboxStoreService.appendTxRecord({
        hash: realTxHash,
        type: 'stake',
        mode: 'onchain',
        titleVi: `Gửi Staking ${stakeAmount} hạt giống On-chain`,
        titleEn: `Staked ${stakeAmount} seeds On-chain`,
        chainIdOrNetwork: wallet.networkName
      });
      handleMarkMission('defi');

      setStakingNotice(
        isEn
          ? `Successfully staked ${stakeAmount} Seeds on-chain! Tx: ${realTxHash.slice(0, 10)}...`
          : `Đã gửi thành công ${stakeAmount} hạt giống vào Staking Vault on-chain! Tx: ${realTxHash.slice(0, 10)}...`
      );

      awardKarmaPoints(
        20,
        `Gửi Staking ${stakeAmount} hạt giống On-chain trên ${wallet.networkName}`,
        `Staked ${stakeAmount} seeds on-chain on ${wallet.networkName}`,
        { isTestnet: true, isEn, txHash: realTxHash }
      );
    } catch (err: unknown) {
      const e = err as { message?: string };
      setWalletError(e.message || (tx({ vi: "Giao dịch Staking on-chain bị từ chối hoặc thất bại", en: "On-chain Staking failed", zh: "链上质押失败" })));
    } finally {
      setIsStakingRunning(false);
    }
  };

  // DeFi Action 2: Unstake Seeds
  const handleUnstakeSeeds = async (unstakeCount?: number, sandboxMode = false) => {
    const toUnstake =
      typeof unstakeCount === 'number' && unstakeCount > 0
        ? Math.min(unstakeCount, stakedBalance)
        : stakedBalance;
    if (toUnstake <= 0 || toUnstake > stakedBalance) return;
    setWalletError(null);

    if (sandboxMode) {
      const nextStaked = Math.max(0, stakedBalance - toUnstake);
      setStakedBalance(nextStaked);
      localStorage.setItem('ytc_testnet_staked_seeds', String(nextStaked));
      web3SandboxStoreService.appendTxRecord({
        hash: `sandbox-unstake-${Date.now().toString(16)}`,
        type: 'unstake',
        mode: 'sandbox',
        titleVi: `Thử rút gốc ${toUnstake} hạt giống (Sandbox)`,
        titleEn: `Simulated Unstake ${toUnstake} seeds (Sandbox)`,
        chainIdOrNetwork: 'Sandbox'
      });
      setStakingNotice(
        isEn
          ? `Sandbox Simulation: Unstaked ${toUnstake} practice seeds.`
          : `Thực Hành Sandbox: Đã rút gốc ${toUnstake} hạt giống thử nghiệm.`
      );
      return;
    }

    if (!wallet || !wallet.isConnected || wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      setWalletError(tx({ vi: "Vui lòng kết nối ví ở mạng Testnet được hỗ trợ!", en: "Please connect a wallet on a supported Testnet!", zh: "请在受支持的 Testnet 上连接钱包！" }));
      return;
    }

    setIsStakingRunning(true);
    try {
      const realTxHash = await web3WalletService.unstakeSeedsOnChain(
        toUnstake,
        wallet.address as `0x${string}`,
        wallet.chainId
      );

      const now = Date.now();
      const elapsedSec = Math.max(0, (now - lastYieldTime) / 1000);
      const newAccruedS = accruedSeeds + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0005 * elapsedSec : 0);
      const newAccruedF = accruedFert + (stakedBalance > 0 ? (stakedBalance / 100) * 0.0003 * elapsedSec : 0);
      setAccruedSeeds(newAccruedS);
      setAccruedFert(newAccruedF);
      setLastYieldTime(now);
      const newStaked = Math.max(0, stakedBalance - toUnstake);
      setStakedBalance(newStaked);
      localStorage.setItem('ytc_testnet_staked_seeds', newStaked.toString());

      const currentInventory = getUserInventory();
      currentInventory.seeds = (currentInventory.seeds || 0) + toUnstake;
      saveUserInventory(currentInventory);
      setAvailableSeeds(currentInventory.seeds);

      const txRecord = {
        hash: realTxHash,
        type: 'stake' as const,
        title: isEn ? `Unstaked ${toUnstake} Seeds` : `Rút ${toUnstake} Hạt Giống từ Kho`,
        chainId: wallet.chainId,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      };
      setLatestDeFiTx(txRecord);
      localStorage.setItem('ytc_latest_defi_tx', JSON.stringify(txRecord));

      web3SandboxStoreService.appendTxRecord({
        hash: realTxHash,
        type: 'unstake',
        mode: 'onchain',
        titleVi: `Rút gốc ${toUnstake} hạt giống On-chain`,
        titleEn: `Unstaked ${toUnstake} seeds On-chain`,
        chainIdOrNetwork: wallet.networkName
      });
      setStakingNotice(
        isEn
          ? `Unstaked ${toUnstake} Seeds on-chain! Tx: ${realTxHash.slice(0, 10)}...`
          : `Đã rút on-chain ${toUnstake} Hạt Giống về Túi Đồ! Tx: ${realTxHash.slice(0, 10)}...`
      );
    } catch (err: unknown) {
      const e = err as { message?: string };
      setWalletError(e.message || (tx({ vi: "Giao dịch rút hạt giống bị từ chối", en: "Unstake failed", zh: "取消质押失败" })));
    } finally {
      setIsStakingRunning(false);
    }
  };

  // DeFi Action 3: Claim Yield
  const handleClaimYield = async (sandboxMode = false) => {
    if (liveYieldSeeds <= 0 && liveYieldFertilizer <= 0 && accumulatedYield <= 0) return;
    setWalletError(null);

    const bonusSeeds = Math.max(1, Math.round(liveYieldSeeds));
    const bonusFertilizer = Math.max(1, Math.round(liveYieldFertilizer));

    if (sandboxMode) {
      const now = Date.now();
      setAccruedSeeds(0);
      setAccruedFert(0);
      setLiveYieldSeeds(0);
      setLiveYieldFertilizer(0);
      setAccumulatedYield(0);
      setLastYieldTime(now);
      localStorage.setItem('ytc_defi_accrued_seeds', '0');
      localStorage.setItem('ytc_defi_accrued_fert', '0');
      localStorage.setItem('ytc_defi_last_yield_time', now.toString());
      web3SandboxStoreService.appendTxRecord({
        hash: `sandbox-claim-${Date.now().toString(16)}`,
        type: 'claim',
        mode: 'sandbox',
        titleVi: `Thử rút lãi +${bonusSeeds} Hạt & +${bonusFertilizer} Phân (Sandbox)`,
        titleEn: `Simulated Claim +${bonusSeeds} Seeds & +${bonusFertilizer} Fert (Sandbox)`,
        chainIdOrNetwork: 'Sandbox'
      });
      handleMarkMission('defi');
      setStakingNotice(
        isEn
          ? `Sandbox Simulation: Claimed +${bonusSeeds} Seeds & +${bonusFertilizer} Bio-Fertilizer!`
          : `Thực Hành Sandbox: Đã rút lãi +${bonusSeeds} Hạt & +${bonusFertilizer} Phân Bón!`
      );
      return;
    }

    if (!wallet || !wallet.isConnected || wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      setWalletError(tx({ vi: "Vui lòng kết nối ví ở mạng Testnet được hỗ trợ!", en: "Please connect a wallet on a supported Testnet!", zh: "请在受支持的 Testnet 上连接钱包！" }));
      return;
    }

    setIsStakingRunning(true);
    try {
      const realTxHash = await web3WalletService.claimFertilizerOnChain(
        wallet.address as `0x${string}`,
        wallet.chainId
      );

      const now = Date.now();
      setAccruedSeeds(0);
      setAccruedFert(0);
      setLiveYieldSeeds(0);
      setLiveYieldFertilizer(0);
      setAccumulatedYield(0);
      setLastYieldTime(now);
      localStorage.setItem('ytc_defi_accrued_seeds', '0');
      localStorage.setItem('ytc_defi_accrued_fert', '0');
      localStorage.setItem('ytc_defi_last_yield_time', now.toString());
      localStorage.setItem('ytc_testnet_yield', '0');

      const currentInventory = getUserInventory();
      currentInventory.seeds = (currentInventory.seeds || 0) + bonusSeeds;
      currentInventory.fertilizer = (currentInventory.fertilizer || 0) + bonusFertilizer;
      saveUserInventory(currentInventory);
      setAvailableSeeds(currentInventory.seeds);

      const txRecord = {
        hash: realTxHash,
        type: 'claim' as const,
        title: isEn
          ? `Claimed Yield: +${bonusSeeds} Seeds & +${bonusFertilizer} Fert`
          : `Rút Lãi DeFi: +${bonusSeeds} Hạt & +${bonusFertilizer} Phân Bón`,
        chainId: wallet.chainId,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      };
      setLatestDeFiTx(txRecord);
      localStorage.setItem('ytc_latest_defi_tx', JSON.stringify(txRecord));

      web3SandboxStoreService.appendTxRecord({
        hash: realTxHash,
        type: 'claim',
        mode: 'onchain',
        titleVi: `Rút lãi On-chain: +${bonusSeeds} Hạt & +${bonusFertilizer} Phân`,
        titleEn: `Claimed On-chain: +${bonusSeeds} Seeds & +${bonusFertilizer} Fert`,
        chainIdOrNetwork: wallet.networkName
      });
      handleMarkMission('defi');

      setStakingNotice(
        isEn
          ? `Harvested on-chain yield: +${bonusSeeds} Seeds & +${bonusFertilizer} Fertilizers! Tx: ${realTxHash.slice(0, 10)}...`
          : `Đã rút lãi on-chain: +${bonusSeeds} Hạt Giống & +${bonusFertilizer} Phân Bón! Tx: ${realTxHash.slice(0, 10)}...`
      );
    } catch (err: unknown) {
      const e = err as { message?: string };
      setWalletError(e.message || (tx({ vi: "Giao dịch rút lãi on-chain bị từ chối", en: "Harvest failed", zh: "收获失败" })));
    } finally {
      setIsStakingRunning(false);
    }
  };

  // DeFi Action 4: Carbon Offset
  const handleOffsetCarbonOnChain = async (
    forestLotId: string,
    hectares: number,
    sandboxMode = false
  ) => {
    setWalletError(null);
    const tons = hectares * 15;

    if (sandboxMode) {
      const nextCount = carbonOffsetCount + tons;
      setCarbonOffsetCount(nextCount);
      localStorage.setItem('ytc_carbon_offset_count', String(nextCount));
      web3SandboxStoreService.appendTxRecord({
        hash: `sandbox-carbon-${Date.now().toString(16)}`,
        type: 'carbon',
        mode: 'sandbox',
        titleVi: `Thử bù trừ ${tons} Tấn CO₂ (${forestLotId})`,
        titleEn: `Simulated Carbon Retire ${tons}T CO₂ (${forestLotId})`,
        chainIdOrNetwork: 'Sandbox'
      });
      handleMarkMission('defi');
      setStakingNotice(
        isEn
          ? `Sandbox Simulation: Retired ${tons}T CO₂ estimate for ${forestLotId}.`
          : `Thực Hành Sandbox: Đã mô phỏng bù trừ ${tons} tấn CO₂ cho ${forestLotId}.`
      );
      return;
    }

    if (!wallet || !wallet.isConnected || wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      setWalletError(tx({ vi: "Vui lòng kết nối ví ở mạng Testnet được hỗ trợ!", en: "Please connect a wallet on a supported Testnet!", zh: "请在受支持的 Testnet 上连接钱包！" }));
      return;
    }

    setIsCarbonRetiring(true);
    try {
      const realTxHash = await web3WalletService.offsetCarbonOnChain({
        forestLotId,
        hectares,
        userAddress: wallet.address as `0x${string}`,
        chainId: wallet.chainId
      });

      const nextCount = carbonOffsetCount + tons;
      setCarbonOffsetCount(nextCount);
      localStorage.setItem('ytc_carbon_offset_count', String(nextCount));

      const txRecord = {
        hash: realTxHash,
        type: 'carbon' as const,
        title: isEn ? `Retired ${tons}T CO₂ (${forestLotId})` : `Bù trừ ${tons} Tấn CO₂ (${forestLotId})`,
        chainId: wallet.chainId,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      };
      setLatestDeFiTx(txRecord);
      localStorage.setItem('ytc_latest_defi_tx', JSON.stringify(txRecord));

      web3SandboxStoreService.appendTxRecord({
        hash: realTxHash,
        type: 'carbon',
        mode: 'onchain',
        titleVi: `Bù trừ ${tons} tấn CO₂ On-chain (${forestLotId})`,
        titleEn: `Retired ${tons}T CO₂ On-chain (${forestLotId})`,
        chainIdOrNetwork: wallet.networkName
      });
      handleMarkMission('defi');

      awardKarmaPoints(
        25,
        `Bù trừ ${tons} tấn CO₂ On-chain qua bảo tồn rừng ${forestLotId}`,
        `Retired ${tons} tons CO₂ on-chain via ${forestLotId}`,
        { isTestnet: true, isEn, txHash: realTxHash }
      );
    } catch (err: unknown) {
      const e = err as { message?: string };
      setWalletError(e.message || (tx({ vi: "Giao dịch bù trừ carbon on-chain bị từ chối", en: "Carbon offset failed", zh: "碳抵消失败" })));
    } finally {
      setIsCarbonRetiring(false);
    }
  };

  // DeFi Action 5: DAO Vote
  const handleVoteDao = async (choice: 'yes' | 'no', proposalId = 1, sandboxMode = false) => {
    setWalletError(null);

    if (sandboxMode || proposalId !== 1) {
      if (proposalId === 1) {
        setDaoVoteChoice(choice);
        localStorage.setItem('ytc_testnet_dao_voted', choice);
        if (choice === 'yes') setDaoYesCount((prev) => prev + 1);
        else setDaoNoCount((prev) => prev + 1);
      } else {
        const nextState = web3SandboxStoreService.recordDaoSandboxVote(proposalId, choice);
        setStudioState(nextState);
      }

      web3SandboxStoreService.appendTxRecord({
        hash: `sandbox-vote-p${proposalId}-${Date.now().toString(16)}`,
        type: 'vote',
        mode: 'sandbox',
        titleVi: `Biểu quyết [${choice === 'yes' ? 'ĐỒNG Ý' : 'BÁC BỎ'}] Đề xuất #0${proposalId} (Sandbox)`,
        titleEn: `Voted [${choice.toUpperCase()}] Proposal #0${proposalId} (Sandbox)`,
        chainIdOrNetwork: 'Sandbox'
      });
      handleMarkMission('defi');
      setStakingNotice(
        isEn
          ? `Sandbox Vote recorded for Proposal #0${proposalId}!`
          : `Đã ghi nhận phiếu bầu thử nghiệm cho Đề xuất #0${proposalId}!`
      );
      return;
    }

    if (!wallet || !wallet.isConnected || wallet.isMainnetDanger || !wallet.isCorrectNetwork) {
      setWalletError(tx({ vi: "Vui lòng kết nối ví ở mạng Testnet được hỗ trợ!", en: "Please connect a wallet on a supported Testnet!", zh: "请在受支持的 Testnet 上连接钱包！" }));
      return;
    }

    setIsDaoVoting(true);
    try {
      const realTxHash = await web3WalletService.castDaoVoteOnChain({
        proposalId: 1,
        support: choice === 'yes' ? 1 : 0,
        userAddress: wallet.address as `0x${string}`,
        chainId: wallet.chainId
      });

      setDaoVoteChoice(choice);
      localStorage.setItem('ytc_testnet_dao_voted', choice);
      if (choice === 'yes') setDaoYesCount((prev) => prev + 1);
      else setDaoNoCount((prev) => prev + 1);

      const txRecord = {
        hash: realTxHash,
        type: 'vote' as const,
        title: isEn ? `Cast vote [${choice.toUpperCase()}] on Proposal #1` : `Biểu quyết [${choice === 'yes' ? 'ĐỒNG Ý' : 'BÁC BỎ'}] Đề xuất #1`,
        chainId: wallet.chainId,
        timestamp: new Date().toLocaleTimeString('vi-VN')
      };
      setLatestDeFiTx(txRecord);
      localStorage.setItem('ytc_latest_defi_tx', JSON.stringify(txRecord));

      web3SandboxStoreService.appendTxRecord({
        hash: realTxHash,
        type: 'vote',
        mode: 'onchain',
        titleVi: `Bỏ phiếu DAO On-chain Đề xuất #1 (${choice === 'yes' ? 'ĐỒNG Ý' : 'BÁC BỎ'})`,
        titleEn: `On-chain DAO Vote Proposal #1 (${choice.toUpperCase()})`,
        chainIdOrNetwork: wallet.networkName
      });
      handleMarkMission('defi');

      awardKarmaPoints(
        20,
        `Bỏ phiếu DAO On-chain cho đề xuất bảo tồn ngân hàng hạt giống`,
        `Voted on-chain on Seed Bank conservation proposal #1`,
        { isTestnet: true, isEn, txHash: realTxHash }
      );
    } catch (err: unknown) {
      const e = err as { message?: string };
      setWalletError(e.message || (tx({ vi: "Giao dịch bỏ phiếu DAO bị từ chối", en: "DAO vote failed", zh: "DAO 投票失败" })));
    } finally {
      setIsDaoVoting(false);
    }
  };

  return (
    <section
      id="web3"
      className="py-4 sm:py-6 bg-cream-100 dark:bg-forest-950 text-charcoal-900 dark:text-white relative overflow-hidden flex-1 flex flex-col justify-start transition-colors duration-200"
    >
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8 relative z-10 w-full space-y-5">
        {/* Verdant Clarity Studio Header & 6-Tab Strip */}
        <Web3StudioHeader
          isEn={isEn}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          wallet={wallet}
          isConnecting={isConnecting}
          hasInstalledWallet={hasInstalledWallet}
          copiedAddress={copied}
          onConnectWallet={handleConnectWallet}
          onDisconnectWallet={handleDisconnect}
          onSwitchToSafeTestnet={handleSwitchNetwork}
          onSwitchToSpecificNetwork={handleSwitchToSpecificNetwork}
          onRefreshBalance={handleRefreshBalance}
          onCopyAddress={handleCopyAddress}
          karmaTotal={karmaState.total_karma}
          karmaBadgeIcon={karmaState.badge.icon}
          completedMissions={studioState.completedMissions}
          registryCount={registryCount}
          txCount={studioState.txLedger.length}
          onOpenActivityDrawer={() => setIsActivityDrawerOpen(true)}
        />

        {/* Reward Notice */}
        {rewardNotice && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-rose-50 via-amber-50 to-emerald-50 dark:from-rose-950/60 dark:via-charcoal-900 dark:to-emerald-950/60 border border-rose-300/60 dark:border-rose-800/60 text-xs flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <BrandHeart className="w-6 h-6" />
              <div>
                <span className="font-bold text-rose-800 dark:text-rose-300 block">{rewardNotice.title}</span>
                <span className="text-forest-700 dark:text-gray-300 text-[11px]">{rewardNotice.desc}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRewardNotice(null)}
              className="text-forest-500 hover:text-forest-900 dark:hover:text-white font-bold p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Wallet Error Banner */}
        {walletError && (
          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-900/60 text-xs text-rose-800 dark:text-rose-200 flex items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-400" />
              <span>{walletError}</span>
            </div>
            <button
              type="button"
              onClick={() => setWalletError(null)}
              className="font-bold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Tab 1: Academy & Safety Quiz */}
        {activeTab === 'learn' && (
          <Web3LearnTab
            isEn={isEn}
            completedMissions={studioState.completedMissions}
            quizBestScore={studioState.quizBestScore}
            quizPassed={studioState.quizPassed}
            onSaveQuizResult={(score, passed) => {
              const next = web3SandboxStoreService.saveQuizResult(score, passed);
              setStudioState(next);
            }}
            onAwardQuizHearts={() => {
              awardKarmaPoints(
                15,
                'Vượt qua Bài Kiểm Tra An Toàn Web3 (4/5+)',
                'Passed Web3 Safety & Anti-Phishing Quiz (4/5+)',
                { isTestnet: true, isEn }
              );
              setRewardNotice({
                points: 15,
                title: tx({ vi: "Đạt Huy Hiệu An Toàn Web3! (+15 Trái Tim ❤️)", en: "Web3 Security Badge Earned! (+15 Hearts ❤️)", zh: "获得 Web3 安全徽章！(+15 园艺爱心值 ❤️)" }),
                desc: tx({ vi: "Bạn đã nắm vững quy tắc bảo mật 12 từ khóa và chống lừa đảo Web3.", en: "You mastered Seed Phrase & Mainnet protection fundamentals.", zh: "您已掌握种子短语和 Mainnet 保护的基础知识。" })
              });
            }}
            onNavigateTab={handleTabChange}
          />
        )}

        {/* Tab 2: 5-Chain Testnet Faucets */}
        {activeTab === 'faucet' && (
          <Web3FaucetTab
            isEn={isEn}
            wallet={wallet}
            copied={copied}
            handleCopyAddress={handleCopyAddress}
            onSwitchNetwork={handleSwitchToSpecificNetwork}
            onRefreshBalance={handleRefreshBalance}
          />
        )}

        {/* Tab 3: Mint & Manage Plant Passports */}
        {activeTab === 'mint' && (
          <Web3MintStudioTab
            isEn={isEn}
            wallet={wallet}
            setWallet={setWallet}
            walletError={walletError}
            setWalletError={setWalletError}
            mintSlugParam={mintSlugParam}
            reincarnationNotice={reincarnationNotice}
            setReincarnationNotice={setReincarnationNotice}
            ownedPassports={ownedPassports}
            handleOpenBurnModal={handleOpenBurnModal}
            setRewardNotice={setRewardNotice}
            onMintSuccess={({ mode, plantNameVi, plantNameEn, txHash, network, tokenId }) => {
              web3SandboxStoreService.appendTxRecord({
                hash: txHash,
                type: 'mint',
                mode,
                titleVi: `Đúc Hộ Chiếu #${tokenId}: ${plantNameVi}`,
                titleEn: `Minted Passport #${tokenId}: ${plantNameEn}`,
                chainIdOrNetwork: network
              });
              handleMarkMission('passport');
              loadOwnedPassports();
            }}
            onOwnedPassportMutated={({ type, passport, txHash, detail }) => {
              web3SandboxStoreService.appendTxRecord({
                hash: txHash,
                type,
                mode: passport.is_onchain ? 'onchain' : 'signature',
                titleVi:
                  type === 'upgrade'
                    ? `Nâng cấp Hộ Chiếu #${passport.token_id} (${detail})`
                    : `Chuyển nhượng Hộ Chiếu #${passport.token_id} -> ${detail.slice(0, 8)}...`,
                titleEn:
                  type === 'upgrade'
                    ? `Evolved Passport #${passport.token_id} (${detail})`
                    : `Transferred Passport #${passport.token_id} -> ${detail.slice(0, 8)}...`,
                chainIdOrNetwork: passport.network || wallet?.networkName || 'Sepolia'
              });
              loadOwnedPassports();
            }}
            onInspectExistingPassport={(tid) => {
              handleTabChange('verify', { token: tid });
            }}
          />
        )}

        {/* Tab 4: Verify SHA-256 & Community Explorer (Wallet-Free) */}
        {activeTab === 'verify' && (
          <Web3VerifyExplorerTab
            isEn={isEn}
            initialTokenQuery={tokenParam}
            onMissionComplete={handleMarkMission}
          />
        )}

        {/* Tab 5: Biosecurity Escrow Simulator */}
        {activeTab === 'escrow' && (
          <Web3EscrowTab
            isEn={isEn}
            onEscrowCompleted={({ summaryVi, summaryEn }) => {
              web3SandboxStoreService.appendTxRecord({
                hash: `escrow-${Date.now().toString(16)}`,
                type: 'escrow',
                mode: 'sandbox',
                titleVi: summaryVi,
                titleEn: summaryEn,
                chainIdOrNetwork: 'Escrow Simulator'
              });
              handleMarkMission('escrow');
              awardKarmaPoints(
                15,
                'Nghiệm thu thành công hợp đồng Escrow chia sẻ giống cây (0đ)',
                'Completed Escrow Plant Swap Biosecurity Flow (0đ)',
                { isTestnet: true, isEn }
              );
              setRewardNotice({
                points: 15,
                title: tx({ vi: "Thưởng Nghiệm Thu Escrow (+15 Trái Tim ❤️)", en: "Escrow Inspection Reward (+15 Hearts ❤️)", zh: "托管检查奖励 (+15 园艺爱心值 ❤️)" }),
                desc: isEn ? summaryEn : summaryVi
              });
            }}
          />
        )}

        {/* Tab 6: Agri-DeFi & ReFi DAO */}
        {activeTab === 'defi' && (
          <Web3DeFiTab
            isEn={isEn}
            wallet={wallet}
            handleConnectWallet={handleConnectWallet}
            latestDeFiTx={latestDeFiTx}
            stakingNotice={stakingNotice}
            setStakingNotice={setStakingNotice}
            availableSeeds={availableSeeds}
            stakedBalance={stakedBalance}
            accumulatedYield={accumulatedYield}
            liveYieldSeeds={liveYieldSeeds}
            liveYieldFertilizer={liveYieldFertilizer}
            stakeAmount={stakeAmount}
            setStakeAmount={setStakeAmount}
            handleStakeSeeds={handleStakeSeeds}
            handleUnstakeSeeds={handleUnstakeSeeds}
            handleClaimYield={handleClaimYield}
            isStakingRunning={isStakingRunning}
            carbonOffsetCount={carbonOffsetCount}
            handleOffsetCarbonOnChain={handleOffsetCarbonOnChain}
            isCarbonRetiring={isCarbonRetiring}
            daoYesCount={daoYesCount}
            daoNoCount={daoNoCount}
            daoVoteChoice={daoVoteChoice}
            isDaoVoting={isDaoVoting}
            handleVoteDao={handleVoteDao}
            daoSandboxVotes={studioState.daoSandboxVotes}
          />
        )}
      </div>

      {/* Activity Ledger Modal */}
      <Web3ActivityDrawer
        isOpen={isActivityDrawerOpen}
        onClose={() => setIsActivityDrawerOpen(false)}
        isEn={isEn}
        txLedger={studioState.txLedger}
        onClearLedger={() => {
          const next = web3SandboxStoreService.clearTxLedger();
          setStudioState(next);
        }}
        onExportJson={() => {
          const payload = web3SandboxStoreService.exportTxLedgerJson();
          const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `yeutrongcay-web3-ledger-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
        }}
      />

      {/* Burn-to-Reincarnate Modal */}
      <BurnPassportModal
        isOpen={isBurnModalOpen}
        onClose={() => setIsBurnModalOpen(false)}
        passport={passportToBurn}
        connectedWalletAddress={wallet?.address}
        chainId={wallet?.chainId}
        onBurnSuccess={handleBurnSuccess}
      />
    </section>
  );
};
