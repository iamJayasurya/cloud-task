import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import CardComponent from "@/components/Home/CardComponent";
import CollectionRail from "@/components/Home/CollectionRail";
import FitinComponents from "./Data/FitinComponents";
import HeroSection from "@/components/Home/Herosection";
import PickADropComponents from "./Data/PickADropComponents";
import TrytheLook from "@/components/Home/TrytheLook";

export default function Home() {
  return (
    <div className="bg-[#fff]">
      <Header />
      <main className="">
        <HeroSection />
        <CardComponent />
        <TrytheLook />
        <PickADropComponents />
        <CollectionRail />
        <FitinComponents />
      </main>
      <Footer />
    </div>
  );
}
