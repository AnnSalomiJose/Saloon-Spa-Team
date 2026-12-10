import Header from "@/components/home/Header";
import Hero from "@/components/home/Hero";
import FeaturedServices from "@/components/home/FeaturedServices";
import PopularTreatments from "@/components/home/PopularTreatments";
import SpecialOffers from "@/components/home/SpecialOffers";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Experts from "@/components/home/Experts";
import Testimonials from "@/components/home/Testimonials";
import BeforeAfter from "@/components/home/BeforeAfter";
import Membership from "@/components/home/Membership";
import InstagramFeed from "@/components/home/InstagramFeed";
import ContactLocation from "@/components/home/ContactLocation";
import Footer from "@/components/home/Footer";
import MobileBookBar from "@/components/home/MobileBookBar";

// The home page, section by section, in the order of PRD §6.1
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <FeaturedServices />
        <PopularTreatments />
        <SpecialOffers />
        <WhyChooseUs />
        <Experts />
        <Testimonials />
        <BeforeAfter />
        <Membership />
        <InstagramFeed />
        <ContactLocation />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
