import type { L10n } from './cropCalendar.ts';
import type { SwapTabId } from '../features/swap/types.ts';

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

/** Giữ khớp với $swapSeo trong api/og_render.php (tests/plant-swap-engine.test.mjs kiểm tra) */
export const SWAP_SEO: Record<SwapTabId, { path: string; crumb: L10n; title: L10n; description: L10n }> = {
  marketplace: {
    path: '/trao-doi-cay',
    crumb: t('Bảng tin', 'Listings', '信息板'),
    title: t('Trao Đổi Cây, Tặng Cành Giâm và Hạt Giống Miễn Phí | Yêu Trồng Cây', 'Plant Swap in Vietnam: Free Cuttings, Seedlings and Seeds | Yeu Trong Cay', '越南植物交换：免费赠送插条、幼苗与种子 | YeuTrongCay'),
    description: t(
      'Tặng, đổi hoặc tìm cành giâm, cây con, hạt giống với người trồng cây ở 34 tỉnh, thành phố. Không thu phí, xem được trên bản đồ, liên hệ chỉ hiện khi gửi yêu cầu.',
      'Give away, swap or look for cuttings, seedlings and seeds with growers across Vietnam. No fees, map view, and contacts are shown only after a request.',
      '与越南 34 个省市的种植者赠送、交换或求购插条、幼苗和种子。不收费，可在地图上查看，发送申请后才显示联系方式。'
    ),
  },
  matcher: {
    path: '/trao-doi-cay/khop-cap-doi-cay',
    crumb: t('Gợi ý cho bạn', 'Suggestions', '为您推荐'),
    title: t('Tìm Người Có Cây Bạn Cần | Trao Đổi Cây | Yêu Trồng Cây', 'Find Who Has the Plant You Want | Plant Swap | Yeu Trong Cay', '找到拥有您想要植物的人 | 植物交换 | YeuTrongCay'),
    description: t(
      'Ghi tên cây đang tìm để đối chiếu với các tin tặng và đổi đang mở, xem những tin hợp với cây bạn đã đăng.',
      'List the plants you want and check them against open giveaways and swaps, and see which posts fit the plants you have listed.',
      '写下想找的植物，与当前赠送和交换信息比对，并查看与您已发布植物匹配的信息。'
    ),
  },
  my_swaps: {
    path: '/trao-doi-cay/tin-cua-toi',
    crumb: t('Tin của tôi', 'My swaps', '我的交换'),
    title: t('Tin và Yêu Cầu Của Tôi | Trao Đổi Cây | Yêu Trồng Cây', 'My Listings and Requests | Plant Swap | Yeu Trong Cay', '我的信息与申请 | 植物交换 | YeuTrongCay'),
    description: t('Trả lời người muốn nhận cây, theo dõi yêu cầu đã gửi, sửa hoặc gỡ tin của bạn.', 'Answer people who want your plants, follow your requests, and edit or remove your listings.', '回复想要植物的人，跟进您的申请，编辑或移除您的信息。'),
  },
  biosecurity: {
    path: '/trao-doi-cay/cach-ly-dong-goi',
    crumb: t('Cách ly, đóng gói', 'Quarantine and packing', '隔离与打包'),
    title: t('Cách Ly Cây Mới, Đóng Gói Gửi Xa, Tra Loài Xâm Hại | Yêu Trồng Cây', 'Quarantine New Plants, Pack Them for Post, Check Invasives | Yeu Trong Cay', '新植物隔离、邮寄打包与入侵物种查询 | YeuTrongCay'),
    description: t(
      'Sổ nhắc soi sâu bệnh cho cây mới trong 2 đến 3 tuần, cách gói cành giâm, cây con, củ và hạt, cùng danh mục 28 loài thực vật ngoại lai xâm hại áp dụng từ 15/12/2026.',
      'A 2 to 3 week pest check log for new plants, packing steps for cuttings, seedlings, bulbs and seeds, and Vietnam’s list of 28 invasive plants in force since 15 December 2026.',
      '新植物 2 至 3 周病虫检查记录，插条、幼苗、球根和种子的打包方法，以及 2026 年 12 月 15 日起施行的 28 种外来入侵植物名录。'
    ),
  },
};

