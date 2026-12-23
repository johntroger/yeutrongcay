/** Gọi api/swap.php. Lỗi được đổi sang ngôn ngữ của người xem theo `code` máy chủ trả về */
import type { SwapOffer } from '../types/index.ts';
import type { SwapOfferDraft, SwapRequest, SwapRequestStatus } from '../features/swap/types.ts';
import { normalizeSwapImage } from '../engines/swap/swapEngine.ts';
import { isSampleOfferId } from '../data/swapOffers.ts';
import { tx } from '../utils/localeUtils.ts';
import { authFetch, authPostJson, saveErrorText } from './authFetch.ts';
import { getOwnerTokensMap } from './swapStoreService.ts';

const URL_SWAP = '/api/swap.php';

export class SwapApiError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = 'SwapApiError';
    this.code = code;
  }
}

interface Reply {
  success?: boolean;
  code?: string;
  message?: string;
  species?: string;
  available?: number;
  data?: unknown;
  points_awarded?: number;
  updated_offer?: SwapOffer | null;
}

function errorText(r: Reply): string {
  switch (r.code) {
    case 'rate_limited':
      return tx({ vi: 'Bạn đã gửi khá nhiều trong thời gian ngắn. Vui lòng thử lại sau 15 phút.', en: 'You have sent quite a few in a short time. Please try again in 15 minutes.', zh: '短时间内提交过多，请 15 分钟后再试。' });
    case 'offer_gone':
      return tx({ vi: 'Tin này không còn trên bảng tin.', en: 'This listing is no longer available.', zh: '该信息已不存在。' });
    case 'own_offer':
      return tx({ vi: 'Đây là tin của bạn nên không cần gửi yêu cầu.', en: 'This is your own listing, so there is nothing to request.', zh: '这是您自己的信息，无需申请。' });
    case 'offer_closed':
      return tx({ vi: 'Tin này vừa hết suất.', en: 'This listing has just run out.', zh: '该信息的份额刚刚用完。' });
    case 'not_enough':
      return tx({ vi: `Chỉ còn ${r.available ?? 0} suất, ít hơn số bạn chọn.`, en: `Only ${r.available ?? 0} left, fewer than requested.`, zh: `仅剩 ${r.available ?? 0} 份，少于所需数量。` });
    case 'already_requested':
      return tx({ vi: 'Bạn đã gửi yêu cầu cho tin này rồi. Xem lại trong mục Tin của tôi.', en: 'You already sent a request for this listing. See it under My swaps.', zh: '您已申请过该信息，请在“我的交换”中查看。' });
    case 'status_changed':
      return tx({ vi: 'Yêu cầu này vừa đổi trạng thái ở nơi khác. Vui lòng tải lại trang.', en: 'This request was changed elsewhere. Please reload the page.', zh: '该申请的状态已在别处更改，请刷新页面。' });
    case 'forbidden':
      return tx({ vi: 'Trình duyệt này không giữ quyền sửa tin. Hãy dùng đúng tài khoản hoặc máy đã đăng tin.', en: 'This browser cannot change the listing. Use the account or device that posted it.', zh: '此浏览器无权修改该信息，请使用发布时的账号或设备。' });
    case 'missing_fields':
      return tx({ vi: 'Vui lòng điền đủ các ô bắt buộc.', en: 'Please fill in every required field.', zh: '请填写所有必填项。' });
    case 'invasive_species':
      return tx({ vi: r.message || '', en: 'This plant is on the national list of invasive alien species, so it cannot be posted here.', zh: '该植物属于国家外来入侵物种名录，本站不接受发布。' });
    case 'moderation':
      return tx({ vi: r.message || '', en: 'The text mentions something this site does not accept. Please edit it and try again.', zh: '内容含有本站不接受的信息，请修改后重试。' });
    default:
      return saveErrorText(r.message);
  }
}

async function post(body: Record<string, unknown>): Promise<Reply> {
  let res: Response;
  let json: Reply;
  try {
    res = await authPostJson(URL_SWAP, body);
    json = await res.json();
  } catch {
    throw new SwapApiError('network', saveErrorText());
  }
  if (!res.ok || !json.success) throw new SwapApiError(json.code || 'error', errorText(json));
  return json;
}

const clean = (o: SwapOffer): SwapOffer => ({ ...o, image_url: normalizeSwapImage(o.image_url) });
const list = <T,>(r: Reply): T[] => (Array.isArray(r.data) ? (r.data as T[]) : []);
const tokenOf = (id: string): string | undefined => getOwnerTokensMap()[id];
const myTokens = (): string[] => Object.values(getOwnerTokensMap()).slice(0, 50);

/** Bảng tin công khai. Ném lỗi khi không kết nối được, không thay bằng tin mẫu */
export async function fetchSwapOffers(offerId?: string): Promise<SwapOffer[]> {
  const res = await authFetch(URL_SWAP + (offerId ? `?offer_id=${encodeURIComponent(offerId)}` : ''), { headers: { Accept: 'application/json' } });
  const json = (await res.json()) as Reply;
  if (!res.ok || !json.success) throw new SwapApiError(json.code || 'error', errorText(json));
  return list<SwapOffer>(json).filter((o) => !isSampleOfferId(o.id)).map(clean);
}

export const fetchMyOffers = async (): Promise<SwapOffer[]> => list<SwapOffer>(await post({ action: 'list_mine', owner_tokens: myTokens() })).map(clean);

export const fetchSwapRequests = async (): Promise<SwapRequest[]> => list<SwapRequest>(await post({ action: 'list_requests', owner_tokens: myTokens() }));

export async function createOffer(draft: SwapOfferDraft & { user_avatar?: string }, ownerToken: string): Promise<{ offer: SwapOffer; points: number }> {
  const r = await post({ action: 'create', ...draft, owner_token: ownerToken });
  return { offer: clean(r.data as SwapOffer), points: Number(r.points_awarded || 0) };
}

export async function updateOffer(id: string, change: Partial<SwapOfferDraft> & { quantity_available?: number; fulfillment_status?: string }): Promise<SwapOffer> {
  return clean((await post({ action: 'update_offer', ...change, id, owner_token: tokenOf(id) })).data as SwapOffer);
}

export const renewOffer = async (id: string): Promise<SwapOffer> => clean((await post({ action: 'renew_offer', id, owner_token: tokenOf(id) })).data as SwapOffer);

export const deleteOffer = async (id: string): Promise<void> => {
  await post({ action: 'delete_offer', id, owner_token: tokenOf(id) });
};

export interface SwapRequestInput {
  offer_id: string;
  requester_name: string;
  requester_contact: string;
  offered_in_return: string;
  quantity_requested: number;
  delivery_choice: 'meetup' | 'postal_ship';
  message: string;
}

export const sendRequest = async (input: SwapRequestInput): Promise<SwapRequest> => (await post({ action: 'request_swap', ...input })).data as SwapRequest;

export async function setRequestStatus(req: SwapRequest, status: SwapRequestStatus): Promise<{ offer: SwapOffer | null; points: number }> {
  const r = await post({ action: 'update_request_status', request_id: req.id, status, owner_token: tokenOf(req.offer_id) });
  return { offer: r.updated_offer ? clean(r.updated_offer) : null, points: Number(r.points_awarded || 0) };
}
