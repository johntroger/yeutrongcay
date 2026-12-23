import fs from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SEED_SWAP_OFFERS } from '../src/data/swapOffers.ts';
import { SEED_PLANTS } from '../src/data/plants.ts';
import { PROVINCES } from '../src/data/provinces.ts';
import { INVASIVE_PLANTS, INVASIVE_TERMS } from '../src/data/invasivePlants.ts';
import { PACKING_GUIDES } from '../src/data/swapPacking.ts';
import { SWAP_FAQS, SWAP_SEO } from '../src/data/swapContent.ts';
import { findInvasive, isProtectedName } from '../src/engines/swap/swapSafety.ts';
import { quarantineStatus, recordCheck } from '../src/engines/swap/quarantine.ts';
import { checkCommunityModeration } from '../src/utils/moderation.ts';
import {
  computeSwapMatches,
  DEFAULT_SWAP_IMAGE,
  filterAndSortSwapOffers,
  inferPlantMatchFromCatalog,
  matchesForOffer,
  normalizeSwapImage,
  offersForWish,
  resolveSwapPlace,
} from '../src/engines/swap/swapEngine.ts';

test('SEED_SWAP_OFFERS integrity: >= 10 valid offers, no invented people or contacts, real plant slugs', () => {
  assert.ok(
    SEED_SWAP_OFFERS.length >= 10,
    `Expected >= 10 seed swap offers, got ${SEED_SWAP_OFFERS.length}`
  );

  const plantSlugs = new Set(SEED_PLANTS.map((p) => p.slug));
  const seenIds = new Set();

  for (const offer of SEED_SWAP_OFFERS) {
    assert.ok(!seenIds.has(offer.id), `Duplicate offer id: ${offer.id}`);
    seenIds.add(offer.id);

    assert.ok(['north', 'central', 'south'].includes(offer.region_zone));
    assert.ok(['giveaway', 'exchange', 'seek'].includes(offer.offer_type));
    assert.ok(offer.plant_name.length > 0 && offer.location_name.length > 0);
    assert.ok((offer.quantity_available ?? 1) <= (offer.quantity_total ?? 1));

    assert.equal(offer.user_name, 'Tin mẫu');
    assert.ok(!offer.contact_note && !offer.user_avatar && !offer.interest_count, `${offer.id} looks like a real person`);

    if (offer.linked_plant_slug) {
      assert.ok(
        plantSlugs.has(offer.linked_plant_slug),
        `Invalid linked_plant_slug "${offer.linked_plant_slug}" on ${offer.id}`
      );
    }

    const mod = checkCommunityModeration(
      `${offer.plant_name} ${offer.description} ${offer.wanted_in_return || ''}`
    );
    assert.equal(mod.isBlocked, false, `Blocked term found on ${offer.id}: ${mod.term}`);
  }
});

test('normalizeSwapImage defaults empty, null, and legacy portrait URLs to /logo.jpg', () => {
  assert.equal(normalizeSwapImage(null), DEFAULT_SWAP_IMAGE);
  assert.equal(normalizeSwapImage(''), DEFAULT_SWAP_IMAGE);
  assert.equal(normalizeSwapImage('   '), DEFAULT_SWAP_IMAGE);
  assert.equal(
    normalizeSwapImage(
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80'
    ),
    DEFAULT_SWAP_IMAGE
  );
  assert.equal(
    normalizeSwapImage('/uploads/plant-123.webp'),
    '/uploads/plant-123.webp'
  );
});

test('34 provinces cover all 63 former provinces once', () => {
  assert.equal(PROVINCES.length, 34);
  assert.equal(new Set(PROVINCES.map((p) => p.en)).size, 34);
  // Mỗi tỉnh mới gộp từ 1 đến 3 tỉnh cũ, tổng cộng 63
  const old = PROVINCES.flatMap((p) => p.old);
  assert.equal(new Set(old).size, old.length, 'một tỉnh cũ chỉ thuộc một tỉnh mới');
});

test('resolveSwapPlace reads old and new place names, with or without accents', () => {
  const near = (loc, region, lat, lng) => {
    const p = resolveSwapPlace(loc, region);
    assert.ok(Math.abs(p.lat - lat) < 0.35 && Math.abs(p.lng - lng) < 0.35, `${loc}: ${p.lat}, ${p.lng}`);
    return p.province?.en;
  };
  assert.equal(near('Đà Nẵng - Q. Hải Châu', 'central', 16.05, 108.2), near('Da Nang - Hai Chau', 'central', 16.05, 108.2));
  assert.equal(near('Lâm Đồng - TP. Đà Lạt', 'central', 11.94, 108.44), 'Lam Dong');
  near('Đắk Lắk - Buôn Ma Thuột', 'central', 12.67, 108.04);
  near('Hải Phòng - Q. Ngô Quyền', 'north', 20.85, 106.69);
  near('Cần Thơ - Ninh Kiều', 'south', 10.03, 105.78);
  const hcm = near('Gò Vấp, TP. Hồ Chí Minh', 'south', 10.84, 106.67);
  // Tỉnh cũ quy về tỉnh mới
  assert.equal(resolveSwapPlace('Bình Dương - Thủ Dầu Một', 'south').province?.en, hcm);
  assert.equal(resolveSwapPlace('Một nơi không rõ', 'south').province, null);
});

const filters = { searchQuery: '', region: 'all', province: 'all', offerType: 'all', plantCategory: 'all', itemFormat: 'all', deliveryMethod: 'all', onlyAvailable: false, sortBy: 'newest' };

