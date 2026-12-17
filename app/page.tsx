import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WorksWith from "@/components/WorksWith";
import OrderStory from "@/components/OrderStory";
import SoundFamiliar from "@/components/SoundFamiliar";
import LeakageCalculator from "@/components/LeakageCalculator";
import Features from "@/components/Features";
import RoleScreens from "@/components/RoleScreens";
import Pricing from "@/components/Pricing";
import HowItWorks from "@/components/HowItWorks";
import Faq from "@/components/Faq";
import About from "@/components/About";
import DemoForm from "@/components/DemoForm";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import MobileCta from "@/components/MobileCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WorksWith />
        <OrderStory />
        <SoundFamiliar />
        <LeakageCalculator />
        <Features />
        <RoleScreens />
        <Pricing />
        <HowItWorks />
        <Faq />
        <About />
        <DemoForm />
      </main>
      <Footer />
      <ScrollReveal />
      <MobileCta />
    </>
  );
}
