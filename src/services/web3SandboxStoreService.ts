/**
 * Yêu Trồng Cây - Persistent Web3 Studio Store Service
 * Quản lý nhật ký giao dịch Testnet/Sandbox, tiến độ 6 nhiệm vụ Web3,
 * điểm bài kiểm tra bảo mật và biểu quyết Sandbox DAO trong localStorage.
 */

import type { Web3MissionId } from '../engines/web3/web3SandboxEngine.ts';

export type Web3TxExecutionMode = 'onchain' | 'signature' | 'sandbox';
export type Web3TxCategory =
  | 'mint'
  | 'upgrade'
  | 'transfer'
  | 'burn'
  | 'stake'
  | 'unstake'
  | 'claim'
  | 'carbon'
  | 'vote'
  | 'escrow';

export interface Web3TxRecord {
  id: string;
  hash: string;
  type: Web3TxCategory;
  mode: Web3TxExecutionMode;
  titleVi: string;
  titleEn: string;
  chainIdOrNetwork: string;
  timestamp: string;
}

export interface Web3StudioPersistedState {
  completedMissions: Web3MissionId[];
  quizBestScore: number;
  quizPassed: boolean;
  txLedger: Web3TxRecord[];
  daoSandboxVotes: Record<number, 'yes' | 'no'>;
}

const STUDIO_STORAGE_KEY = 'ytc_web3_studio_state_v1';
const MAX_TX_LEDGER = 50;

const DEFAULT_STATE: Web3StudioPersistedState = {
  completedMissions: [],
  quizBestScore: 0,
  quizPassed: false,
  txLedger: [],
  daoSandboxVotes: {}
};

function readState(): Web3StudioPersistedState {
  try {
    const raw = localStorage.getItem(STUDIO_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<Web3StudioPersistedState>;
    return {
      completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions : [],
      quizBestScore: typeof parsed.quizBestScore === 'number' ? parsed.quizBestScore : 0,
      quizPassed: Boolean(parsed.quizPassed),
      txLedger: Array.isArray(parsed.txLedger) ? parsed.txLedger : [],
      daoSandboxVotes:
        parsed.daoSandboxVotes && typeof parsed.daoSandboxVotes === 'object'
          ? parsed.daoSandboxVotes
          : {}
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function writeState(next: Web3StudioPersistedState): void {
  try {
    localStorage.setItem(STUDIO_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new CustomEvent('ytc_web3_studio_updated', { detail: next }));
  }
}

export const web3SandboxStoreService = {
  getState(): Web3StudioPersistedState {
    return readState();
  },

  markMissionCompleted(missionId: Web3MissionId): Web3StudioPersistedState {
    const state = readState();
    if (state.completedMissions.includes(missionId)) {
      return state;
    }
    const next: Web3StudioPersistedState = {
      ...state,
      completedMissions: [...state.completedMissions, missionId]
    };
    writeState(next);
    return next;
  },

  saveQuizResult(score: number, passed: boolean): Web3StudioPersistedState {
    const state = readState();
    const nextMissions =
      passed && !state.completedMissions.includes('quiz')
        ? [...state.completedMissions, 'quiz' as Web3MissionId]
        : state.completedMissions;

    const next: Web3StudioPersistedState = {
      ...state,
      quizBestScore: Math.max(state.quizBestScore, score),
      quizPassed: state.quizPassed || passed,
      completedMissions: nextMissions
    };
    writeState(next);
    return next;
  },

  appendTxRecord(record: Omit<Web3TxRecord, 'id' | 'timestamp'> & { timestamp?: string }): Web3TxRecord {
    const state = readState();
    const item: Web3TxRecord = {
      ...record,
      id: `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: record.timestamp || new Date().toLocaleTimeString('vi-VN')
    };
    const nextLedger = [item, ...state.txLedger].slice(0, MAX_TX_LEDGER);
    writeState({
      ...state,
      txLedger: nextLedger
    });
    return item;
  },

  clearTxLedger(): Web3StudioPersistedState {
    const state = readState();
    const next: Web3StudioPersistedState = {
      ...state,
      txLedger: []
    };
    writeState(next);
    return next;
  },

  exportTxLedgerJson(): string {
    const state = readState();
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        source: 'yeutrongcay.com/web3-sandbox',
        completedMissions: state.completedMissions,
        quizPassed: state.quizPassed,
        quizBestScore: state.quizBestScore,
        transactions: state.txLedger
      },
      null,
      2
    );
  },

  recordDaoSandboxVote(proposalId: number, choice: 'yes' | 'no'): Web3StudioPersistedState {
    const state = readState();
    const next: Web3StudioPersistedState = {
      ...state,
      daoSandboxVotes: {
        ...state.daoSandboxVotes,
        [proposalId]: choice
      }
    };
    writeState(next);
    return next;
  }
};
