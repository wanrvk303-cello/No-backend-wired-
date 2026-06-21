import { Header, Footer } from "@/components/layout";
import { HeroSection, FlightSearchBar, TrendingDestinations, NewsletterSection } from "@/components/home";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FlightSearchBar />
        <TrendingDestinations />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
