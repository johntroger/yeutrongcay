import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeSearchText,
  WEB3_SECURITY_QUIZ,
  evaluateSecurityQuiz,
  filterGlossaryTerms,
  WEB3_MISSIONS,
  computeMissionProgress,
  TESTNET_NETWORK_CATALOG,
  evaluateGasReadiness,
  createInitialEscrowState,
  advanceEscrowSimulation,
  toggleEscrowChecklistItem,
  triggerEscrowDispute,
  resolveEscrowDispute,
  simulateSeedStakingProjection,
  FOREST_REFI_LOTS,
  estimateForestCarbonOffset,
  DAO_PROPOSALS,
  computeRegistryStats,
  filterRegistryPassports,
  computeHexHammingDiff
} from '../src/engines/web3/web3SandboxEngine.ts';

test('normalizeSearchText strips Vietnamese accents and đ/Đ accurately', () => {
  assert.equal(normalizeSearchText('Đinh Lăng Nếp Lá Nhỏ'), 'dinh lang nep la nho');
  assert.equal(normalizeSearchText('  HỘ CHIẾU   CÂY  '), 'ho chieu cay');
});

test('evaluateSecurityQuiz grades answers and enforces >=4/5 pass threshold', () => {
  assert.equal(WEB3_SECURITY_QUIZ.length, 5);
  const allCorrect = {};
  for (const q of WEB3_SECURITY_QUIZ) {
    allCorrect[q.id] = q.correctIndex;
  }
  const passEval = evaluateSecurityQuiz(allCorrect);
  assert.equal(passEval.correctCount, 5);
  assert.equal(passEval.scorePct, 100);
  assert.equal(passEval.passed, true);

  const partialAnswers = {
    [WEB3_SECURITY_QUIZ[0].id]: WEB3_SECURITY_QUIZ[0].correctIndex,
    [WEB3_SECURITY_QUIZ[1].id]: WEB3_SECURITY_QUIZ[1].correctIndex,
    [WEB3_SECURITY_QUIZ[2].id]: WEB3_SECURITY_QUIZ[2].correctIndex,
    [WEB3_SECURITY_QUIZ[3].id]: (WEB3_SECURITY_QUIZ[3].correctIndex + 1) % 3,
    [WEB3_SECURITY_QUIZ[4].id]: (WEB3_SECURITY_QUIZ[4].correctIndex + 1) % 3
  };
  const failEval = evaluateSecurityQuiz(partialAnswers);
  assert.equal(failEval.correctCount, 3);
  assert.equal(failEval.passed, false);
});

test('filterGlossaryTerms supports accentless VI/EN search and category filters', () => {
  const shaHits = filterGlossaryTerms('ham bam', 'crypto');
  assert.ok(shaHits.some((t) => t.id === 'sha256'));

  const nftHits = filterGlossaryTerms('dynamic', 'nft');
  assert.ok(nftHits.some((t) => t.id === 'dynamic-nft'));

  const emptyHits = filterGlossaryTerms('nonexistent-xyz-token-term', 'all');
  assert.equal(emptyHits.length, 0);
});

test('computeMissionProgress deduplicates mission IDs and advances ranks', () => {
  const start = computeMissionProgress([]);
  assert.equal(start.completedCount, 0);
  assert.equal(start.totalCount, WEB3_MISSIONS.length);
  assert.equal(start.nextMissionId, 'quiz');

  const mid = computeMissionProgress(['quiz', 'quiz', 'sha256', 'faucet', 'passport']);
  assert.equal(mid.completedCount, 4);
  assert.equal(mid.percent, 67);
  assert.equal(mid.nextMissionId, 'escrow');

  const allDone = computeMissionProgress(['quiz', 'sha256', 'faucet', 'passport', 'escrow', 'defi']);
  assert.equal(allDone.percent, 100);
  assert.equal(allDone.nextMissionId, null);
});

test('evaluateGasReadiness handles all 5 supported testnets and empty balance', () => {
  assert.equal(TESTNET_NETWORK_CATALOG.length, 5);

  const empty = evaluateGasReadiness('0.0000', '0xaa36a7');
  assert.equal(empty.status, 'empty');
  assert.equal(empty.estimatedTxCount, 0);

  const baseReady = evaluateGasReadiness('0.0500', '0x14a34');
  assert.equal(baseReady.status, 'abundant');
  assert.ok(baseReady.estimatedTxCount >= 200);

  const sepoliaLow = evaluateGasReadiness('0.0050', '0xaa36a7');
  assert.equal(sepoliaLow.status, 'low');
  assert.equal(sepoliaLow.estimatedTxCount, 2);
});

