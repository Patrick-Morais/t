import Header from "@/components/header/Header";
import Hero from "@/components/homepage/Hero";
import Features from "@/components/homepage/Features";
import Stats from "@/components/homepage/Stats";
import CTA from "@/components/homepage/CTA";
import Footer from "@/components/homepage/Footer";

export default function Home() {
  return (
    <div className="bg-white dark:bg-slate-900">
      <Header />
      <Hero />
      <Features />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}