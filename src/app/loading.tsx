import { Header, Footer } from "@/components/layout";

export default function Loading() {
  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-6" />
          <p className="text-body-lg text-on-surface-variant">Loading...</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
