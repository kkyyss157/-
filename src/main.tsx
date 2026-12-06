import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class RootErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application render error:', error, info);
  }

  handleRecover = () => {
    try {
      localStorage.removeItem('dongmun_east_chuncheon_bundle_v1');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#060609] text-[#f7f6fb] px-6 text-center">
          <h1 className="text-2xl font-semibold">춘천동문디이스트</h1>
          <p className="mt-3 text-sm text-[#a6a3b8]">
            화면을 불러오는 중 일시적인 오류가 발생했습니다. 아래 버튼을 눌러 새로고침해 주세요.
          </p>
          <button
            type="button"
            onClick={this.handleRecover}
            className="mt-6 rounded-md bg-[#8b5cf6] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
          >
            페이지 다시 불러오기
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <RootErrorBoundary>
    <App />
  </RootErrorBoundary>,
);