test('filterAndSortSwapOffers: accentless search, delivery, province, availability', () => {
  const ids = (patch, list = SEED_SWAP_OFFERS) => filterAndSortSwapOffers(list, { ...filters, ...patch }).map((o) => o.id);
  const borage = ids({ searchQuery: 'hung chanh' });
  assert.ok(borage.includes('swap-01') && borage.includes('swap-07'));
  const postal = ids({ deliveryMethod: 'postal_ship' });
  assert.ok(postal.includes('swap-03') && postal.includes('swap-08') && !postal.includes('swap-02'));
  const hanoi = ids({ province: 'Hanoi' });
  assert.ok(hanoi.includes('swap-01') && !hanoi.includes('swap-02'));
  const closed = { ...SEED_SWAP_OFFERS[0], id: 'closed', quantity_available: 0, fulfillment_status: 'fulfilled' };
  assert.ok(!ids({ onlyAvailable: true }, [...SEED_SWAP_OFFERS, closed]).includes('closed'));
});

test('matches pair a giveaway with someone looking for it, and never a listing with itself', () => {
  const pairs = computeSwapMatches(SEED_SWAP_OFFERS);
  const has = (a, b) => pairs.some((m) => [m.offer.id, m.other.id].sort().join() === [a, b].sort().join());
  assert.ok(has('swap-01', 'swap-07'));
  for (const m of pairs) {
    assert.notEqual(m.offer.id, m.other.id);
    assert.ok(m.reasons.length > 0 && m.reasons.every((r) => r.vi && r.en && r.zh));
  }
  const giver = SEED_SWAP_OFFERS.find((o) => o.id === 'swap-01');
  assert.ok(matchesForOffer(giver, SEED_SWAP_OFFERS).some((m) => m.other.id === 'swap-07'));
  assert.ok(offersForWish('húng chanh', SEED_SWAP_OFFERS).some((o) => o.id === 'swap-01'));
  assert.ok(!offersForWish('húng chanh', SEED_SWAP_OFFERS).some((o) => o.offer_type === 'seek'));
});

test('invasive list: 28 species, server copy in sync, common names caught, lookalikes left alone', () => {
  assert.equal(INVASIVE_PLANTS.length, 28);
  assert.deepEqual(JSON.parse(fs.readFileSync(new URL('../api/invasive_plants.json', import.meta.url), 'utf8')), INVASIVE_TERMS);
  for (const [text, sci] of [['Lược vàng', 'Callisia fragrans'], ['cay mai duong', 'Mimosa pigra'], ['Lantana camara', 'Lantana camara']]) {
    const hit = findInvasive(text);
    assert.equal(hit?.plant.sci, sci, text);
    assert.equal(hit.certain, true, text);
  }
  for (const ok of ['Ổi lê Đài Loan', 'Húng chanh', 'Bạc hà', 'Lan hồ điệp']) assert.equal(findInvasive(ok), null, ok);
  for (const o of SEED_SWAP_OFFERS) assert.equal(findInvasive(`${o.plant_name} | ${o.scientific_name}`), null, o.id);
  assert.equal(isProtectedName('Lan hài'), true);
  assert.equal(isProtectedName('Húng chanh'), false);
});

test('quarantine counts calendar days and starts again when pests are found', () => {
  let e = { id: 'q', plant_name: 'Ổi', received_date: '2026-12-01', target_days: 14, completed_days: [] };
  assert.equal(quarantineStatus(e, '2026-12-01').day, 1);
  assert.equal(quarantineStatus(e, '2026-12-14').finished, false);
  assert.equal(quarantineStatus(e, '2026-12-15').finished, true);
  assert.equal(quarantineStatus(e, '2026-12-05').overdue, true);
  e = recordCheck(e, '2026-12-05', true);
  assert.equal(quarantineStatus(e, '2026-12-05').checkedToday, true);
  const sick = recordCheck(e, '2026-12-10', false);
  assert.equal(quarantineStatus(sick, '2026-12-15').day, 6);
  assert.equal(quarantineStatus(sick, '2026-12-15').finished, false);
  // Sửa lại trong ngày thì về mốc cũ
  assert.equal(quarantineStatus(recordCheck(sick, '2026-12-10', true), '2026-12-15').finished, true);
});

test('packing guides and catalogue lookup', () => {
  for (const f of ['cutting', 'seedling', 'seed', 'bulb', 'potted']) {
    const g = PACKING_GUIDES[f];
    for (const x of [g.far, g.avoid, ...g.materials, ...g.steps]) assert.ok(x.vi && x.en && x.zh, f);
    assert.ok(g.steps.length >= 3);
  }
  assert.equal(inferPlantMatchFromCatalog('oi le', SEED_PLANTS)[0].slug, 'oi-le-dai-loan');
});

test('swap SEO and FAQ: three clean languages, same text in og_render.php', () => {
  const og = fs.readFileSync(new URL('../api/og_render.php', import.meta.url), 'utf8');
  const texts = [...Object.values(SWAP_SEO).flatMap((s) => [s.title, s.description, s.crumb]), ...SWAP_FAQS.flatMap((f) => [f.q, f.a])];
  for (const x of texts) {
    assert.ok(!/[\u4e00-\u9fff]/.test(x.vi + x.en), x.vi);
    assert.ok(!/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(x.en + x.zh), x.en);
  }
  for (const s of Object.values(SWAP_SEO)) for (const v of [...Object.values(s.title), ...Object.values(s.description)]) assert.ok(og.includes(`'${v}'`), v);
});
