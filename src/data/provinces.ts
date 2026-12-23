/**
 * 34 tỉnh, thành phố của Việt Nam từ ngày 1/7/2025.
 * `old` là tên các tỉnh cũ (tiếng Anh, trùng labelEn trong VIETNAM_H8_COORDINATES) nay thuộc tỉnh đó,
 * để tin ghi địa danh cũ vẫn lọc đúng.
 */
export interface Province {
  vi: string;
  en: string;
  zh: string;
  region: 'north' | 'central' | 'south';
  old: string[];
}

const p = (region: Province['region'], vi: string, en: string, zh: string, ...merged: string[]): Province => ({ vi, en, zh, region, old: [en, ...merged] });

export const PROVINCES: Province[] = [
  p('north', 'Hà Nội', 'Hanoi', '河内'),
  p('north', 'Hải Phòng', 'Hai Phong', '海防', 'Hai Duong'),
  p('north', 'Bắc Ninh', 'Bac Ninh', '北宁', 'Bac Giang'),
  p('north', 'Cao Bằng', 'Cao Bang', '高平'),
  p('north', 'Điện Biên', 'Dien Bien', '奠边'),
  p('north', 'Hưng Yên', 'Hung Yen', '兴安', 'Thai Binh'),
  p('north', 'Lai Châu', 'Lai Chau', '莱州'),
  p('north', 'Lạng Sơn', 'Lang Son', '谅山'),
  p('north', 'Lào Cai', 'Lao Cai', '老街', 'Yen Bai'),
  p('north', 'Ninh Bình', 'Ninh Binh', '宁平', 'Ha Nam', 'Nam Dinh'),
  p('north', 'Phú Thọ', 'Phu Tho', '富寿', 'Vinh Phuc', 'Hoa Binh'),
  p('north', 'Quảng Ninh', 'Quang Ninh', '广宁'),
  p('north', 'Sơn La', 'Son La', '山罗'),
  p('north', 'Thái Nguyên', 'Thai Nguyen', '太原', 'Bac Kan'),
  p('north', 'Tuyên Quang', 'Tuyen Quang', '宣光', 'Ha Giang'),
  p('central', 'Đà Nẵng', 'Da Nang', '岘港', 'Quang Nam'),
  p('central', 'Huế', 'Hue', '顺化'),
  p('central', 'Đắk Lắk', 'Dak Lak', '得乐', 'Phu Yen'),
  p('central', 'Gia Lai', 'Gia Lai', '嘉莱', 'Binh Dinh'),
  p('central', 'Hà Tĩnh', 'Ha Tinh', '河静'),
  p('central', 'Khánh Hòa', 'Khanh Hoa', '庆和', 'Ninh Thuan'),
  p('central', 'Lâm Đồng', 'Lam Dong', '林同', 'Dak Nong', 'Binh Thuan'),
  p('central', 'Nghệ An', 'Nghe An', '乂安'),
  p('central', 'Quảng Ngãi', 'Quang Ngai', '广义', 'Kon Tum'),
  p('central', 'Quảng Trị', 'Quang Tri', '广治', 'Quang Binh'),
  p('central', 'Thanh Hóa', 'Thanh Hoa', '清化'),
  p('south', 'TP.HCM', 'Ho Chi Minh City', '胡志明市', 'Binh Duong', 'Ba Ria - Vung Tau'),
  p('south', 'Cần Thơ', 'Can Tho', '芹苴', 'Hau Giang', 'Soc Trang'),
  p('south', 'An Giang', 'An Giang', '安江', 'Kien Giang'),
  p('south', 'Cà Mau', 'Ca Mau', '金瓯', 'Bac Lieu'),
  p('south', 'Đồng Nai', 'Dong Nai', '同奈', 'Binh Phuoc'),
  p('south', 'Đồng Tháp', 'Dong Thap', '同塔', 'Tien Giang'),
  p('south', 'Tây Ninh', 'Tay Ninh', '西宁', 'Long An'),
  p('south', 'Vĩnh Long', 'Vinh Long', '永隆', 'Ben Tre', 'Tra Vinh'),
];
