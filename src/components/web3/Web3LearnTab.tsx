import React, { useState, useMemo } from 'react';
import {
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  BookOpen,
  Search,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import {
  WEB3_SECURITY_QUIZ,
  WEB3_GLOSSARY,
  WEB3_MISSIONS,
  evaluateSecurityQuiz,
  filterGlossaryTerms,
  type Web3MissionId
} from '../../engines/web3/web3SandboxEngine.ts';
import type { Web3StudioTabId } from '../../features/web3/types.ts';

interface Web3LearnTabProps {
  isEn: boolean;
  completedMissions?: Web3MissionId[];
  quizBestScore?: number;
  quizPassed?: boolean;
  onSaveQuizResult?: (score: number, passed: boolean) => void;
  onAwardQuizHearts?: () => void;
  onNavigateTab?: (tab: Web3StudioTabId) => void;
}

export const Web3LearnTab: React.FC<Web3LearnTabProps> = ({
  isEn,
  completedMissions = [],
  quizBestScore = 0,
  quizPassed = false,
  onSaveQuizResult,
  onAwardQuizHearts,
  onNavigateTab
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [glossaryCategory, setGlossaryCategory] = useState<'all' | 'wallet' | 'crypto' | 'nft' | 'defi'>('all');

  const quizEval = useMemo(() => evaluateSecurityQuiz(answers), [answers]);
  const filteredGlossary = useMemo(
    () => filterGlossaryTerms(glossaryQuery, glossaryCategory),
    [glossaryQuery, glossaryCategory]
  );

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    onSaveQuizResult?.(quizEval.correctCount, quizEval.passed);
    if (quizEval.passed && !quizPassed) {
      onAwardQuizHearts?.();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* 1. 4 Core Concept Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-charcoal-900/90 border border-forest-100 dark:border-slate-800 space-y-2.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-lg">
            🔑
          </div>
          <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-white">
            {isEn ? 'What is a Web3 Wallet?' : 'Ví Web3 là gì?'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn
              ? 'Think of it as your digital keychain. Unlike banks, no central company owns it. You control your 12 secret seed words.'
              : 'Hãy tưởng tượng ví Web3 như chùm chìa khóa riêng của bạn. Không ngân hàng hay công ty nào có thể khóa tài sản nếu bạn giữ kín 12 từ khóa gốc.'}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-charcoal-900/90 border border-forest-100 dark:border-slate-800 space-y-2.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-lg">
            🧪
          </div>
          <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-white">
            {isEn ? 'What is a Testnet?' : 'Mạng Testnet là gì?'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn
              ? 'A real blockchain network built for learning and testing. Transactions are real, but coins have 0 real monetary value. Zero risk!'
              : 'Là mạng thử nghiệm chạy song song với mạng thật. Mọi thao tác ký số, chuyển token đều thật nhưng giá trị tiền tệ là 0đ — thoải mái thực hành an toàn!'}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-charcoal-900/90 border border-forest-100 dark:border-slate-800 space-y-2.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-lg">
            🚰
          </div>
          <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-white">
            {isEn ? 'What is a Faucet?' : 'Faucet (Vòi nước) là gì?'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn
              ? 'Websites that freely distribute small amounts of testnet ETH so anyone can experiment with smart contracts for free.'
              : 'Các trang cấp token thử nghiệm miễn phí mỗi ngày (Google Cloud, Coinbase, Alchemy...). Chỉ cần dán địa chỉ công khai 0x... để nhận gas 0đ.'}
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-charcoal-900/90 border border-forest-100 dark:border-slate-800 space-y-2.5 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-lg">
            🌱
          </div>
          <h3 className="text-sm font-serif font-bold text-forest-950 dark:text-white">
            {isEn ? 'Plant Passport NFT?' : 'Hộ chiếu cây NFT giúp gì?'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {isEn
              ? 'A tamper-proof birth certificate for your plant. Proves genetic lineage, planting age, and organic care without paperwork.'
              : 'Là thẻ căn cước công dân số cho chậu cây hoặc lô rừng 10.000 m². Chứng minh nguồn gen, ngày gieo trồng và dấu vân tay ảnh SHA-256.'}
          </p>
        </div>
      </div>

      {/* 2. 6-Step Interactive Web3 Pioneer Roadmap */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-base font-serif font-bold text-forest-950 dark:text-white">
              {isEn ? '6-Step Safe Web3 Practice Roadmap' : 'Lộ Trình 6 Bước Thực Hành Web3 An Toàn'}
            </h3>
          </div>
          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
            {completedMissions.length}/{WEB3_MISSIONS.length} {isEn ? 'Completed' : 'Hoàn thành'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {WEB3_MISSIONS.map((m) => {
            const done = completedMissions.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigateTab?.(m.targetTab)}
                className={`text-left p-4 rounded-2xl border transition flex flex-col justify-between gap-2 cursor-pointer ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                    : 'bg-cream-50/60 dark:bg-charcoal-950/50 border-forest-100 dark:border-slate-800 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-forest-700 dark:text-emerald-300">
                    {isEn ? `Step ${m.order}` : `Bước ${m.order}`}
                  </span>
                  {done ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{isEn ? 'Done' : 'Xong'}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400">
                      +{m.rewardHearts} ❤️
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-forest-950 dark:text-white">
                    {isEn ? m.titleEn : m.titleVi}
                  </h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {isEn ? m.descEn : m.descVi}
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 pt-1">
                  <span>{isEn ? 'Open Lab' : 'Mở khu thực hành'}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Interactive Web3 Security & Anti-Scam Quiz */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h3 className="text-base font-serif font-bold text-forest-950 dark:text-white">
                {isEn
                  ? 'Web3 Safety & Anti-Phishing Quiz (No Wallet Needed)'
                  : 'Bài Kiểm Tra An Toàn & Chống Lừa Đảo Web3 (Không Cần Ví)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Score 4/5 or higher to unlock the Security Badge and earn +15 Garden Hearts.'
                  : 'Đạt từ 4/5 câu đúng để mở khóa Huy hiệu Bảo Mật và nhận +15 Trái Tim Yêu Vườn.'}
              </p>
            </div>
          </div>

          {(quizPassed || quizBestScore > 0) && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border ${
                quizPassed
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-700'
              }`}
            >
              {isEn
                ? `Best: ${quizBestScore}/5 ${quizPassed ? '· Passed ✓' : ''}`
                : `Cao nhất: ${quizBestScore}/5 ${quizPassed ? '· Đã Đạt ✓' : ''}`}
            </span>
          )}
        </div>

        <div className="space-y-4">
          {WEB3_SECURITY_QUIZ.map((q, idx) => {
            const chosen = answers[q.id];
            const options = isEn ? q.optionsEn : q.optionsVi;
            const isCorrect = chosen === q.correctIndex;

            return (
              <div
                key={q.id}
                className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 space-y-2.5"
              >
                <p className="text-xs sm:text-sm font-bold text-forest-950 dark:text-white">
                  {idx + 1}. {isEn ? q.questionEn : q.questionVi}
                </p>

                <div className="space-y-1.5">
                  {options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    let optionStyle =
                      'bg-white dark:bg-charcoal-900 border-forest-200 dark:border-slate-700 text-forest-800 dark:text-slate-200 hover:border-emerald-400';

                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        optionStyle =
                          'bg-emerald-50 dark:bg-emerald-950/70 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (isSelected && optIdx !== q.correctIndex) {
                        optionStyle =
                          'bg-rose-50 dark:bg-rose-950/70 border-rose-400 text-rose-900 dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-white font-semibold ring-1 ring-emerald-500';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          if (quizSubmitted) setQuizSubmitted(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs transition flex items-center justify-between gap-2 cursor-pointer ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                        {quizSubmitted && isSelected && optIdx !== q.correctIndex && (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <p
                    className={`text-[11px] leading-relaxed p-2.5 rounded-xl ${
                      isCorrect
                        ? 'bg-emerald-100/60 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : 'bg-amber-100/60 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    <strong>{isCorrect ? (isEn ? 'Correct: ' : 'Chính xác: ') : isEn ? 'Explanation: ' : 'Giải thích: '}</strong>
                    {isEn ? q.explanationEn : q.explanationVi}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 pt-2">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            {quizSubmitted ? (
              <span className="font-bold text-forest-950 dark:text-white">
                {isEn
                  ? `Score: ${quizEval.correctCount}/${quizEval.total} (${quizEval.scorePct}%) — ${quizEval.passed ? 'Passed!' : 'Try again for 4/5+'}`
                  : `Kết quả: ${quizEval.correctCount}/${quizEval.total} câu đúng (${quizEval.scorePct}%) — ${quizEval.passed ? 'Đã đạt chuẩn an toàn!' : 'Hãy chọn lại để đạt tối thiểu 4/5!'}`}
              </span>
            ) : (
              <span>
                {isEn
                  ? `Answered ${quizEval.answered}/${quizEval.total} questions`
                  : `Đã chọn ${quizEval.answered}/${quizEval.total} câu hỏi`}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleSubmitQuiz}
            disabled={quizEval.answered < quizEval.total}
            className="px-5 py-2.5 rounded-2xl bg-forest-900 dark:bg-emerald-600 hover:bg-forest-800 dark:hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            {isEn ? 'Grade My Safety Quiz' : 'Chấm Điểm An Toàn Web3'}
          </button>
        </div>
      </div>

      {/* 4. Searchable Bilingual Web3-for-Gardeners Glossary */}
      <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-charcoal-900 border border-forest-100 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-forest-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <h3 className="text-base font-serif font-bold text-forest-950 dark:text-white">
                {isEn ? 'Botanical Web3 Glossary (12 Essential Terms)' : 'Từ Điển Web3 Dễ Hiểu Cho Người Trồng Cây (12 Thuật Ngữ)'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isEn
                  ? 'Every term includes a real-world gardening analogy.'
                  : 'Mỗi khái niệm đi kèm ví dụ thực tế ngoài vườn cây (hỗ trợ tìm không dấu).'}
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder={isEn ? 'Search SHA-256, ERC-721, gas...' : 'Tìm kiếm SHA-256, ví, gas, escrow...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-cream-50 dark:bg-charcoal-950 border border-forest-200 dark:border-slate-700 text-xs text-forest-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {(
            [
              { id: 'all', vi: 'Tất cả', en: 'All' },
              { id: 'wallet', vi: 'Ví & Testnet', en: 'Wallets & Testnet' },
              { id: 'crypto', vi: 'Mật mã & Gas', en: 'Crypto & Gas' },
              { id: 'nft', vi: 'Hộ chiếu NFT', en: 'Plant NFTs' },
              { id: 'defi', vi: 'Escrow, DeFi & DAO', en: 'Escrow, DeFi & DAO' }
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setGlossaryCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition cursor-pointer ${
                glossaryCategory === cat.id
                  ? 'bg-forest-900 dark:bg-emerald-600 text-white border-forest-900'
                  : 'bg-cream-50 dark:bg-charcoal-800 text-forest-800 dark:text-slate-300 border-forest-100 dark:border-slate-700'
              }`}
            >
              {isEn ? cat.en : cat.vi}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredGlossary.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-cream-50/70 dark:bg-charcoal-950/60 border border-forest-100 dark:border-slate-800 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-forest-950 dark:text-white">
                  {isEn ? item.termEn : item.termVi}
                </h4>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 shrink-0">
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {isEn ? item.definitionEn : item.definitionVi}
              </p>
              <p className="text-[11px] text-emerald-800 dark:text-emerald-300 bg-emerald-50/80 dark:bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-200/70 dark:border-emerald-900/60">
                🌿 <strong>{isEn ? 'Garden analogy:' : 'Ví dụ nhà vườn:'}</strong>{' '}
                {isEn ? item.botanicalAnalogyEn : item.botanicalAnalogyVi}
              </p>
            </div>
          ))}
        </div>

        {filteredGlossary.length === 0 && (
          <p className="text-xs text-center text-slate-500 py-4">
            {isEn
              ? `No glossary term matched "${glossaryQuery}" (${WEB3_GLOSSARY.length} total).`
              : `Không tìm thấy thuật ngữ khớp "${glossaryQuery}".`}
          </p>
        )}
      </div>

      {/* 5. GitBook Documentation Link Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-emerald-50 via-teal-50/80 to-forest-50 dark:from-forest-900 dark:via-charcoal-900 dark:to-forest-950 border border-emerald-300 dark:border-emerald-500/40 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
              GitBook Academy
            </span>
            <h4 className="text-sm font-bold text-forest-950 dark:text-white font-serif">
              {isEn
                ? 'Yeu Trong Cay Web3 Academy - Comprehensive GitBook Guide'
                : 'Giáo Trình GitBook Toàn Tập: Web3 & Hộ Chiếu Thực Vật Số'}
            </h4>
          </div>
          <p className="text-xs text-forest-700 dark:text-forest-300 leading-relaxed max-w-3xl">
            {isEn
              ? 'Explore our full curriculum covering blockchain fundamentals, 12-seed phrase safety, Base Sepolia testnet faucets, Dynamic NFTs, and escrow contracts.'
              : 'Đọc tài liệu chuyên sâu 8 chương: bản chất chuỗi khối, bảo mật 12 từ khóa, cách hứng nước Faucet, cấu trúc hàm băm SHA-256 và thuật ngữ A-Z cho người làm vườn.'}
          </p>
        </div>
        <a
          href="https://vneconomics.gitbook.io/ytc-web3-academy"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm shrink-0 transition"
        >
          <span>{isEn ? 'Open Full GitBook' : 'Mở Giáo Trình GitBook'}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