test('Escrow state machine supports happy path and pest dispute resolution', () => {
  // 1. Happy path
  let state = createInitialEscrowState('monstera-node', 40, 7);
  assert.equal(state.status, 'IDLE');

  state = toggleEscrowChecklistItem(state, 'mealybug');
  assert.equal(state.checklist.find((i) => i.id === 'mealybug')?.checked, true);

  state = advanceEscrowSimulation(state);
  assert.equal(state.status, 'DEPOSIT_LOCKED');

  state = advanceEscrowSimulation(state);
  assert.equal(state.status, 'DISPATCHED_QUARANTINE');

  state = advanceEscrowSimulation(state);
  assert.equal(state.status, 'INSPECTION_PASSED');
  assert.equal(state.buyerRefundedTokens, 40);
  assert.equal(state.sellerReleasedTokens, 40);
  assert.equal(state.events.length, 4);

  // 2. Dispute path
  let disputed = createInitialEscrowState('sam-dai-hanh', 25, 7);
  disputed = advanceEscrowSimulation(disputed); // DEPOSIT_LOCKED
  disputed = advanceEscrowSimulation(disputed); // DISPATCHED_QUARANTINE
  disputed = triggerEscrowDispute(disputed, 'Mealybugs found', 'abc123');
  assert.equal(disputed.status, 'DISPUTE_OPENED');

  disputed = resolveEscrowDispute(disputed, 'refund_buyer');
  assert.equal(disputed.status, 'DISPUTE_RESOLVED');
  assert.equal(disputed.buyerRefundedTokens, 50);
  assert.equal(disputed.sellerReleasedTokens, 0);
});

test('Agri-DeFi staking projection, Forest ReFi estimator & DAO proposals integrity', () => {
  const proj = simulateSeedStakingProjection({ principalSeeds: 100, apyPercent: 12.5, months: 12 });
  assert.equal(proj.points.length, 12);
  assert.ok(proj.compoundTotalSeeds > proj.simpleTotalSeeds);
  assert.ok(proj.totalFertilizerBags > 0);

  assert.equal(FOREST_REFI_LOTS.length, 4);
  const offset = estimateForestCarbonOffset('U-MINH-HA-LOT-01', 3);
  assert.equal(offset.hectares, 3);
  assert.equal(offset.co2TonsAnnual, 66);
  assert.ok(offset.equivalentMotorbikeKm > 0);

  assert.equal(DAO_PROPOSALS.length, 3);
  assert.equal(DAO_PROPOSALS[0].id, 1);
  assert.equal(DAO_PROPOSALS[1].id, 2);
  assert.equal(DAO_PROPOSALS[2].id, 3);
});

test('computeRegistryStats & filterRegistryPassports filter accurately across classes and statuses', () => {
  const sample = [
    {
      token_id: '4',
      plant_name: 'Xuyên Tâm Liên',
      scientific_name: 'Andrographis paniculata',
      image_sha256: '7109069741738df2',
      owner_address: '0x1A81221CF769d8C3398b168Dc974D945ef9F0C26',
      network: 'Ethereum Sepolia',
      evolution_stage: 1,
      transaction_hash: '0x4002',
      is_onchain: true,
      status: 'ACTIVE_ORIGINAL',
      nft_class: 'botanical'
    },
    {
      token_id: '1',
      plant_name: 'Bản Vẽ Vườn Ban Công',
      scientific_name: 'Space Blueprint',
      image_sha256: 'b4f179c3e980a15d',
      owner_address: '0x0000000000000000000000000000000000000000',
      network: 'Ethereum Sepolia',
      evolution_stage: 1,
      transaction_hash: '0x4358',
      is_onchain: true,
      status: 'BURNED_RELEASED',
      nft_class: 'space_method'
    },
    {
      token_id: '7',
      plant_name: 'VQG Cúc Phương Lô #1',
      scientific_name: 'Cuc Phuong Forest',
      image_sha256: 'ff11223344556677',
      owner_address: '0x1A81221CF769d8C3398b168Dc974D945ef9F0C26',
      network: 'Base Sepolia',
      evolution_stage: 2,
      transaction_hash: '0x9988',
      is_onchain: true,
      status: 'ACTIVE_ORIGINAL',
      nft_class: 'geo_forest_10000m2'
    }
  ];

  const stats = computeRegistryStats(sample);
  assert.equal(stats.total, 3);
  assert.equal(stats.activeCount, 2);
  assert.equal(stats.burnedCount, 1);
  assert.equal(stats.forestLotsCount, 1);
  assert.equal(stats.protectedForestHa, 1);

  const searchHits = filterRegistryPassports(sample, { query: 'xuyen tam lien' });
  assert.equal(searchHits.length, 1);
  assert.equal(searchHits[0].token_id, '4');

  const burnedOnly = filterRegistryPassports(sample, { status: 'BURNED_RELEASED' });
  assert.equal(burnedOnly.length, 1);
  assert.equal(burnedOnly[0].token_id, '1');
});

test('computeHexHammingDiff measures exact bit flip percentage', () => {
  const same = computeHexHammingDiff('0000ffff', '0000ffff');
  assert.equal(same.differingBits, 0);
  assert.equal(same.diffPercent, 0);

  const opposite = computeHexHammingDiff('0000', 'ffff');
  assert.equal(opposite.differingBits, 16);
  assert.equal(opposite.diffPercent, 100);
});
