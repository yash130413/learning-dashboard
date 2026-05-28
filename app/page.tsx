import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] bg-clip-text text-transparent">
          Learning Dashboard
        </h1>
        <p className="text-gray-400 mb-8">Next-Gen Education Platform</p>
        <Link 
          href="/dashboard"
          className="px-6 py-3 bg-[#8b5cf6] hover:bg-[#8b5cf6]/80 rounded-lg transition-colors inline-block"
        >
          Go to Dashboard
        </Link>
      </div>
    </main>
  );
}
