/**
 * DỊCH VỤ THÔNG BÁO NHẮC LỊCH CHĂM SÓC CÂY TRỒNG (PLANT CARE NOTIFICATION SERVICE)
 * Hệ thống: Yêu Trồng Cây (yeutrongcay.com)
 * 
 * Hỗ trợ Web Notifications API chuẩn W3C:
 * - Xin cấp quyền hiển thị thông báo trình duyệt
 * - Nhắc nhở danh sách cây cần tưới nước / bón phân hôm nay
 * - Tự động đồng bộ cấu hình vào localStorage
 */

import { GardenPlant } from '../types/index.ts';
import { dueTasks } from '../engines/garden/gardenCareEngine.ts';
import { dayKey } from '../utils/dayKey.ts';
import { tx } from '../utils/localeUtils.ts';

const STORAGE_REMINDER_KEY = 'ytc_care_reminders_enabled';
const STORAGE_LAST_NOTIFIED_KEY = 'ytc_last_care_notified_date';

/**
 * Kiểm tra xem trình duyệt có hỗ trợ Notification API không
 */
export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

/**
 * Lấy trạng thái cấp quyền hiện tại
 */
export function getNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

/**
 * Xin quyền thông báo từ người dùng
 */
export async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationSupported()) return false;

  try {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  } catch (err) {
    console.warn('Error requesting notification permission:', err);
    return false;
  }
}

/**
 * Kiểm tra xem người dùng đã bật công tắc nhắc nhở chưa
 */
export function isCareReminderEnabled(): boolean {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }
  return localStorage.getItem(STORAGE_REMINDER_KEY) === 'true';
}

/**
 * Lưu trạng thái bật/tắt nhắc nhở
 */
export function setCareReminderEnabled(enabled: boolean): void {
  localStorage.setItem(STORAGE_REMINDER_KEY, enabled ? 'true' : 'false');
}

/**
 * Gửi một thông báo tức thì lên màn hình
 */
export function sendBotanicalNotification(
  title: string,
  options?: {
    body?: string;
    icon?: string;
    tag?: string;
    onClickUrl?: string;
  }
): boolean {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  try {
    const notif = new Notification(title, {
      body: options?.body || '',
      icon: options?.icon || 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=192&q=80',
      tag: options?.tag || 'ytc-care-reminder',
    });

    notif.onclick = () => {
      window.focus();
      if (options?.onClickUrl) {
        window.location.href = options.onClickUrl;
      }
      notif.close();
    };

    return true;
  } catch (err) {
    console.warn('Failed to dispatch notification:', err);
    return false;
  }
}

/**
 * Quét danh sách cây trong vườn và gửi thông báo nhắc lịch nếu có cây khát nước
 */
export function checkAndNotifyCareTasks(plants: GardenPlant[]): void {
  if (!isCareReminderEnabled()) return;

  // Mỗi ngày chỉ gửi 1 thông báo tổng hợp để tránh làm phiền người dùng
  const today = dayKey();
  if (localStorage.getItem(STORAGE_LAST_NOTIFIED_KEY) === today) return;

  const tasks = dueTasks(plants, today).filter((t) => t.type === 'water');
  if (tasks.length === 0) return;

  const count = tasks.length;
  const names = tasks.slice(0, 2).map((t) => t.plant.custom_name).join(', ');
  const more = count - 2;
  const sent = sendBotanicalNotification(
    tx({
      vi: `Hôm nay có ${count} chậu đến hạn tưới`,
      en: `${count} ${count === 1 ? 'plant is' : 'plants are'} due for water today`,
      zh: `今天有${count}盆植物该浇水了`
    }),
    {
      body: more > 0
        ? tx({ vi: `${names} và ${more} chậu khác. Bấm để mở danh sách.`, en: `${names} and ${more} more. Tap to open the list.`, zh: `${names}等，另有${more}盆。点击查看清单。` })
        : tx({ vi: `${names}. Bấm để mở danh sách.`, en: `${names}. Tap to open the list.`, zh: `${names}。点击查看清单。` }),
      tag: 'daily-water-reminder',
      onClickUrl: '/vuon-cua-toi',
    }
  );
  if (sent) localStorage.setItem(STORAGE_LAST_NOTIFIED_KEY, today);
}
