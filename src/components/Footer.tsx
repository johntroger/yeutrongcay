import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight, Mail, Facebook, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.tsx';

interface FooterProps {
  onOpenPrivacy?: () => void;
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPrivacy, onOpenContact }) => {
  const { t, tx } = useLanguage();

  return (
    <footer className="bg-forest-950 text-white border-t border-forest-900 pt-16 pb-12">
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-forest-900 text-xs sm:text-sm">
          
          {/* Col 1: Brand Logo & Mission */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" target="_blank" rel="noopener noreferrer" className="bg-white p-2.5 rounded-2xl inline-block shadow-sm hover:opacity-95 transition">
              <img
                src="/logo.jpg"
                alt={tx({
                  vi: 'Yêu Trồng Cây - Design your life',
                  en: 'Yeu Trong Cay - Design your green life',
                  zh: 'YeuTrongCay - 打造您的绿色生活',
                })}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-forest-200/80 leading-relaxed text-xs">
              {t('footer.aboutBrand')}
            </p>
            <div className="flex flex-col items-start gap-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
              >
                <span>{t('footer.aboutLink')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/founder"
                className="inline-flex items-center gap-1 text-xs font-semibold text-forest-200 hover:text-emerald-300 transition"
              >
                <span>{t('footer.founderLink')}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Official Contact Info */}
            <div className="pt-2 space-y-2 border-t border-forest-900/80 text-xs">
              <a
                href="mailto:yeutrongcay@gmail.com"
                className="text-forest-300 hover:text-emerald-400 transition flex items-center gap-1.5"
                title={tx({
                  vi: 'Gửi thư điện tử tới Yêu Trồng Cây',
                  en: 'Email Yeu Trong Cay',
                  zh: '发送邮件至 YeuTrongCay',
                })}
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="font-mono text-xs">yeutrongcay@gmail.com</span>
              </a>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://www.facebook.com/yeutrongcay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-xl bg-forest-900 hover:bg-blue-600 text-forest-300 hover:text-white flex items-center justify-center transition border border-forest-800"
                  title={tx({
                    vi: 'Facebook Yêu Trồng Cây',
                    en: 'Yeu Trong Cay on Facebook',
                    zh: 'YeuTrongCay Facebook',
                  })}
                >
                  <Facebook className="w-4 h-4" />
                </a>

                <a
                  href="https://www.youtube.com/@yeutrongcay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-xl bg-forest-900 hover:bg-red-600 text-forest-300 hover:text-white flex items-center justify-center transition border border-forest-800"
                  title={tx({
                    vi: 'Kênh YouTube @yeutrongcay',
                    en: 'YouTube Channel @yeutrongcay',
                    zh: 'YouTube 频道 @yeutrongcay',
                  })}
                >
                  <Youtube className="w-4 h-4" />
                </a>

                <a
                  href="https://www.tiktok.com/@yeutrongcay_com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-xl bg-forest-900 hover:bg-gray-900 text-forest-300 hover:text-white flex items-center justify-center transition border border-forest-800"
                  title="TikTok @yeutrongcay_com"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">
              {t('footer.columnEcosystem')}
            </h4>
            <ul className="space-y-2 text-forest-200/80 text-xs">
              <li>
                <Link to="/thao-duoc" target="_blank" rel="noopener noreferrer" className="hover:text-herbal-400 transition flex items-center gap-1">
                  <span>{t('footer.linkHerbs')}</span>
                  <ArrowUpRight className="w-3 h-3 text-herbal-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/cay-an-trai" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition flex items-center gap-1">
                  <span>{t('footer.linkFruits')}</span>
                  <ArrowUpRight className="w-3 h-3 text-amber-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/cay-canh" target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition flex items-center gap-1">
                  <span>{t('footer.linkOrnamentals')}</span>
                  <ArrowUpRight className="w-3 h-3 text-purple-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/khong-gian-xanh" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition flex items-center gap-1">
                  <span>{t('footer.linkSpace')}</span>
                  <ArrowUpRight className="w-3 h-3 text-cyan-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/sang-che-tai-che" target="_blank" rel="noopener noreferrer" className="hover:text-lime-400 transition flex items-center gap-1">
                  <span>{t('footer.linkRecycle')}</span>
                  <ArrowUpRight className="w-3 h-3 text-lime-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/am-thuc-duoc-thien" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition flex items-center gap-1">
                  <span>{t('footer.linkCulinary')}</span>
                  <ArrowUpRight className="w-3 h-3 text-rose-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/vuon-quoc-gia" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition flex items-center gap-1">
                  <span>{t('footer.linkForest')}</span>
                  <ArrowUpRight className="w-3 h-3 text-teal-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/cay-da-dung" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition flex items-center gap-1">
                  <span>{t('footer.linkMultipurpose')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/dac-huu-viet-nam" target="_blank" rel="noopener noreferrer" className="hover:text-rose-400 transition flex items-center gap-1">
                  <span>{t('footer.linkEndemic')}</span>
                  <ArrowUpRight className="w-3 h-3 text-rose-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/bao-quan-rau-cu-qua" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition flex items-center gap-1">
                  <span>{t('footer.linkPreservation')}</span>
                  <ArrowUpRight className="w-3 h-3 text-sky-400 opacity-70" />
                </Link>
              </li>
              <li className="pt-1 border-t border-forest-800/60">
                <Link to="/vuon-cua-toi" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition flex items-center gap-1 font-semibold text-herbal-400">
                  <span>{t('footer.linkMyGarden')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/kiem-tien-tu-vuon" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition flex items-center gap-1">
                  <span>{t('footer.linkMonetization')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/bds-da-dung" target="_blank" rel="noopener noreferrer" className="hover:text-teal-400 transition flex items-center gap-1 font-semibold text-teal-300">
                  <span>{t('footer.linkMultiUseEstate')}</span>
                  <ArrowUpRight className="w-3 h-3 text-teal-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/san-agritech" className="hover:text-herbal-400 transition flex items-center gap-1 font-semibold text-emerald-300">
                  <span>{t('footer.linkAgritech')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/tin-nong-nghiep-cnc" className="hover:text-herbal-400 transition flex items-center gap-1 font-semibold text-emerald-200">
                  <span>{t('footer.linkAgritechNews')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/thi-truong" className="hover:text-emerald-400 transition flex items-center gap-1">
                  <span>{tx({ vi: '• Giá nông sản hôm nay', en: '• Farm prices today', zh: '• 今日农产品价格' })}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/mo-phong" className="hover:text-emerald-400 transition flex items-center gap-1">
                  <span>{tx({ vi: '• Tính giá hòa vốn', en: '• Break-even calculator', zh: '• 保本价计算' })}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
              <li>
                <Link to="/lich-nong-vu" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition flex items-center gap-1">
                  <span>{t('footer.linkSeasonalCalendar')}</span>
                  <ArrowUpRight className="w-3 h-3 text-emerald-400 opacity-70" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Safe Plant Swap */}
          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-herbal-400" /> {t('footer.columnSwapRules')}
            </h4>
            <p className="text-forest-200/80 leading-relaxed text-xs">
              {t('footer.swapRulesDesc')}
            </p>
            <Link
              to="/trao-doi-cay"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition"
            >
              <span>{t('footer.btnSwapStation')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Col 4: Forestry Law & Ethics */}
          <div>
            <h4 className="font-bold text-white mb-3 uppercase tracking-wider text-xs">
              {t('footer.columnPreservation')}
            </h4>
            <p className="text-forest-200/80 leading-relaxed text-xs">
              {t('footer.preservationDesc')}
            </p>
            <Link
              to="/bac-si-cay-trong"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-herbal-400 hover:text-herbal-300 transition"
            >
              <span>{t('footer.btnClinicStation')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-forest-400">
          <p className="text-center md:text-left">
            {t('footer.allRightsReserved')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-forest-300 text-xs">
            <Link
              to="/about"
              className="hover:text-white transition underline underline-offset-4"
            >
              {t('footer.aboutLink')}
            </Link>
            {onOpenPrivacy && (
              <button
                onClick={onOpenPrivacy}
                className="hover:text-white transition underline underline-offset-4"
              >
                {t('footer.privacyLink')}
              </button>
            )}
            {onOpenContact ? (
              <button
                onClick={onOpenContact}
                className="hover:text-white transition underline underline-offset-4"
              >
                {t('footer.contactLink')}
              </button>
            ) : (
              <Link
                to="/lien-he"
                className="hover:text-white transition underline underline-offset-4"
              >
                {t('footer.contactLink')}
              </Link>
            )}
            <Link
              to="/admin"
              className="hover:text-emerald-400 transition flex items-center gap-1 opacity-70 hover:opacity-100"
              title={tx({ vi: "Cổng quản trị viên & kiểm duyệt", en: "Admin & Moderation Portal", zh: "管理员与审核入口" })}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
