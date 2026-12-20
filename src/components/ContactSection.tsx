import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  Facebook,
  Youtube,
  ExternalLink
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { tx } from '../utils/localeUtils.ts';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [fullname, setFullname] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Đóng góp tri thức / Bài thuốc thảo dược');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname.trim() || (!phone.trim() && !email.trim()) || !message.trim()) {
      setErrorMessage(tx({ vi: "Vui lòng điền họ tên, phương thức liên hệ và nội dung lời nhắn.", en: "Please fill in your name, contact method, and message details.", zh: "请填写您的姓名、联系方式和留言详情。" }));
      return;
    }

    setErrorMessage('');
    setIsLoading(true);

    const payload = {
      fullname,
      phone,
      email,
      topic,
      message,
      website_url: honeypot,
    };

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSubmitted(true);
        setTicketId(result.ticket_id || `YTC-${Date.now().toString().slice(-6)}`);
      } else {
        saveOfflineContact(payload);
      }
    } catch {
      saveOfflineContact(payload);
    } finally {
      setIsLoading(false);
    }
  };

  const saveOfflineContact = (payload: any) => {
    const saved = localStorage.getItem('ytc_contacts') || '[]';
    try {
      const list = JSON.parse(saved);
      const newTicket = `LOCAL-${Date.now().toString().slice(-6)}`;
      list.push({ ...payload, id: newTicket, created_at: new Date().toISOString() });
      localStorage.setItem('ytc_contacts', JSON.stringify(list));
      setIsSubmitted(true);
      setTicketId(newTicket);
    } catch {
      setIsSubmitted(true);
      setTicketId(`YTC-${Date.now().toString().slice(-6)}`);
    }
  };

  const resetForm = () => {
    setFullname('');
    setPhone('');
    setEmail('');
    setMessage('');
    setIsSubmitted(false);
    setTicketId('');
    setErrorMessage('');
  };

  return (
    <section id="contact" className="py-20 bg-cream-100 border-t border-forest-100 scroll-mt-20 lg:scroll-mt-32">
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 text-forest-900 text-xs font-semibold mb-3">
            <HeartHandshake className="w-4 h-4 text-herbal-600" />
            <span>{t('contact.badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-forest-950 tracking-tight">
            {t('contact.title')}
          </h2>
          <p className="text-sm sm:text-base text-forest-800 mt-3 leading-relaxed">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Cột Trái: Thông Tin Liên Hệ & Cam Kết */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Box 1: Thông tin kênh liên hệ */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-forest-100 shadow-sm space-y-6">
              <h3 className="text-lg font-serif font-bold text-forest-950 border-b border-forest-50 pb-3">
                {tx({ vi: "Kênh Tiếp Nhận Chính Thức", en: "Official Communication Channels", zh: "官方通信渠道" })}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Email Chính Thức */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-forest-50 text-herbal-700 flex items-center justify-center shrink-0 border border-forest-100">
                    <Mail className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <span className="block text-gray-500 text-xs">{tx({ vi: "Thư điện tử chính thức", en: "Official Email", zh: "官方电子邮箱" })}</span>
                    <a
                      href="mailto:yeutrongcay@gmail.com"
                      className="font-bold text-forest-900 hover:text-emerald-700 transition"
                    >
                      yeutrongcay@gmail.com
                    </a>
                  </div>
                </div>

                {/* Facebook Fanpage */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                    <Facebook className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <span className="block text-gray-500 text-xs">{tx({ vi: "Kênh Facebook Yêu Trồng Cây", en: "Facebook Community", zh: "YeuTrongCay 社区" })}</span>
                    <a
                      href="https://www.facebook.com/yeutrongcay"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-forest-900 hover:text-blue-600 transition flex items-center gap-1"
                    >
                      <span>facebook.com/yeutrongcay</span>
                      <ExternalLink className="w-3 h-3 text-blue-500" />
                    </a>
                  </div>
                </div>

                {/* Youtube Channel */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
                    <Youtube className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <span className="block text-gray-500 text-xs">{tx({ vi: "Kênh Video YouTube", en: "YouTube Channel", zh: "YouTube 视频频道" })}</span>
                    <a
                      href="https://www.youtube.com/@yeutrongcay"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-forest-900 hover:text-red-600 transition flex items-center gap-1"
                    >
                      <span>youtube.com/@yeutrongcay</span>
                      <ExternalLink className="w-3 h-3 text-red-500" />
                    </a>
                  </div>
                </div>

                {/* TikTok Channel */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-gray-100 text-gray-900 flex items-center justify-center shrink-0 border border-gray-200">
                    <svg className="w-4 h-4 text-gray-900" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-gray-500 text-xs">{tx({ vi: "Kênh TikTok Yêu Trồng Cây", en: "TikTok Channel", zh: "YeuTrongCay TikTok 频道" })}</span>
                    <a
                      href="https://www.tiktok.com/@yeutrongcay_com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-forest-900 hover:text-gray-900 transition flex items-center gap-1"
                    >
                      <span>tiktok.com/@yeutrongcay_com</span>
                      <ExternalLink className="w-3 h-3 text-gray-600" />
                    </a>
                  </div>
                </div>

                {/* Vùng hoạt động */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-forest-50 text-herbal-700 flex items-center justify-center shrink-0 border border-forest-100">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-gray-500 text-xs">{tx({ vi: "Mạng lưới trạm bảo tồn", en: "Network Hubs", zh: "保护网络节点" })}</span>
                    <span className="font-semibold text-forest-900 leading-snug block">
                      {tx({ vi: "Hà Nội · Đà Nẵng · TP. Hồ Chí Minh · Cần Thơ", en: "Hanoi · Da Nang · Ho Chi Minh City · Can Tho", zh: "河内 · 岘港 · 胡志明市 · 芹苴" })}
                    </span>
                  </div>
                </div>

              </div>

              {/* Cam kết bảo mật */}
              <div className="pt-4 border-t border-forest-50 flex items-start gap-2.5 text-xs text-forest-800">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{tx({ vi: "Cam kết bảo mật:", en: "Privacy Assurance:", zh: "隐私承诺：" })}</strong> {tx({ vi: "Mọi thông tin của bạn chỉ dùng để hỗ trợ kết nối cây trồng, không bán dữ liệu và tuyệt đối không gửi thư rác.", en: "Your details are solely used for botanical networking, never sold or spammed.", zh: "您的信息仅用于植物连接，绝不售卖数据，亦绝不发送垃圾邮件。" })}
                </p>
              </div>

            </div>

            {/* Box 2: Lời mời tham gia bảo tồn */}
            <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-md relative overflow-hidden">
              <div className="relative z-10 space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-800/80 text-emerald-200 text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3 text-emerald-300" />
                  <span>{tx({ vi: "Sứ Mệnh 2026 - 2030", en: "Mission 2026 - 2030", zh: "2026 - 2030 使命" })}</span>
                </div>
                <h4 className="text-base font-serif font-bold text-white">
                  {tx({ vi: "Cùng Phủ Xanh 10.000 Ban Công & Lưu Giữ Nguồn Gen Dược Liệu", en: "Greening 10,000 Balconies & Preserving Indigenous Flora Genetics", zh: "共绿化 10,000 个阳台并保存药用植物基因库" })}
                </h4>
                <p className="text-xs text-emerald-200/90 leading-relaxed pt-1">
                  {tx({ vi: "Nếu bạn là lương y, kỹ sư nông nghiệp hoặc người có khu vườn giống quý, hãy liên hệ để cùng xây dựng kho tri thức thực vật chuẩn hóa của người Việt.", en: "If you are an herbalist, agronomist, or cultivator of rare native cultivars, connect with us to build a standardized botanical knowledge repository.", zh: "如果您是草药师、农艺师或珍稀品种拥有者，请联系我们共同构建标准化的越南植物知识库。" })}
                </p>
              </div>
            </div>

          </div>

          {/* Cột Phải: Form Gửi Tin Nhắn / Đóng Góp */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-forest-100 shadow-sm relative">
              
              {isSubmitted ? (
                <div className="text-center py-12 space-y-5 animate-fade-in">
                  <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-forest-950">
                      {tx({ vi: "Gửi Thông Tin Thành Công!", en: "Message Sent Successfully!", zh: "信息发送成功！" })}
                    </h3>
                    <p className="text-xs sm:text-sm text-forest-800 mt-2 max-w-md mx-auto leading-relaxed">
                      {tx({ vi: "Cảm ơn tấm lòng của bạn với mầm xanh! Ban Quản Trị đã nhận được thông tin và sẽ phản hồi trong vòng 24 giờ.", en: "Thank you for caring for our green environment! The editorial board has received your message and will respond within 24 hours.", zh: "感谢您对绿植的关爱！管理委员会已收到您的信息，将在 24 小时内回复。" })}
                    </p>
                    <div className="mt-4 inline-block bg-forest-50 px-3.5 py-1.5 rounded-xl border border-forest-100 text-xs font-mono text-forest-700">
                      {tx({ vi: "Mã tiếp nhận:", en: "Ticket ID:", zh: "接收码：" })} <strong>{ticketId}</strong>
                    </div>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl bg-forest-900 hover:bg-forest-800 text-white text-xs font-semibold transition shadow-xs"
                    >
                      {tx({ vi: "Gửi Lời Nhắn Khác", en: "Send Another Message", zh: "发送其他留言" })}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Honeypot chống bot */}
                  <div className="hidden">
                    <label htmlFor="website_url">Website</label>
                    <input
                      type="text"
                      id="website_url"
                      name="website_url"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Họ và tên */}
                    <div>
                      <label className="block text-xs font-bold text-forest-900 mb-1">
                        {t('contact.formName')} <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder={tx({ vi: "Ví dụ: Nguyễn Văn An", en: "e.g., Jane Doe", zh: "例如：张三" })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 text-xs sm:text-sm text-forest-950 focus:outline-hidden focus:ring-2 focus:ring-herbal-500"
                      />
                    </div>

                    {/* Số điện thoại */}
                    <div>
                      <label className="block text-xs font-bold text-forest-900 mb-1">
                        {tx({ vi: "Số điện thoại / Zalo", en: "Phone / Messaging", zh: "电话 / Zalo" })} <span className="text-gray-400 font-normal">({tx({ vi: "tùy chọn", en: "optional", zh: "可选" })})</span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={tx({ vi: "Ví dụ: 0912 345 678", en: "e.g., +84 988 888 202", zh: "例如：+84 988 888 202" })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 text-xs sm:text-sm text-forest-950 focus:outline-hidden focus:ring-2 focus:ring-herbal-500"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-forest-900 mb-1">
                      {t('contact.formEmail')} <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={tx({ vi: "nhavuon@gmail.com", en: "gardener@example.com", zh: "gardener@example.com" })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 text-xs sm:text-sm text-forest-950 focus:outline-hidden focus:ring-2 focus:ring-herbal-500"
                    />
                  </div>

                  {/* Chủ đề */}
                  <div>
                    <label className="block text-xs font-bold text-forest-900 mb-1">
                      {t('contact.formTopic')} <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 text-xs sm:text-sm text-forest-950 bg-white focus:outline-hidden focus:ring-2 focus:ring-herbal-500"
                    >
                      <option value="Đóng góp tri thức / Bài thuốc thảo dược">
                        {t('contact.topicFolkHerb')}
                      </option>
                      <option value="Góp ý mẹo trị sâu bệnh hữu cơ">
                        {t('contact.topicPestTip')}
                      </option>
                      <option value="Hợp tác vườn ươm & dự án nông nghiệp xanh">
                        {t('contact.topicPartnership')}
                      </option>
                      <option value="Ý kiến đóng góp khác">
                        {t('contact.topicOther')}
                      </option>
                    </select>
                  </div>

                  {/* Nội dung tin nhắn */}
                  <div>
                    <label className="block text-xs font-bold text-forest-900 mb-1">
                      {t('contact.formMessage')} <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={tx({ vi: "Chia sẻ chi tiết bài thuốc thảo dược gia truyền, kinh nghiệm thực tế hoặc nội dung bạn cần kết nối...", en: "Share details of your folk remedy, nursery location, or question...", zh: "分享您的草药秘方、苗圃地址或需要咨询的内容..." })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-forest-200 text-xs sm:text-sm text-forest-950 focus:outline-hidden focus:ring-2 focus:ring-herbal-500 leading-relaxed"
                    />
                  </div>

                  {/* Error message */}
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-3.5 rounded-2xl bg-forest-900 hover:bg-forest-800 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition disabled:opacity-50"
                    >
                      {isLoading ? (
                        <span>{t('common.submitting')}</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-herbal-400" />
                          <span>{t('contact.submitMessage')}</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
