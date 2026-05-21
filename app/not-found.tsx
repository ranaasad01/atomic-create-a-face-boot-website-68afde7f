import Link from "next/link";
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 bg-[#1a1a1a]">
      <div className="text-center max-w-md">
        <p className="text-[#c8a96e] text-8xl font-black mb-4">404</p>
        <h1 className="text-3xl font-black text-white mb-3">Page Not Found</h1>
        <p className="text-white/50 mb-8">
          The page you are looking for does not exist or has been moved. Let us get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#c8a96e] hover:bg-[#b8995e] text-[#1a1a1a] font-bold px-8 py-4 rounded-full transition-all hover:scale-105"
          >
            Go Home
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-[#c8a96e] text-white hover:text-[#c8a96e] font-semibold px-8 py-4 rounded-full transition-all"
          >
            Shop Boots <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
