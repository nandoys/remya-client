import HeroSection from "@/components/home/HeroSection";
import FeaturedSection from "@/components/home/FeaturedSection";
import PromoSection from "@/components/home/PromoSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col gap-8">
      <HeroSection />

      <div className="flex flex-col gap-8 pb-16">
        <FeaturedSection />
        <PromoSection />
      </div>
    </main>
  );
}
