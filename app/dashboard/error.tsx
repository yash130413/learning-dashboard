'use client';

import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-[#1a1a1a] rounded-2xl p-8 border border-[#2a2a2a] text-center">
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle size={32} className="text-red-500" />
        </div>

        <h2 className="text-2xl font-bold mb-2">Something went wrong!</h2>
        <p className="text-gray-400 mb-6">
          {error.message || 'Failed to load dashboard data. Please try again.'}
        </p>

        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#8b5cf6] hover:bg-[#8b5cf6]/80 rounded-lg transition-colors"
        >
          <RefreshCw size={20} />
          Try Again
        </button>
      </div>
    </div>
  );
}
