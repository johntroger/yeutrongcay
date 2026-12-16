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
  getUserAIConfig,
  saveUserAIConfig,
  clearUserAIConfig,
  testUserAIKey,
  GEMINI_MODELS,
  OPENAI_MODELS,
  AIProvider,
  UserAIConfig,
} from '../services/userAIService.ts';
import { useLanguage } from '../context/LanguageContext.tsx';

interface AIKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfigSaved?: (config: UserAIConfig) => void;
}

export const AIKeyModal: React.FC<AIKeyModalProps> = ({
  isOpen,
  onClose,
  onConfigSaved,
}) => {
  const { isEn } = useLanguage();
  const [provider, setProvider] = useState<AIProvider>('offline');
  const [model, setModel] = useState<string>('gemini-2.5-flash');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);
  const [hasSavedKey, setHasSavedKey] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const current = getUserAIConfig();
      setProvider(current.provider);
      setApiKey(current.apiKey);
      setModel(
        current.provider === 'openai'
          ? current.model || OPENAI_MODELS[0].id
          : current.model || GEMINI_MODELS[0].id
      );
      setHasSavedKey(Boolean(current.apiKey));
      setTestResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleProviderChange = (nextProvider: AIProvider) => {
    setProvider(nextProvider);
    setTestResult(null);
    if (nextProvider === 'gemini') {
      setModel(GEMINI_MODELS[0].id);
    } else if (nextProvider === 'openai') {
      setModel(OPENAI_MODELS[0].id);
    }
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
        message: msg || (isEn ? 'Network error testing API' : 'Lỗi kết nối khi kiểm tra API'),
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = () => {
    const cleanKey = provider === 'offline' ? apiKey.trim() : apiKey.trim();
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
    setProvider('offline');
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
          aria-label={isEn ? 'Close modal' : 'Đóng cửa sổ'}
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
              {isEn ? 'Plant Doctor Engine & AI Key (BYOK)' : 'Chế Độ Chẩn Đoán & API Key Cá Nhân'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              {isEn
                ? 'Run free anytime with our built-in 32-disease engine, or connect your own key for multi-photo Vision AI.'
                : 'Dùng miễn phí ngay với Động cơ 32 bệnh tích hợp, hoặc gắn API Key cá nhân để phân tích ảnh lá chuyên sâu.'}
            </p>
          </div>
        </div>

        {/* Privacy Banner */}
        <div className="p-3.5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
          <p className="font-bold flex items-center gap-1.5 text-emerald-900 dark:text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>{isEn ? '100% Client-Side & Private' : 'Bảo Mật Tuyệt Đối • Không Qua Trung Gian'}</span>
          </p>
          <p className="text-[11px] leading-relaxed text-emerald-900/90 dark:text-emerald-200/90">
            {isEn
              ? 'Your API key stays strictly in your browser localStorage and calls Google/OpenAI directly. If an API call fails, the clinic seamlessly switches to the Built-in 32-Disease Engine.'
              : 'API Key chỉ lưu trong trình duyệt của bạn và gọi thẳng đến Google/OpenAI. Nếu API bận hoặc hết hạn mức, hệ thống tự động chuyển sang Động cơ 32 bệnh mà không làm gián đoạn việc khám cây.'}
          </p>
        </div>

        {/* Provider Selection */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-forest-900 dark:text-cream-100 block">
            {isEn ? 'Choose Diagnostic Mode:' : 'Chọn chế độ chẩn đoán:'}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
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
                <span>{isEn ? 'Built-in Free' : 'Miễn Phí Sẵn'}</span>
              </div>
              <span className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
                {isEn ? '32 disorders • No key' : '32 bệnh • Không cần key'}
              </span>
            </button>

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
                {isEn ? 'Vision AI • Free tier' : 'Soi ảnh 3 góc • Miễn phí'}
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
                <span>OpenAI Vision</span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                {isEn ? 'BYO Key (sk-...)' : 'Dùng key cá nhân'}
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
                    {isEn ? 'Need a free Gemini API Key?' : 'Chưa có API Key Gemini?'}
                  </p>
                  <p className="text-[10px] text-amber-800/90 dark:text-amber-300/90">
                    {isEn
                      ? 'Takes 10 seconds with any Google account. No credit card required.'
                      : 'Tạo miễn phí trong 10 giây bằng tài khoản Google tại AI Studio.'}
                  </p>
                </div>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-[10px] flex items-center gap-1 shrink-0 transition shadow-sm"
                >
                  <span>{isEn ? 'Get Key' : 'Lấy Key'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-forest-900 dark:text-cream-100 block">
                {isEn ? 'Model:' : 'Chọn phiên bản Model:'}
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
                    {isEn ? m.labelEn : m.labelVi}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="font-bold text-forest-900 dark:text-cream-100 flex items-center justify-between">
                <span>{isEn ? 'Enter your API Key:' : 'Nhập API Key của bạn:'}</span>
                {hasSavedKey && (
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {isEn ? 'Key saved in browser' : 'Đã lưu trong máy'}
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
                  aria-label={showKey ? 'Hide key' : 'Show key'}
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
                    <span>{isEn ? 'Testing...' : 'Đang test...'}</span>
                  </>
                ) : (
                  <span>{isEn ? 'Test Key' : 'Kiểm tra key'}</span>
                )}
              </button>
            )}

            {hasSavedKey && (
              <button
                type="button"
                onClick={handleClear}
                className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
                title={isEn ? 'Remove Key from browser' : 'Xóa Key khỏi trình duyệt'}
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
              {isEn ? 'Cancel' : 'Hủy'}
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={provider !== 'offline' && !apiKey.trim()}
              className="px-4 py-2 rounded-xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 text-white text-xs font-semibold shadow-sm transition disabled:opacity-50"
            >
              {provider === 'offline'
                ? isEn
                  ? 'Use Built-in Engine'
                  : 'Dùng Chế Độ Miễn Phí'
                : isEn
                ? 'Save & Use Key'
                : 'Lưu & Sử Dụng'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
