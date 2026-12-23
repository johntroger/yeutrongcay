import React from 'react';
import { RefreshCw, Sprout } from 'lucide-react';
import { detectPathnameLanguage } from '../utils/localeUtils.ts';

interface ErrorBoundaryState {
  hasError: boolean;
  isChunkError: boolean;
}

const CHUNK_RELOAD_KEY = 'ytc_chunk_reload_once';

/** Xóa các file build đã lưu hỏng trong bộ nhớ đệm để lần tải lại lấy bản mới từ máy chủ */
async function purgeCachedAssets(): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const names = await caches.keys();
    await Promise.all(
      names.map(async (name) => {
        const cache = await caches.open(name);
        const requests = await cache.keys();
        await Promise.all(
          requests
            .filter((req) => new URL(req.url).pathname.startsWith('/assets/'))
            .map((req) => cache.delete(req)),
        );
      }),
    );
  } catch {
    // Không truy cập được bộ nhớ đệm thì vẫn tải lại trang
  }
}

function reloadWithFreshAssets(): void {
  // Không để việc dọn bộ nhớ đệm treo làm người dùng kẹt ở màn hình lỗi
  const timeout = new Promise<void>((resolve) => setTimeout(resolve, 1500));
  void Promise.race([purgeCachedAssets(), timeout]).then(() => window.location.reload());
}

function isChunkLoadFailure(error: Error | null): boolean {
  if (!error) return false;
  const msg = `${error.name} ${error.message}`.toLowerCase();
  return (
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('loading chunk') ||
    msg.includes('loading css chunk') ||
    msg.includes('importing a module script failed') ||
    msg.includes('unable to preload css') ||
    msg.includes('is not a valid javascript mime type')
  );
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, isChunkError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isChunkLoadFailure(error),
    };
  }

  componentDidCatch(error: Error): void {
    const chunkErr = isChunkLoadFailure(error);
    if (chunkErr && typeof window !== 'undefined') {
      try {
        const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
        // Chỉ tự reload 1 lần trong vòng 30 giây để tránh vòng lặp vô hạn
        if (Date.now() - lastReload > 30000) {
          sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
          reloadWithFreshAssets();
          return;
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
    console.error('Unhandled UI error caught by ErrorBoundary:', error);
  }

  private handleReload = () => {
    try {
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    } catch {
      // Ignore
    }
    reloadWithFreshAssets();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const lang =
      typeof window !== 'undefined' ? detectPathnameLanguage(window.location.pathname) : 'vi';

    const copy =
      lang === 'zh'
        ? {
            title: this.state.isChunkError ? '页面已更新' : '加载页面时出错',
            desc: this.state.isChunkError
              ? '检测到网站发布了新版本，请刷新页面以继续浏览。'
              : '抱歉，当前页面暂时无法正常显示。请尝试重新加载。',
            action: '刷新页面',
          }
        : lang === 'en'
          ? {
              title: this.state.isChunkError ? 'New version available' : 'Something went wrong',
              desc: this.state.isChunkError
                ? 'A newer version of this page was deployed. Reload to continue seamlessly.'
                : 'Sorry, this view could not be displayed right now. Please reload the page.',
              action: 'Reload Page',
            }
          : {
              title: this.state.isChunkError ? 'Đã có phiên bản mới' : 'Đã xảy ra sự cố hiển thị',
              desc: this.state.isChunkError
                ? 'Trang web vừa được cập nhật. Vui lòng tải lại trang để tiếp tục mượt mà.'
                : 'Xin lỗi, giao diện này tạm thời chưa thể hiển thị. Vui lòng tải lại trang.',
              action: 'Tải lại trang',
            };

    return (
      <div className="min-h-[55vh] flex flex-col items-center justify-center px-6 py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4">
          <Sprout className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
          {copy.title}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mb-6 leading-relaxed">
          {copy.desc}
        </p>
        <button
          type="button"
          onClick={this.handleReload}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold shadow-sm transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{copy.action}</span>
        </button>
      </div>
    );
  }
}
