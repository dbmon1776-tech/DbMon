import ContactCard from "./components/home/ContactCard";
import FAQs from "./components/home/FAQs";
import Feature from "./components/home/Feature";
import Hero from "./components/home/Hero";
import SubHero from "./components/home/SubHero";
import WhyChooseUs from "./components/home/WhyChooseUs";

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-between font-[family-name:var(--font-geist-sans)]">
      <Hero />
      <WhyChooseUs />
      <div id="feature-component"></div>
      <Feature />
      <SubHero />
      <ContactCard />
      <div id="faq-component"></div>
      <FAQs />
    </main>
  );
}
