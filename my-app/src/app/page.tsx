import { Hero } from "@/components/home/home-hero";
import { Features } from "@/components/home/home-features";
import { CTA } from "@/components/home/home-cta";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:py-16">
      <main className="w-full max-w-3xl space-y-10 sm:space-y-12">
        <Hero />
        <Features />
        <CTA />
      </main>
    </div>
  );
}