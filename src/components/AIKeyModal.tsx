import React, { useState, useEffect } from 'react';
import {
  Key,
  ShieldCheck,
  ExternalLink,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Sparkles,
  X as CloseIcon,
  Cpu,
  BookOpen,
} from 'lucide-react';
import {
  currentModel,
  getUserAIConfig,
  saveUserAIConfig,
  clearUserAIConfig,
  testUserAIKey,
  GEMINI_MODELS,
  OPENAI_MODELS,
  type AIProvider,
  keyOwner,
  type UserAIConfig,
} from '../services/aiProviders.ts';
import { tx } from '../utils/localeUtils.ts';

interface AIKeyModalProps {
  isOpen: boolean;
  /** Báo cáo chuyên sâu bắt buộc có khóa nên không có chế độ miễn phí sẵn */
  purpose?: 'clinic' | 'report';
  onClose: () => void;
  onConfigSaved?: (config: UserAIConfig) => void;
}

export const AIKeyModal: React.FC<AIKeyModalProps> = ({
  isOpen,
  purpose = 'clinic',
  onClose,
  onConfigSaved,
}) => {
  const forReport = purpose === 'report';
  const [provider, setProvider] = useState<AIProvider>('offline');
  const [model, setModel] = useState<string>(GEMINI_MODELS[0].id);
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [hasSavedKey, setHasSavedKey] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const current = getUserAIConfig();
      const start = forReport && current.provider === 'offline' ? keyOwner(current.apiKey) : current.provider;
      setProvider(start);
      setApiKey(current.apiKey);
      setModel(currentModel(start, current.model));
      setHasSavedKey(Boolean(current.apiKey));
      setTestResult(null);
    }
  }, [isOpen, forReport]);

  if (!isOpen) return null;

  const handleProviderChange = (nextProvider: AIProvider) => {
    setProvider(nextProvider);
    setTestResult(null);
    if (nextProvider === 'offline') return;
    setModel(currentModel(nextProvider));
    // Không để khóa của hãng này bị gửi sang hãng kia
    const saved = getUserAIConfig().apiKey;
    setApiKey([apiKey, saved].find((k) => k.trim() && keyOwner(k) === nextProvider) ?? '');
  };

  const handleTest = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await testUserAIKey(provider, apiKey, model);
      setTestResult(res);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      setTestResult({
        success: false,
        message: msg || (tx({ vi: "Lỗi kết nối khi kiểm tra API", en: "Network error testing API", zh: "测试 API 时连接错误" })),
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = () => {
    const cleanKey = apiKey.trim();
    const config: UserAIConfig = {
      provider,
      apiKey: cleanKey,
      model: provider === 'offline' ? undefined : model,
    };
    saveUserAIConfig(config);
    setHasSavedKey(Boolean(cleanKey));
    if (onConfigSaved) onConfigSaved(config);
    onClose();
  };

  const handleClear = () => {
    clearUserAIConfig();
    setApiKey('');
    setProvider(forReport ? 'gemini' : 'offline');
    setModel(GEMINI_MODELS[0].id);
    setHasSavedKey(false);
    setTestResult(null);
    if (onConfigSaved) onConfigSaved({ provider: 'offline', apiKey: '' });
  };

  const activeModels = provider === 'openai' ? OPENAI_MODELS : GEMINI_MODELS;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-charcoal-900 rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-forest-100 dark:border-slate-700 space-y-5 text-forest-900 dark:text-cream-50 relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label={tx({ vi: "Đóng cửa sổ", en: "Close modal", zh: "关闭窗口" })}
          className="absolute top-5 right-5 p-1.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-cream-100 hover:bg-forest-50 dark:hover:bg-charcoal-800 transition"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-start gap-3.5 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-lg text-forest-950 dark:text-cream-50">
              {forReport
                ? tx({ vi: "API Key để viết báo cáo", en: "API key for your report", zh: "用于生成报告的 API Key" })
                : tx({ vi: "Chế Độ Chẩn Đoán & API Key Cá Nhân", en: "Plant Doctor Engine & AI Key (BYOK)", zh: "植物医生引擎与个人 API Key (BYOK)" })}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {forReport
                ? tx({ vi: "Khóa này dùng chung với Bác sĩ cây. Google có gói miễn phí với giới hạn mỗi ngày, OpenAI thì trả tiền theo lượng dùng.", en: "This key is shared with the Plant Doctor. Google has a free tier with daily limits; OpenAI charges for what you use.", zh: "此 Key 与植物医生共用。Google 提供有每日限额的免费额度，OpenAI 按用量收费。" })
                : tx({ vi: "Dùng miễn phí ngay với Động cơ bệnh cây tích hợp, hoặc gắn API Key cá nhân để phân tích ảnh lá chuyên sâu.", en: "Run free anytime with our built-in agronomic engine, or connect your own key for multi-photo Vision AI.", zh: "使用内置农艺引擎免费运行，或连接您自己的 Key 以启用多图 Vision AI。" })}
            </p>
          </div>
        </div>

        {/* Privacy Banner */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
          <p className="font-bold flex items-center gap-1.5 text-emerald-900 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{tx({ vi: "Khóa chỉ nằm trong trình duyệt này", en: "Your key stays in this browser", zh: "Key 仅保存在此浏览器中" })}</span>
          </p>
          <p className="text-[11px] leading-relaxed text-emerald-900/90 dark:text-emerald-200/90">
            {forReport
              ? tx({ vi: "Khóa và nội dung được gửi thẳng tới Google hoặc OpenAI, không qua máy chủ của trang. Đừng lưu khóa trên máy dùng chung. Với gói miễn phí của Gemini, Google có thể dùng nội dung bạn gửi để cải thiện sản phẩm.", en: "The key and your content go straight to Google or OpenAI, not through our server. Do not save a key on a shared computer. On the free Gemini tier, Google may use what you send to improve its products.", zh: "Key 和内容直接发送给 Google 或 OpenAI，不经过本站服务器。请勿在公用电脑上保存 Key。使用 Gemini 免费额度时，Google 可能会用您发送的内容改进产品。" })
              : tx({ vi: "API Key chỉ lưu trong trình duyệt của bạn và gọi thẳng đến Google/OpenAI. Nếu API bận hoặc hết hạn mức, hệ thống tự động chuyển sang Động cơ nông học tích hợp mà không làm gián đoạn việc khám cây.", en: "Your API key stays strictly in your browser localStorage and calls Google/OpenAI directly. If an API call fails, the clinic seamlessly switches to the Built-in Agronomic Engine.", zh: "您的 API Key 仅保存在浏览器 localStorage 中并直接调用 Google/OpenAI。如果 API 调用失败，诊所将无缝切换至内置农艺引擎。" })}
          </p>
        </div>

        {/* Provider Selection */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-forest-900 dark:text-cream-100 block">
            {forReport
              ? tx({ vi: "Khóa của bạn là của hãng nào?", en: "Which company is your key from?", zh: "您的 Key 来自哪家公司？" })
              : tx({ vi: "Chọn chế độ chẩn đoán:", en: "Choose Diagnostic Mode:", zh: "选择诊断模式：" })}
          </label>
          <div className={`grid grid-cols-1 gap-2 ${forReport ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {!forReport && (
            <button
              type="button"
              onClick={() => handleProviderChange('offline')}
              className={`p-3 rounded-xl border text-left flex flex-col justify-between transition ${
                provider === 'offline'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500 font-bold text-emerald-900 dark:text-emerald-300'
                  : 'bg-white dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{tx({ vi: "Miễn Phí Sẵn", en: "Built-in Free", zh: "内置免费版" })}</span>
              </div>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                {tx({ vi: "Kho bệnh tích hợp • Không cần key", en: "Built-in atlas • No key", zh: "内置病害库 • 无需 Key" })}
              </span>
            </button>
            )}

            <button
              type="button"
              onClick={() => handleProviderChange('gemini')}
              className={`p-3 rounded-xl border text-left flex flex-col justify-between transition ${
                provider === 'gemini'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500 font-bold text-emerald-900 dark:text-emerald-300'
                  : 'bg-white dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Google Gemini</span>
              </div>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                {forReport
                  ? tx({ vi: "Có gói miễn phí", en: "Free tier available", zh: "有免费额度" })
                  : tx({ vi: "Soi ảnh 3 góc • Miễn phí", en: "Vision AI • Free tier", zh: "Vision AI • 免费额度" })}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleProviderChange('openai')}
              className={`p-3 rounded-xl border text-left flex flex-col justify-between transition ${
                provider === 'openai'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 ring-1 ring-emerald-500 font-bold text-emerald-900 dark:text-emerald-300'
                  : 'bg-white dark:bg-charcoal-800 border-forest-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-forest-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <Cpu className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
                <span>{forReport ? 'OpenAI' : 'OpenAI Vision'}</span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                {forReport
                  ? tx({ vi: "Trả tiền theo lượng dùng", en: "Pay for what you use", zh: "按用量付费" })
                  : tx({ vi: "Dùng key cá nhân", en: "BYO Key (sk-...)", zh: "自带 Key (sk-...)" })}
              </span>
            </button>
          </div>
        </div>

        {/* BYOK Inputs when Gemini or OpenAI selected */}
        {provider !== 'offline' && (
          <>
            {provider === 'gemini' && (
              <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2">
                <div>
                  <p className="font-bold text-[11px] text-amber-950 dark:text-amber-200">
                    {tx({ vi: "Chưa có API Key Gemini?", en: "Need a free Gemini API Key?", zh: "需要免费的 Gemini API Key 吗？" })}
                  </p>
                  <p className="text-[10px] text-amber-800/90 dark:text-amber-300/90">
                    {tx({ vi: "Tạo miễn phí bằng tài khoản Google tại AI Studio.", en: "Create one with your Google account in AI Studio.", zh: "用 Google 账号在 AI Studio 免费创建。" })}
                  </p>
                </div>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-[10px] flex items-center gap-1 shrink-0 transition shadow-sm"
                >
                  <span>{tx({ vi: "Lấy Key", en: "Get Key", zh: "获取 Key" })}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-forest-900 dark:text-cream-100 block">
                {tx({ vi: "Chọn phiên bản Model:", en: "Model:", zh: "模型：" })}
              </label>
              <select
                value={model}
                onChange={(e) => {
                  setModel(e.target.value);
                  setTestResult(null);
                }}
                className="w-full px-3 py-2 bg-white dark:bg-charcoal-800 border border-slate-200 dark:border-slate-700 text-forest-950 dark:text-cream-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-herbal-500"
              >
                {activeModels.map((m) => (
                  <option key={m.id} value={m.id}>
                    {tx(m.label)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-forest-900 dark:text-cream-100 flex items-center justify-between">
                <span>{tx({ vi: "Nhập API Key của bạn:", en: "Enter your API Key:", zh: "输入您的 API Key：" })}</span>
                {hasSavedKey && (
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {tx({ vi: "Đã lưu trong máy", en: "Key saved in browser", zh: "Key 已保存在浏览器中" })}
                  </span>
                )}
              </label>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value);
                    setTestResult(null);
                  }}
                  placeholder={provider === 'gemini' ? 'AIzaSy...' : 'sk-...'}
                  className="w-full px-3.5 py-2.5 pr-10 bg-white dark:bg-charcoal-800 border border-slate-200 dark:border-slate-700 text-forest-950 dark:text-cream-100 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-herbal-500"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  aria-label={showKey ? tx({ vi: "Ẩn khóa", en: "Hide key", zh: "隐藏 Key" }) : tx({ vi: "Hiện khóa", en: "Show key", zh: "显示 Key" })}
                  className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-700 dark:hover:text-cream-200"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </>
        )}

        {/* Test Result Feedback */}
        {testResult && (
          <div
            className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
              testResult.success
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800'
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border border-rose-300 dark:border-rose-800'
            }`}
          >
            {testResult.success ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span className="text-[11px] leading-tight">{testResult.message}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            {provider !== 'offline' && (
              <button
                type="button"
                onClick={handleTest}
                disabled={isTesting || !apiKey.trim()}
                className="px-3 py-2 rounded-xl bg-forest-100 dark:bg-charcoal-800 hover:bg-forest-50 dark:hover:bg-slate-700 text-forest-900 dark:text-cream-100 text-xs font-medium flex items-center gap-1.5 transition disabled:opacity-50"
              >
                {isTesting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                    <span>{tx({ vi: "Đang test...", en: "Testing...", zh: "测试中..." })}</span>
                  </>
                ) : (
                  <span>{tx({ vi: "Kiểm tra key", en: "Test Key", zh: "测试 Key" })}</span>
                )}
              </button>
            )}

            {hasSavedKey && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                title={tx({ vi: "Xóa Key khỏi trình duyệt", en: "Remove Key from browser", zh: "从浏览器中移除 Key" })}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-white dark:bg-charcoal-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-forest-50 dark:hover:bg-slate-800 transition"
            >
              {tx({ vi: "Hủy", en: "Cancel", zh: "取消" })}
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={provider !== 'offline' && !apiKey.trim()}
              className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition disabled:opacity-50"
            >
              {provider === 'offline'
                ? tx({ vi: "Dùng Chế Độ Miễn Phí", en: "Use Built-in Engine", zh: "使用内置引擎" })
                : tx({ vi: "Lưu & Sử Dụng", en: "Save & Use Key", zh: "保存并使用 Key" })}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
