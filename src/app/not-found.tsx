import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center pt-16">
      <div className="text-center px-4">
        <div className="text-8xl font-black text-gradient mb-4">404</div>
        <h1 className="text-3xl font-black text-white mb-4">Page Not Found</h1>
        <p className="text-[#9CA3AF] text-lg mb-8 max-w-md mx-auto">
          Looks like this deal has expired—or never existed. Let&apos;s find you something better.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/">
            <Button size="lg" icon={<ArrowLeft className="w-5 h-5" />}>
              Back to Home
            </Button>
          </Link>
          <Link href="/products">
            <Button size="lg" variant="secondary" icon={<Search className="w-5 h-5" />}>
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
