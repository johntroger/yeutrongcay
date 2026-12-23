/**
 * KIỂM THỬ QUYỀN TRÊN API PHP VỚI MYSQL/MARIADB THẬT
 *
 * Chạy khi có đủ biến môi trường DB_HOST, DB_NAME, DB_USER (và DB_PASS, DB_PORT nếu cần) cùng PHP CLI.
 * Tên cơ sở dữ liệu phải chứa "test" vì mọi bảng trong đó sẽ bị xóa trước khi chạy.
 */
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import net from 'node:net';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { DB_HOST, DB_NAME, DB_USER } = process.env;
const REQUIRED = process.env.REQUIRE_API_TESTS === '1';
const hasPhp = spawnSync('php', ['-v']).status === 0;
const canRun = Boolean(DB_HOST && DB_NAME && DB_USER && hasPhp);
if (REQUIRED && !canRun) throw new Error('API tests are required but the database or PHP is missing');
const skip = canRun ? false : 'cần DB_HOST, DB_NAME, DB_USER và PHP CLI';

const ADMIN_TOKEN = 'real-admin-token-for-tests';
const GUEST_A = 'a'.repeat(48);
const GUEST_B = 'b'.repeat(48);
let root;
let server;
let base;
let privateKey;
let ipCounter = 1;

const b64 = (value) => Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)).toString('base64url');

function idToken(uid, { email = `${uid}@example.com`, verified = true, key = privateKey, ...claims } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'RS256', kid: 'test-key', typ: 'JWT' });
  const body = b64({
    iss: 'https://securetoken.google.com/yeutrongcay-c814a',
    aud: 'yeutrongcay-c814a',
    sub: uid,
    email,
    email_verified: verified,
    iat: now - 10,
    auth_time: now - 10,
    exp: now + 3600,
    ...claims,
  });
  return `${head}.${body}.${crypto.sign('RSA-SHA256', Buffer.from(`${head}.${body}`), key).toString('base64url')}`;
}

const php = (code) => {
  const res = spawnSync('php', ['-r', code], { cwd: root, env: process.env, encoding: 'utf8' });
  assert.equal(res.status, 0, res.stderr || res.stdout);
  return res.stdout;
};
const PDO_INIT = `require 'api/db.php'; $p = getDbConnection(); if (!$p) { fwrite(STDERR, 'no database'); exit(1); }`;
const sql = (query) => JSON.parse(php(`${PDO_INIT} echo json_encode($p->query(${JSON.stringify(query).replace(/\$/g, '\\$')})->fetchAll());`));

