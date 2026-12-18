import type { Web3MissionId } from '../../engines/web3/web3SandboxEngine.ts';
import type { Web3TxRecord } from '../../services/web3SandboxStoreService.ts';

export type Web3StudioTabId = 'learn' | 'faucet' | 'mint' | 'verify' | 'escrow' | 'defi';

export interface Web3TabConfig {
  id: Web3StudioTabId;
  num: string;
  shortVi: string;
  shortEn: string;
  descVi: string;
  descEn: string;
  badgeVi: string;
  badgeEn: string;
}

export type { Web3MissionId, Web3TxRecord };
