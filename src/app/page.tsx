import { Button } from "@/components/ui/button";
import { NewNavbar } from "@/ui-core/components/organisms/NewNavbar";
import MainNavBar from "@/ui-core/components/organisms/SIBN/MainNavBar";
import AboutUs from "@/ui-core/layouts/AboutUs";
import BrandLogosLine from "@/ui-core/layouts/BrandLogosLine";
import CategorySection from "@/ui-core/layouts/CategorySection";
import ContactAndRegisterSection from "@/ui-core/layouts/ContactAndRegisterSection";
import ContactUs from "@/ui-core/layouts/ContactUs";
import DailyDeals from "@/ui-core/layouts/DailyDeals";
import NewArrivals from "@/ui-core/layouts/NewArrivals";
import Parallax from "@/ui-core/layouts/Parallax";
import ProductsLine from "@/ui-core/layouts/ProductsLine";
import Reviews from "@/ui-core/layouts/ReviewSection";
import AmazingOffers from "@/ui-core/layouts/SIBN/AmazingOffers";
import Footer from "@/ui-core/layouts/SIBN/Footer";
import RecentlyViewItems from "@/ui-core/layouts/SIBN/RecentlyViewItems";
import TopDeals from "@/ui-core/layouts/SIBN/TopDeals";
import TopSelling from "@/ui-core/layouts/SIBN/TopSelling";
import Welcome from "@/ui-core/layouts/Welcome";
import Image from "next/image";

export default function Home() {
  return (
    <main className="font-poppins">
      <MainNavBar/>
      <AmazingOffers />
      <TopSelling/>
      <TopDeals/>
      <RecentlyViewItems/>
      {/* <DailyDeals />
      <BrandLogosLine />
      <NewArrivals /> */}
      {/* <Parallax /> */}
      {/* <ContactAndRegisterSection /> */}
      {/* <ContactUs /> */}
      <Footer/>
    </main>
  );
}
