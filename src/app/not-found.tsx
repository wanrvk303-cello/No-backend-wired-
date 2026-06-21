import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Plane, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
            <Plane className="w-10 h-10 text-primary-600 rotate-45" />
          </div>
          <h1 className="text-display-lg font-display font-bold text-on-surface mb-4">
            404
          </h1>
          <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
            Flight Not Found
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8">
            Looks like this destination doesn&apos;t exist. Let&apos;s get you back on track.
          </p>
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
