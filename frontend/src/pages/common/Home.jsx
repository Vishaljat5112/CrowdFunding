import Navbar from "../../components/Navbar";
import Hero from "../../components/sections/Hero";
import Trust from "../../components/sections/Trust";
import MobileApp from "../../components/sections/MobileApp";
import NeedHelp from "../../components/sections/NeedHelp";
import Footer from "../../components/Footer";
import HomeCategories from "../../components/sections/HomeCategories";
import CampaignSlider from "../../components/sections/CampaignSlider";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />

      <HomeCategories/>
      <CampaignSlider/> 
      {/* <Trust/>
      <MobileApp/> */}
      <NeedHelp/>
      <Footer/>
    </>
  );
};

export default Home;