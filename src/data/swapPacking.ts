/** Cách đóng gói theo loại giống. Là kinh nghiệm làm vườn thông thường, không phải số liệu thí nghiệm */
import type { L10n } from './cropCalendar.ts';
import type { SwapItemFormat } from '../features/swap/types.ts';

export interface PackingGuide {
  far: L10n;
  materials: L10n[];
  steps: L10n[];
  avoid: L10n;
}

const t = (vi: string, en: string, zh: string): L10n => ({ vi, en, zh });

export const PACKING_GUIDES: Record<SwapItemFormat, PackingGuide> = {
  cutting: {
    far: t('Gửi xa được nếu đi nhanh. Chọn dịch vụ giao trong 1 đến 3 ngày.', 'Can travel if it is quick. Choose a service that delivers in 1 to 3 days.', '走得快就能远寄，请选 1 至 3 天送达的服务。'),
    materials: [
      t('Khăn giấy ẩm đã vắt ráo', 'Damp paper towel, wrung out', '拧干的湿纸巾'),
      t('Túi nhỏ bọc phần gốc cành', 'Small bag for the cut ends', '包住枝条基部的小袋'),
      t('Giấy báo khô và hộp cứng', 'Dry newspaper and a stiff box', '干报纸和硬纸盒'),
    ],
    steps: [
      t('Cắt cành lúc sáng sớm, bỏ bớt lá phía dưới.', 'Take cuttings early in the morning and strip the lower leaves.', '清晨剪枝，去掉下部叶片。'),
      t('Quấn khăn giấy ẩm quanh gốc cành rồi buộc túi kín phần gốc, chừa lá ra ngoài.', 'Wrap the cut ends in the damp towel and tie the bag around them, leaving the leaves outside.', '用湿纸巾包住基部并扎袋，叶片露在外面。'),
      t('Cuộn cả bó trong giấy báo khô, chèn chặt trong hộp.', 'Roll the bundle in dry newspaper and pack it snugly in the box.', '整束用干报纸卷好，塞紧在盒内。'),
    ],
    avoid: t('Đừng phun nước vào túi kín có lá, lá bị hấp hơi sẽ thối.', 'Do not mist leaves inside a sealed bag; trapped moisture rots them.', '不要往装有叶片的密封袋里喷水，闷湿会烂叶。'),
  },
  seedling: {
    far: t('Gửi xa được nhưng dễ dập. Nên gửi đầu tuần để cây không nằm kho cuối tuần.', 'Can travel but bruises easily. Send early in the week so it does not sit in a depot over the weekend.', '可远寄但易受损，最好周初寄出，避免周末滞留仓库。'),
    materials: [
      t('Màng bọc hoặc túi buộc miệng bầu đất', 'Wrap or a bag to close the top of the pot', '封住盆土的保鲜膜或袋子'),
      t('Ống giấy cứng hoặc chai nhựa cắt dọc che thân cây', 'A card tube or cut bottle to shield the stem', '保护茎干的硬纸筒或剖开的塑料瓶'),
      t('Hộp cao hơn cây, có lỗ thoáng', 'A box taller than the plant, with air holes', '比植株高且有透气孔的纸箱'),
    ],
    steps: [
      t('Ngừng tưới từ hôm trước để đất ẩm nhẹ, không nhão.', 'Stop watering the day before so the soil is moist, not wet.', '提前一天停水，让土微湿不泥泞。'),
      t('Bọc kín mặt bầu để đất không đổ lên lá.', 'Cover the soil so it cannot spill onto the leaves.', '封住土面，防止泥土撒到叶上。'),
      t('Che thân cây rồi dán cố định đáy bầu vào hộp.', 'Shield the stem and tape the pot to the bottom of the box.', '护好茎干，把盆底粘牢在箱底。'),
    ],
    avoid: t('Đừng gửi cây vừa thay chậu, rễ chưa bám đất.', 'Do not send a plant that was just repotted; its roots have not settled.', '刚换盆的苗不要寄，根还没扎稳。'),
  },
  seed: {
    far: t('Dễ gửi nhất, đi bưu điện thường cũng được.', 'The easiest to send; ordinary post is fine.', '最容易邮寄，普通邮件即可。'),
    materials: [
      t('Phong bì giấy nhỏ cho từng giống', 'A small paper envelope for each variety', '每个品种一个小纸袋'),
      t('Nhãn ghi tên giống và ngày thu hạt', 'A label with the variety and harvest date', '写明品种和采收日期的标签'),
      t('Hai tấm bìa cứng để kẹp', 'Two pieces of stiff card', '两片硬纸板'),
    ],
    steps: [
      t('Phơi hạt trong bóng râm đến khi khô hẳn.', 'Dry the seeds fully in the shade.', '种子放阴凉处彻底晾干。'),
      t('Chia vào phong bì, ghi nhãn từng gói.', 'Divide into envelopes and label each one.', '分装入纸袋并逐一贴标签。'),
      t('Kẹp giữa hai tấm bìa trước khi bỏ vào bao thư.', 'Sandwich between the card before mailing.', '用硬纸板夹好再装入信封。'),
    ],
    avoid: t('Đừng cho hạt còn ẩm vào túi nilon kín, hạt sẽ mốc.', 'Do not seal damp seeds in plastic; they go mouldy.', '未干的种子不要密封在塑料袋里，会发霉。'),
  },
  bulb: {
    far: t('Gửi xa tốt nếu củ đã khô mặt.', 'Travels well once the surface is dry.', '表面干燥后适合远寄。'),
    materials: [
      t('Giấy báo khô', 'Dry newspaper', '干报纸'),
      t('Hộp giấy có lỗ thoáng', 'A box with air holes', '有透气孔的纸盒'),
      t('Nhãn ghi tên giống', 'A label with the variety', '品种标签'),
    ],
    steps: [
      t('Phủi sạch đất ướt, cắt bỏ phần thối.', 'Brush off wet soil and cut away anything rotten.', '刷掉湿土，切除腐烂部分。'),
      t('Để nơi thoáng đến khi vết cắt khô mặt.', 'Leave in an airy spot until the cuts are dry.', '放通风处至切口干燥。'),
      t('Quấn riêng từng củ rồi xếp kín hộp.', 'Wrap each one separately and fill the box.', '逐个包好，填满纸盒。'),
    ],
    avoid: t('Đừng gửi củ vừa đào còn ướt trong thùng kín.', 'Do not send freshly dug wet bulbs in a sealed box.', '刚挖出还湿的块茎不要装入密封箱。'),
  },
  potted: {
    far: t('Nên trao tận tay. Chậu nặng gửi xa dễ gãy cành và tốn phí.', 'Best handed over in person. Heavy pots break and cost a lot to ship.', '最好当面交接。盆重，远寄易折且运费高。'),
    materials: [
      t('Thùng hoặc khay cứng vừa chậu', 'A sturdy box or tray that fits the pot', '大小合适的硬箱或托盘'),
      t('Bìa cứng che mặt đất', 'Card to cover the soil', '遮盖土面的硬纸板'),
      t('Giấy vo để chèn quanh chậu', 'Crumpled paper to fill the gaps', '填充空隙的废纸团'),
    ],
    steps: [
      t('Cắt bớt cành vươn dài và hoa tàn.', 'Trim long shoots and spent flowers.', '剪去徒长枝和残花。'),
      t('Úp bìa quanh gốc cây, dán lại để đất không đổ.', 'Fit the card around the stem and tape it so soil stays in.', '把纸板围在茎基部并粘牢，防止撒土。'),
      t('Chèn chặt quanh chậu, ghi rõ chiều đặt đứng.', 'Pack tightly around the pot and mark which way is up.', '盆周塞紧，标明向上方向。'),
    ],
    avoid: t('Đừng tưới đẫm ngay trước khi chở.', 'Do not water heavily just before moving it.', '搬运前不要浇透水。'),
  },
};