export const SWAP_FAQS: { q: L10n; a: L10n }[] = [
  {
    q: t('Trao đổi cây ở đây có mất phí không?', 'Does swapping plants here cost anything?', '在这里交换植物要收费吗？'),
    a: t(
      'Không. Trang không thu phí và không nhận tin mua bán. Nếu gửi bưu điện, hai bên tự thỏa thuận ai trả tiền gửi. Đừng chuyển tiền trước cho người chưa gặp.',
      'No. There are no fees, and sales posts are not accepted. For posted plants, agree between yourselves who pays the postage. Do not send money in advance to someone you have not met.',
      '不收费，也不接受买卖信息。邮寄费用由双方自行商定。请勿向未见过面的人提前转账。'
    ),
  },
  {
    q: t('Ai nhìn thấy số điện thoại hoặc Zalo của tôi?', 'Who can see my phone number or Zalo?', '谁能看到我的电话或 Zalo？'),
    a: t(
      'Liên hệ không hiện trên bảng tin và bản đồ. Người gửi yêu cầu cho tin của bạn sẽ thấy ngay sau khi gửi, và bạn cũng thấy liên hệ của họ. Nếu ngại, hãy dùng một tài khoản Zalo hoặc email riêng.',
      'Your contact is not shown on the board or the map. Anyone who sends a request for your listing sees it straight away, and you see theirs. If that worries you, use a separate Zalo account or email.',
      '联系方式不会显示在信息板或地图上。向您的信息发送申请的人会立即看到，您也会看到对方的。如有顾虑，可使用单独的 Zalo 账号或邮箱。'
    ),
  },
  {
    q: t('Bản đồ có lộ địa chỉ nhà không?', 'Does the map reveal my home address?', '地图会暴露我的住址吗？'),
    a: t(
      'Không. Ghim nằm ở trung tâm tỉnh hoặc khu vực bạn ghi trong tin, trang không hỏi vị trí của máy. Vị trí GPS kèm trong ảnh được xóa trên máy bạn trước khi tải lên.',
      'No. Pins sit at the centre of the province or area you typed, and the page never asks for your device location. GPS data in photos is removed on your device before upload.',
      '不会。标记位于您填写的省市或区域中心，页面不会获取设备位置。照片中的 GPS 信息会在上传前于您的设备上清除。'
    ),
  },
  {
    q: t('Có người gửi yêu cầu thì tôi biết bằng cách nào?', 'How do I know when someone sends a request?', '有人发送申请时我怎么知道？'),
    a: t(
      'Trang chưa gửi email hay tin nhắn báo. Hãy ghé mục Tin của tôi, con số bên cạnh là số yêu cầu đang chờ bạn trả lời. Người gửi cũng có thể liên hệ thẳng với bạn.',
      'The site does not send email or text alerts yet. Visit My swaps: the number beside it shows how many requests are waiting. The sender may also contact you directly.',
      '本站暂不发送邮件或短信提醒。请查看“我的交换”，旁边的数字为待回复申请数。对方也可能直接联系您。'
    ),
  },
  {
    q: t('Tin đăng hiện trong bao lâu?', 'How long does a listing stay up?', '信息会显示多久？'),
    a: t(
      'Tin hiện 90 ngày. Từ ngày thứ 14, chủ tin có thể bấm "Cây vẫn còn" để tin lên đầu và hiện thêm 90 ngày. Tin quá hạn được ẩn khỏi bảng, chủ tin vẫn mở lại được.',
      'A listing stays up for 90 days. From day 14 the owner can press "Still available" to move it to the top and keep it for another 90 days. Expired listings are hidden, and the owner can bring them back.',
      '信息显示 90 天。第 14 天起，发布者可点击“仍然可用”，使其置顶并再显示 90 天。过期信息会隐藏，发布者可恢复。'
    ),
  },
  {
    q: t('Cây nào không được đăng?', 'Which plants cannot be listed?', '哪些植物不能发布？'),
    a: t(
      'Các loài thực vật ngoại lai xâm hại trong Thông tư 47/2026/TT-BNNMT, ví dụ mai dương, bèo tây, lược vàng, và cây lấy từ rừng tự nhiên. Tin về một số nhóm lan, sâm hoặc có từ ngữ cần kiểm tra sẽ được quản trị viên xem trước khi hiện.',
      'Invasive alien plants listed in Circular 47/2026/TT-BNNMT, such as Mimosa pigra, water hyacinth and Callisia fragrans, and plants taken from the wild. Posts about certain orchids and ginsengs, or with wording that needs checking, are reviewed by a moderator first.',
      '第 47/2026/TT-BNNMT 号通知所列的外来入侵植物（如刺轴含羞草、水葫芦、香锦竹草），以及采自野外的植物。涉及部分兰花、人参或措辞需核查的信息，将先由管理员审核。'
    ),
  },
];