/** Mỗi lời gọi mặc định dùng một IP riêng để giới hạn tần suất không ảnh hưởng chéo */
async function api(file, { method = 'POST', body, token, guest, ip, query = '', headers = {} } = {}) {
  const n = ipCounter++;
  const res = await fetch(`${base}/api/${file}.php${query}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'CF-Connecting-IP': ip || `10.1.${n >> 8}.${n & 255}`,
      ...(token ? { 'X-User-Token': token } : {}),
      ...(guest ? { 'X-Guest-Key': guest } : {}),
      ...headers,
    },
    body: method === 'GET' ? undefined : JSON.stringify(body ?? {}),
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    assert.fail(`${file} trả về nội dung không phải JSON (${res.status}): ${text.slice(0, 300)}`);
  }
  return { status: res.status, json, text };
}
const garden = (action, token, body = {}) => api('garden', { query: `?action=${action}`, token, body });

before(async () => {
  if (skip) return;
  assert.match(DB_NAME, /test/i, 'Chỉ chạy trên cơ sở dữ liệu có tên chứa "test"');
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'ytc-api-'));
  fs.cpSync(path.join(REPO, 'api'), path.join(root, 'api'), { recursive: true });
  fs.writeFileSync(
    path.join(root, 'api', 'config.php'),
    `<?php return ['security' => ['admin_token' => '${ADMIN_TOKEN}'], 'clinic_ai' => ['hmac_secret' => 'hmac-secret-only-for-tests']];`
  );

  // Khóa ký riêng cho kiểm thử, đặt vào đúng chỗ máy chủ lưu khóa công khai của Google
  const keyFile = path.join(root, 'key.pem');
  const cert = execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', keyFile, '-days', '2', '-subj', '/CN=test'], {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  privateKey = fs.readFileSync(keyFile, 'utf8');
  fs.mkdirSync(path.join(root, 'storage', 'firebase'), { recursive: true });
  const now = Math.floor(Date.now() / 1000);
  fs.writeFileSync(
    path.join(root, 'storage', 'firebase', 'certs.json'),
    JSON.stringify({ certs: { 'test-key': cert }, fetched_at: now, expires_at: now + 7200 })
  );

  const schema = fs.readFileSync(path.join(REPO, 'migrations', '001_initial_schema.sql'), 'utf8');
  fs.writeFileSync(path.join(root, 'schema.sql'), schema.replace(/^\s*(CREATE DATABASE|USE)\b[^;]*;/gim, ''));
  php(`${PDO_INIT}
    $p->exec('SET FOREIGN_KEY_CHECKS=0');
    foreach ($p->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN) as $t) { $p->exec("DROP TABLE \`$t\`"); }
    $p->setAttribute(PDO::ATTR_EMULATE_PREPARES, true);
    $s = $p->query(file_get_contents('schema.sql')); while ($s->nextRowset()) {}`);

  const port = await new Promise((resolve) => {
    const probe = net.createServer().listen(0, '127.0.0.1', () => {
      const { port: free } = probe.address();
      probe.close(() => resolve(free));
    });
  });
  base = `http://127.0.0.1:${port}`;
  server = spawn('php', ['-d', 'display_errors=0', '-d', `error_log=${path.join(root, 'php.log')}`, '-S', `127.0.0.1:${port}`, '-t', root], {
    env: process.env,
    stdio: 'ignore',
  });
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(`${base}/api/karma.php`);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 50));
    }
  }
  assert.fail('Máy chủ PHP không khởi động được');
});

after(() => {
  server?.kill();
  if (process.env.SHOW_PHP_LOG && root) console.log(fs.readFileSync(path.join(root, 'php.log'), 'utf8'));
  if (root) fs.rmSync(root, { recursive: true, force: true });
});

