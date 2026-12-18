import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SEED_SWAP_OFFERS } from '../src/data/swapOffers.ts';
import { SEED_PLANTS } from '../src/data/plants.ts';
import { checkCommunityModeration } from '../src/utils/moderation.ts';
import {
  calculatePackingPlan,
  computeSmartSwapMatches,
  DEFAULT_SWAP_IMAGE,
  extractProvinceLabel,
  filterAndSortSwapOffers,
  getFuzzedH8Coordinates,
  inferPlantMatchFromCatalog,
  normalizeSwapImage,
} from '../src/engines/swap/swapEngine.ts';

test('SEED_SWAP_OFFERS integrity: >= 10 valid offers, H6/H15 clean, real plant slugs', () => {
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

test('getFuzzedH8Coordinates normalizes Vietnamese d/đ and returns deterministic H8 coords across 3 regions', () => {
  const dn1 = getFuzzedH8Coordinates('Đà Nẵng - Q. Hải Châu', 'central', 'swap-03');
  const dn2 = getFuzzedH8Coordinates('Da Nang - Hai Chau', 'central', 'swap-03');
  assert.deepEqual(dn1, dn2);
  assert.ok(dn1[0] > 15.9 && dn1[0] < 16.2, `Unexpected Da Nang lat: ${dn1[0]}`);

  const dl = getFuzzedH8Coordinates('Lâm Đồng - TP. Đà Lạt', 'central', 'swap-08');
  assert.ok(dl[0] > 11.8 && dl[0] < 12.1, `Unexpected Da Lat lat: ${dl[0]}`);

  const dk = getFuzzedH8Coordinates('Đắk Lắk - Buôn Ma Thuột', 'central', 'offer-dk');
  assert.ok(dk[0] > 12.5 && dk[0] < 12.8, `Unexpected Dak Lak lat: ${dk[0]}`);

  const hp = getFuzzedH8Coordinates('Hải Phòng - Q. Ngô Quyền', 'north', 'swap-09');
  assert.ok(hp[0] > 20.7 && hp[0] < 21.0, `Unexpected Hai Phong lat: ${hp[0]}`);

  const ct = getFuzzedH8Coordinates('Cần Thơ - Ninh Kiều', 'south', 'swap-04');
  assert.ok(ct[0] > 9.9 && ct[0] < 10.2, `Unexpected Can Tho lat: ${ct[0]}`);

  assert.equal(extractProvinceLabel('Đà Nẵng - Hải Châu', 'central'), 'Đà Nẵng');
  assert.equal(extractProvinceLabel('TP.HCM - Thủ Đức', 'south'), 'TP.HCM');
});

test('filterAndSortSwapOffers filters by region, province, category, format, delivery, availability & accentless search', () => {
  const baseFilters = {
    searchQuery: '',
    region: 'all',
    province: 'all',
    offerType: 'all',
    plantCategory: 'all',
    itemFormat: 'all',
    deliveryMethod: 'all',
    onlyAvailable: false,
    onlyQuarantine: false,
    sortBy: 'newest',
  };

  // Accentless search for "hung chanh"
  const searchRes = filterAndSortSwapOffers(SEED_SWAP_OFFERS, {
    ...baseFilters,
    searchQuery: 'hung chanh',
  });
  assert.ok(searchRes.some((o) => o.id === 'swap-01'));
  assert.ok(searchRes.some((o) => o.id === 'swap-07'));

  // Delivery filter: 'postal_ship' includes both 'postal_ship' and 'both'
  const postalRes = filterAndSortSwapOffers(SEED_SWAP_OFFERS, {
    ...baseFilters,
    deliveryMethod: 'postal_ship',
  });
  assert.ok(postalRes.some((o) => o.id === 'swap-03')); // both
  assert.ok(postalRes.some((o) => o.id === 'swap-08')); // postal_ship
  assert.ok(!postalRes.some((o) => o.id === 'swap-02')); // meetup only

  // Availability filter excludes fulfilled offers
  const withFulfilled = [
    ...SEED_SWAP_OFFERS,
    { ...SEED_SWAP_OFFERS[0], id: 'swap-closed', quantity_available: 0, fulfillment_status: 'fulfilled' },
  ];
  const openOnly = filterAndSortSwapOffers(withFulfilled, {
    ...baseFilters,
    onlyAvailable: true,
  });
  assert.ok(!openOnly.some((o) => o.id === 'swap-closed'));
});

test('computeSmartSwapMatches discovers reciprocal and give-to-seek pairs from seed offers', () => {
  const matches = computeSmartSwapMatches(SEED_SWAP_OFFERS);
  assert.ok(matches.length >= 3, `Expected >= 3 smart matches, got ${matches.length}`);

  // swap-01 (Húng Chanh giveaway in Hanoi) should match swap-07 (Seeking Húng Chanh in Hanoi)
  const borageMatch = matches.find(
    (m) =>
      (m.primaryOffer.id === 'swap-07' && m.counterpartOffer.id === 'swap-01') ||
      (m.primaryOffer.id === 'swap-01' && m.counterpartOffer.id === 'swap-07')
  );
  assert.ok(borageMatch, 'Expected smart match between swap-01 and swap-07');
  assert.ok(borageMatch.score >= 70);
  assert.ok(borageMatch.reasonsVi.length > 0 && borageMatch.reasonsEn.length > 0);
});

test('calculatePackingPlan & inferPlantMatchFromCatalog produce valid outputs', () => {
  const formats = ['cutting', 'seedling', 'seed', 'bulb', 'potted'];
  for (const fmt of formats) {
    for (const dist of ['local', 'interprovince']) {
      const plan = calculatePackingPlan(fmt, dist, 3);
      assert.ok(plan.survivalScore >= 70 && plan.survivalScore <= 100);
      assert.ok(plan.materialsVi.length >= 3 && plan.materialsEn.length >= 3);
      assert.ok(plan.stepsVi.length >= 3 && plan.stepsEn.length >= 3);
    }
  }

  const matches = inferPlantMatchFromCatalog('oi le', SEED_PLANTS);
  assert.ok(matches.length > 0);
  assert.equal(matches[0].slug, 'oi-le-dai-loan');
});