test('sign-in: only a correctly signed, unexpired token for this project is accepted', { skip }, async () => {
  const now = Math.floor(Date.now() / 1000);
  const { privateKey: otherKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const good = idToken('memberSignin');
  const bad = {
    missing: undefined,
    wrongKey: idToken('memberSignin', { key: otherKey }),
    expired: idToken('memberSignin', { exp: now - 3600 }),
    otherProject: idToken('memberSignin', { aud: 'other', iss: 'https://securetoken.google.com/other' }),
    unsigned: `${b64({ alg: 'none', kid: 'test-key' })}.${good.split('.')[1]}.`,
    tampered: good.replace(/\.[^.]+\./, `.${b64({ ...JSON.parse(Buffer.from(good.split('.')[1], 'base64url')), sub: 'victim' })}.`),
  };
  for (const [name, token] of Object.entries(bad)) {
    const res = await api('garden', { method: 'GET', token, query: '?user_id=memberSignin' });
    assert.equal(res.status, 401, `${name} phải bị từ chối`);
  }
  assert.equal((await api('garden', { method: 'GET', token: good })).json.success, true);
});

const OFFER = {
  action: 'create',
  plant_name: 'Húng chanh',
  location_name: 'Quận 3, TP. Hồ Chí Minh',
  description: 'Cành giâm khỏe, đã ra rễ',
  contact_note: 'Zalo 0900000001',
  offer_type: 'giveaway',
  quantity_total: 3,
  quarantine_pledge: true,
  user_name: 'Chủ vườn A',
};

test('swap: owner contact stays private until a request, only the owner can edit or delete', { skip }, async () => {
  const created = await api('swap', { guest: GUEST_A, body: { ...OFFER, owner_token: 'owner-token-0123456789abcdef' } });
  assert.equal(created.json.success, true, created.text);
  const id = created.json.data.id;

  const list = await api('swap', { method: 'GET', guest: GUEST_B });
  assert.ok(list.text.includes(id));
  assert.ok(!list.text.includes('0900000001'), 'Danh sách công khai không được chứa liên hệ');
  assert.ok(!/owner_token/.test(list.text));

  const publicOwnerId = list.json.data.find((o) => o.id === id).user_id;
  for (const action of ['update_offer', 'delete_offer']) {
    const attack = await api('swap', { guest: GUEST_B, body: { ...OFFER, action, id, user_id: publicOwnerId, plant_name: 'Bị sửa' } });
    assert.equal(attack.status, 403, `${action}: ${attack.text}`);
  }

  const request = await api('swap', {
    guest: GUEST_B,
    body: { action: 'request_swap', offer_id: id, requester_name: 'B', requester_contact: 'Zalo 0900000002', message: 'Cho mình xin', quantity_requested: 1, delivery_choice: 'meetup' },
  });
  assert.equal(request.json.success, true, request.text);
  assert.equal(request.json.data.offer_contact_note, 'Zalo 0900000001');

  const spy = await api('swap', { guest: 'c'.repeat(48), body: { action: 'list_requests', owner_tokens: [], user_id: publicOwnerId } });
  assert.deepEqual(spy.json.data, []);
  assert.equal((await api('swap', { method: 'GET', query: `?action=requests&user_id=${publicOwnerId}` })).status, 401);
  const accept = { action: 'update_request_status', request_id: request.json.data.id, status: 'accepted', actor_user_id: publicOwnerId };
  assert.equal((await api('swap', { guest: GUEST_B, body: accept })).status, 403);

  const mine = await api('swap', { guest: GUEST_A, body: { action: 'list_requests', owner_tokens: ['owner-token-0123456789abcdef'] } });
  assert.equal(mine.json.data.length, 1);
  assert.equal((await api('swap', { guest: GUEST_A, body: { ...accept, owner_token: 'owner-token-0123456789abcdef' } })).json.success, true);
  assert.equal((await api('swap', { guest: GUEST_A, body: { action: 'delete_offer', id, owner_token: 'owner-token-0123456789abcdef' } })).json.success, true);
});

test('swap: requests follow a fixed path and reserve what is accepted', { skip }, async () => {
  const token = 'owner-token-flow-0123456789abcdef';
  const owner = { guest: 'd'.repeat(48) };
  const asker = { guest: 'e'.repeat(48) };
  const created = await api('swap', { ...owner, body: { ...OFFER, plant_name: 'Tía tô & "kinh giới" <tím>', owner_token: token } });
  assert.equal(created.json.data.plant_name, 'Tía tô & "kinh giới" <tím>', 'lưu chữ thường, không mã hóa HTML');
  const id = created.json.data.id;
  const ask = (who, extra = {}) =>
    api('swap', { ...who, body: { action: 'request_swap', offer_id: id, requester_name: 'E', requester_contact: 'Zalo 0900000005', message: 'Cho mình xin', quantity_requested: 2, delivery_choice: 'meetup', ...extra } });

  const own = await ask(owner);
  assert.deepEqual([own.status, own.json.code], [409, 'own_offer'], own.text);
  assert.equal((await ask(asker, { quantity_requested: 9 })).json.code, 'not_enough');
  const sent = await ask(asker);
  assert.equal(sent.json.success, true, sent.text);
  assert.equal((await ask(asker)).json.code, 'already_requested');

  const left = () => sql(`SELECT quantity_available FROM swap_offers WHERE id='${id}'`)[0].quantity_available;
  const set = (who, status, owner_token = '') => api('swap', { ...who, body: { action: 'update_request_status', request_id: sent.json.data.id, status, owner_token } });
  assert.equal(Number(left()), 3, 'mới gửi thì chưa trừ suất');
  assert.equal((await set(owner, 'completed', token)).json.success, false, 'chưa đồng ý thì không thể hoàn tất');
  assert.equal((await set(owner, 'accepted', token)).json.success, true);
  assert.equal(Number(left()), 1);
  assert.equal((await set(asker, 'cancelled')).json.success, true);
  assert.equal(Number(left()), 3, 'hủy thì trả lại suất');
  assert.equal((await set(owner, 'accepted', token)).json.success, false, 'đã hủy thì không mở lại');

  const renew = await api('swap', { ...owner, body: { action: 'renew_offer', id, owner_token: token } });
  assert.equal(renew.json.code, 'too_soon', renew.text);
  sql(`UPDATE swap_offers SET created_at = DATE_SUB(NOW(), INTERVAL 100 DAY), refreshed_at = NULL WHERE id='${id}'`);
  assert.ok(!(await api('swap', { method: 'GET' })).text.includes(id), 'quá 90 ngày thì ẩn');
  assert.equal((await api('swap', { ...owner, body: { action: 'renew_offer', id, owner_token: token } })).json.success, true);
  assert.ok((await api('swap', { method: 'GET' })).text.includes(id));
});

test('swap: invasive plants are refused, watched plants wait for review, samples stay hidden', { skip }, async () => {
  const guest = 'f'.repeat(48);
  for (const plant_name of ['Lược vàng', 'Cây mai dương']) {
    const res = await api('swap', { guest, body: { ...OFFER, plant_name } });
    assert.deepEqual([res.status, res.json.code], [400, 'invasive_species'], res.text);
  }
  const token = 'owner-token-orchid-0123456789abcdef';
  const orchid = await api('swap', { guest, body: { ...OFFER, plant_name: 'Lan hài', owner_token: token } });
  assert.equal(orchid.json.data?.status, 'pending', orchid.text);
  const id = orchid.json.data.id;
  assert.ok(!(await api('swap', { method: 'GET' })).text.includes(id));
  const mine = await api('swap', { guest, body: { action: 'list_mine', owner_tokens: [token] } });
  assert.ok(mine.json.data.some((o) => o.id === id && o.is_mine));

  sql(`INSERT INTO swap_offers (id, user_id, user_name, region_zone, location_name, plant_name, offer_type, item_type, description, contact_note, image_url, status) VALUES ('swap-01','x','x','north','Hà Nội','Tin mẫu cũ','giveaway','x','x','x','','visible')`);
  assert.ok(!(await api('swap', { method: 'GET' })).text.includes('swap-01'));
});

test('swap: points need an account and stop at the daily cap', { skip }, async () => {
  assert.equal((await api('swap', { guest: GUEST_A, body: OFFER })).json.points_awarded, 0);
  const token = idToken('swapMember');
  const awarded = [];
  for (let i = 0; i < 5; i++) {
    awarded.push((await api('swap', { token, body: { ...OFFER, plant_name: `Cây số ${i}` } })).json.points_awarded);
  }
  assert.deepEqual(awarded, [15, 15, 15, 0, 0]);
});

test('clinic: only the asker verifies, one vote per person, points are capped', { skip }, async () => {
  const asker = idToken('clinicAsker');
  const helper = idToken('clinicHelper');
  const question = await api('clinic', { token: asker, body: { plant_name_hint: 'Ổi', description: 'Lá vàng dần từ gốc', region: 'south', symptoms: ['Vàng lá'], user_id: 'someoneElse' } });
  assert.equal(question.json.success, true, question.text);
  const qid = question.json.data.id;
  assert.equal(sql(`SELECT user_id FROM clinic_questions WHERE id='${qid}'`)[0].user_id, 'clinicAsker');

  const answerIds = [];
  for (let i = 0; i < 3; i++) {
    const res = await api('clinic', { token: helper, body: { action: 'submit_answer', question_id: qid, content: `Giảm tưới và kiểm tra rễ, lần ${i}`, author_name: 'H' } });
    assert.equal(res.json.success, true, res.text);
    answerIds.push(res.json.data.id);
  }
  const points = () => Number(sql("SELECT COALESCE(SUM(points),0) AS p FROM user_events WHERE user_id='clinicHelper'")[0].p);
  assert.equal(points(), 10, 'Nhiều câu trả lời trong một ca chỉ được thưởng một lần');

  const verify = { action: 'verify_answer', question_id: qid, answer_id: answerIds[0], is_verified: true };
  assert.equal((await api('clinic', { token: helper, body: { ...verify, user_id: 'clinicAsker' } })).status, 403);
  for (let i = 0; i < 2; i++) assert.equal((await api('clinic', { token: asker, body: verify })).json.success, true);
  assert.equal(points(), 35);

  const vote = { action: 'upvote_answer', answer_id: answerIds[0] };
  const first = await api('clinic', { guest: GUEST_A, ip: '10.9.0.1', body: vote });
  const again = await api('clinic', { guest: GUEST_A, ip: '10.9.0.1', body: vote });
  assert.equal(first.json.upvotes, 1);
  assert.equal(again.json.upvotes, 1);

  const view = async (who) => (await api('clinic', { method: 'GET', ...who })).json.data.find((q) => q.id === qid).is_mine;
  assert.equal(await view({ token: asker }), true);
  assert.equal(await view({ guest: GUEST_A }), false);
  assert.equal((await api('clinic', { method: 'GET', query: '?q=vàng' })).json.success, true);
});

test('garden: members only reach their own plants and diaries', { skip }, async () => {
  const owner = idToken('gardenOwner');
  const other = idToken('gardenOther');
  const plant = { id: 'gp-shared-id', custom_name: 'Ổi lê', planted_date: '2026-06-15', current_status: 'healthy' };
  assert.equal((await garden('add_plant', undefined, { ...plant, user_id: 'gardenOwner' })).status, 401);
  assert.equal((await garden('add_plant', owner, plant)).json.success, true);

  const clash = await garden('add_plant', other, { ...plant, custom_name: 'Ghi đè', user_id: 'gardenOwner' });
  assert.equal(clash.json.success, true, clash.text);
  assert.notEqual(clash.json.data.id, plant.id);
  const clashAgain = await garden('add_plant', other, { ...plant, custom_name: 'Ghi đè' });
  assert.equal(clashAgain.json.data.id, clash.json.data.id, 'Gửi lại không được tạo thêm chậu');
  assert.equal(sql("SELECT custom_name FROM garden_plants WHERE id='gp-shared-id'")[0].custom_name, 'Ổi lê');

  const diary = await garden('add_diary', owner, { id: 'dir-owner', garden_plant_id: plant.id, note: 'Ra lá non', image_url: '/logo.jpg', entry_date: '2026-10-01', stage: 'Lớn' });
  assert.equal(diary.json.success, true, diary.text);
  for (const [action, body] of [
    ['add_diary', { garden_plant_id: plant.id, note: 'x', image_url: '/logo.jpg' }],
    ['delete_diary', { diary_id: diary.json.data.id }],
    ['care_action', { plant_id: plant.id, care_type: 'water' }],
    ['care_gamified', { plant_id: plant.id, care_action: 'water' }],
    ['harvest_crop', { plant_id: plant.id }],
    ['request_mint_voucher', { plant_id: plant.id, recipient_address: `0x${'1'.repeat(40)}` }],
    ['delete_plant', { plant_id: plant.id }],
  ]) {
    const res = await garden(action, other, { ...body, user_id: 'gardenOwner' });
    assert.equal(res.status, 404, `${action}: ${res.text}`);
  }

  const spy = await api('garden', { method: 'GET', token: other, query: '?user_id=gardenOwner' });
  assert.ok(!spy.text.includes('Ra lá non'));
  const mine = await api('garden', { method: 'GET', token: owner });
  assert.equal(mine.json.plants.length, 1);
  assert.equal(mine.json.diaries.length, 1);
  assert.equal((await garden('delete_plant', owner, { plant_id: plant.id })).json.success, true);
});

test('garden: the care log is private, repeat-safe and undo restores the schedule', { skip }, async () => {
  const owner = idToken('logOwner');
  const other = idToken('logOther');
  const plant = { id: 'gp-log', custom_name: 'Cà & ớt', planted_date: '2026-06-15', current_status: 'healthy', last_watered_at: '2026-10-01' };
  assert.equal((await garden('add_plant', owner, plant)).json.success, true);
  const watered = () => sql("SELECT last_watered_at FROM garden_plants WHERE id='gp-log'")[0].last_watered_at?.slice(0, 10) ?? null;
  const start = watered();

  const water = { id: 'log-water-1', plant_id: 'gp-log', plant_name: 'giả', care_type: 'water', date: '2026-10-20' };
  assert.equal((await garden('log_care', undefined, { logs: [water] })).status, 401);
  assert.equal((await garden('log_care', owner, { logs: [] })).status, 400);

  const sent = await garden('log_care', owner, { logs: [
    water,
    { id: 'log-harvest-1', plant_id: 'gp-log', care_type: 'harvest', date: '2026-10-20', amount: 0.5, unit: 'kg', value_vnd: 20000 },
    { id: 'log-bad-1', plant_id: 'gp-log', care_type: 'harvest', date: '2026-10-20' },
    { id: 'log-bad-2', plant_id: 'gp-log', care_type: 'water', date: '2099-01-01' },
  ] });
  assert.deepEqual(sent.json.results?.map((r) => r.ok), [true, true, false, false], sent.text);
  assert.equal(watered(), '2026-10-20');
  await garden('log_care', owner, { logs: [water] });

  const theirs = await garden('log_care', other, { logs: [{ ...water, id: 'log-steal-1' }] });
  assert.equal(theirs.json.results[0].code, 'plant_not_owned');
  assert.equal((await garden('delete_care_log', other, { id: water.id })).status, 404);
  assert.deepEqual((await api('garden', { method: 'GET', token: other })).json.care_logs, []);

  const mine = (await api('garden', { method: 'GET', token: owner })).json;
  assert.equal(mine.care_logs.length, 2);
  assert.equal(mine.care_logs.find((l) => l.care_type === 'harvest').amount, 0.5);
  assert.equal(mine.care_logs[0].plant_name, 'Cà & ớt');
  assert.equal(mine.plants[0].custom_name, 'Cà & ớt');

  assert.equal((await garden('delete_care_log', owner, { id: water.id })).json.success, true);
  assert.equal(watered(), start);
  await garden('delete_plant', owner, { plant_id: 'gp-log' });
  const left = (await api('garden', { method: 'GET', token: owner })).json.care_logs;
  assert.deepEqual(left.map((l) => l.care_type), ['harvest'], 'Xóa cây vẫn giữ thu hoạch trong sổ');
});

test('garden: rewards, purchases and guest import cannot be repeated for free points', { skip }, async () => {
  const token = idToken('gardenPlayer');
  await api('garden', { method: 'GET', token });
  const dew = [await garden('claim_daily_dew', token), await garden('claim_daily_dew', token)];
  assert.equal(dew[0].json.points_added, 15, dew[0].text);
  assert.ok(!dew[1].json.points_added);

  const task = { task_key: '12_south_1' };
  assert.equal((await garden('claim_seasonal_task', token, task)).json.points_added, 5);
  assert.ok(!(await garden('claim_seasonal_task', token, task)).json.points_added);
  assert.equal((await garden('claim_seasonal_task', token, { task_key: 'made-up' })).status, 400);

  assert.equal((await garden('buy_item', token, { item_type: 'water', quantity: 1 })).json.success, true);
  assert.equal((await garden('buy_item', token, { item_type: 'water', quantity: 99 })).status, 400);
  assert.equal((await garden('sell_seeds', token, { quantity: 9999, reward_type: 'hearts' })).status, 400);

  const stock = () => Number(sql("SELECT quantity FROM user_inventory WHERE user_id='gardenPlayer' AND item_type='spray'")[0]?.quantity ?? 0);
  const start = stock();
  await garden('sync_guest_data', token, { local_inventory: { spray: 5000 } });
  await garden('sync_guest_data', token, { local_inventory: { spray: 5000 } });
  assert.equal(stock() - start, 10);

  await garden('add_plant', token, { id: 'gp-play', custom_name: 'Húng', planted_date: '2026-10-01', growth_stage: 5, growth_exp: 9999 });
  const early = await garden('harvest_crop', token, { plant_id: 'gp-play' });
  assert.equal(early.json.success, false, 'Cây mới trồng không thể thu hoạch bằng số liệu tự khai');
  const care = await garden('care_gamified', token, { plant_id: 'gp-play', care_action: 'fertilizer' });
  assert.equal(care.json.success, true, care.text);
});

test('karma: the event log is only visible to its owner', { skip }, async () => {
  const query = '?user_id=gardenPlayer';
  const outsider = await api('karma', { method: 'GET', query });
  assert.equal(outsider.json.success, true);
  assert.deepEqual(outsider.json.events ?? [], []);
  assert.ok((await api('karma', { method: 'GET', query, token: idToken('gardenPlayer') })).json.events.length > 0);
});

test('plant doctor AI: a daily pass needs a real sign-in and respects the quota', { skip }, async () => {
  const body = { action: 'issue_token', user_id: 'aiMember' };
  const fake = await api('clinic_ai_token', { body });
  assert.ok(!fake.json.token);
  const token = idToken('aiMember');
  const passes = [];
  for (let i = 0; i < 3; i++) passes.push(Boolean((await api('clinic_ai_token', { token, body })).json.token));
  assert.deepEqual(passes, [true, true, false]);
});

const passport = (tokenId, extra = {}) => ({
  contract_address: `0x${'ab'.repeat(20)}`,
  token_id: tokenId,
  plant_name: 'Ổi lê',
  scientific_name: 'Psidium guajava',
  plant_key: `oi-${tokenId}`,
  owner_address: `0x${'1'.repeat(40)}`,
  creator_wallet: `0x${'1'.repeat(40)}`,
  creator_username: 'lan',
  creator_email: 'lan@gmail.com',
  image_sha256: 'c'.repeat(64),
  image_url: '/logo.jpg',
  status: 'ACTIVE_ORIGINAL',
  minted_at: '2026-12-01',
  ...extra,
});

test('passports: nobody can write under another gardener name', { skip }, async () => {
  const lan = idToken('uidLan', { email: 'lan@gmail.com' });
  const mallory = idToken('uidMallory', { email: 'mallory@gmail.com' });
  const save = (token, p) => api('passports', { token, body: { action: 'save_passport', passport: p } });
  const stored = async (tokenId) => (await api('passports', { method: 'GET' })).json.passports.find((p) => p.token_id === tokenId);

  assert.equal((await save(undefined, passport('1'))).status, 401);
  assert.equal((await save(lan, passport('1'))).json.success, true);
  assert.equal((await save(mallory, passport('1', { plant_name: 'Chiếm đoạt', creator_username: 'mallory' }))).status, 403);
  assert.equal((await save(mallory, passport('2'))).status, 403, 'Không được tạo hộ chiếu đứng tên người khác');
  await api('passports', { token: mallory, body: { action: 'sync_passports', passports: [passport('1', { status: 'BURNED_RELEASED' })] } });
  assert.equal((await stored('1')).plant_name, 'Ổi lê');
  assert.equal((await stored('1')).status, 'ACTIVE_ORIGINAL');

  // Cùng phần tên email nhưng khác tài khoản
  assert.equal((await save(idToken('uidFakeLan', { email: 'lan@evil.example' }), passport('3'))).status, 403);

  const profile = (token, original_handle, custom_handle) =>
    api('passports', { token, body: { action: 'save_profile', profile: { original_handle, custom_handle, display_name: 'Lan', bio: '', has_edited_once: true } } });
  assert.equal((await profile(mallory, 'lan', 'lan-hacked')).status, 403);
  assert.equal((await profile(mallory, 'mallory', 'lan')).status, 409);
  assert.equal((await profile(lan, 'lan', 'vuon-lan')).json.success, true);
  assert.ok(!(await profile(lan, 'lan', 'vuon-lan-2')).json.success, 'Chỉ được đổi một lần');
  assert.equal((await save(lan, passport('1', { creator_username: 'vuon-lan', status: 'BURNED_RELEASED' }))).json.success, true);
  assert.equal((await stored('1')).creator_username, 'vuon-lan');
  assert.ok(!(await api('passports', { method: 'GET' })).text.includes('@gmail.com'), 'Dữ liệu công khai không được chứa email');
  assert.ok(!(await api('passports', { method: 'GET' })).text.includes('uidLan'));
});

test('reviews: no built-in admin password, owner badge needs the real account', { skip }, async () => {
  const add = (who, extra) =>
    api('reviews', { ...who, body: { action: 'add_review', plant_slug: 'hung-chanh', author_name: 'Khách', author_handle: 'vuon-lan', author_wallet: `0x${'1'.repeat(40)}`, hearts: 5, comment: 'Cây khỏe, giao nhanh lắm', ...extra } });
  const review = await add({});
  assert.equal(review.json.success, true, review.text);
  assert.ok(!review.json.review.is_nft_owner);
  const remove = (admin_token) => api('reviews', { body: { action: 'delete_review', review_id: review.json.review.id, admin_token } });
  assert.equal((await remove('YtcAdmin2026Secure')).status, 403);
  assert.equal((await remove('')).status, 403);
  assert.equal((await remove(ADMIN_TOKEN)).json.success, true);
});

test('forms: contact and report are saved, and repeated submissions are limited', { skip }, async () => {
  const send = () =>
    api('contact', { ip: '10.8.0.1', body: { fullname: 'Lan', email: 'lan@example.com', subject: 'Hỏi', message: 'Xin tư vấn trồng cây ban công' } });
  const statuses = [];
  for (let i = 0; i < 6; i++) statuses.push((await send()).status);
  assert.deepEqual(statuses.map((s) => s < 300), [true, true, true, true, true, false]);
  const report = await api('report', { body: { target_type: 'swap_offer', target_id: 'swap-01', reason: 'spam' } });
  assert.equal(report.json.success, true, report.text);
});

test('database outage: a failed save is reported, never shown as saved', { skip }, async () => {
  const port = Number(new URL(base).port) + 1;
  const down = spawn('php', ['-d', 'display_errors=0', '-d', `error_log=${path.join(root, 'php.log')}`, '-S', `127.0.0.1:${port}`, '-t', root], {
    env: { ...process.env, DB_HOST: '127.0.0.1', DB_PORT: '1' },
    stdio: 'ignore',
  });
  const saved = base;
  base = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; i < 100; i++) {
      try {
        await fetch(base);
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 50));
      }
    }
    const token = idToken('outageMember');
    for (const [name, call] of Object.entries({
      swap: () => api('swap', { token, body: OFFER }),
      clinic: () => api('clinic', { token, body: { description: 'Lá vàng', plant_name_hint: 'Ổi', region: 'south' } }),
      garden: () => garden('add_plant', token, { custom_name: 'Ổi' }),
      report: () => api('report', { body: { target_type: 'swap_offer', target_id: 'swap-01', reason: 'spam' } }),
    })) {
      const res = await call();
      assert.equal(res.json.success, false, `${name}: ${res.text}`);
      assert.ok(res.status >= 500, `${name} trả ${res.status}`);
    }
  } finally {
    base = saved;
    down.kill();
  }
});

test('search bots: full article body, no redirect script, real 404', { skip }, async () => {
  const meta = JSON.parse(fs.readFileSync(path.join(root, 'api', 'monetization_metadata.json'), 'utf8'));
  const route = Object.keys(meta.articles)[0];
  const article = await fetch(`${base}/api/og_render.php?route=${route}`);
  const html = await article.text();
  assert.equal(article.status, 200);
  assert.ok(!/<script/i.test(html), 'Trang cho bot không được có mã chuyển hướng');
  assert.ok(html.includes(`<link rel="canonical" href="https://yeutrongcay.com/${route}">`));
  if (fs.existsSync(path.join(root, 'api', 'bot_content'))) assert.ok(html.length > 6000, 'Thiếu nội dung bài');
  for (const query of ['route=vuon-uom-nhan-giong/khong-ton-tai', 'slug=khong-ton-tai']) {
    const missing = await fetch(`${base}/api/og_render.php?${query}`);
    assert.equal(missing.status, 404);
    assert.ok((await missing.text()).includes('noindex'));
  }
  assert.equal((await fetch(`${base}/api/og_render.php`)).status, 200);
});
