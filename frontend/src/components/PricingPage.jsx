import React, { useState } from "react";
import Pricing from "./sections/Pricing";
import WhyUs from "./sections/WhyUs";
import Faq from "./sections/Faq";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PricingPage = () => {
        return (
            <div>
                <Navbar/>
                <Pricing/>
                <WhyUs/>
                <Faq/>
                <Footer/>
            </div>
  
  );
};

export default PricingPage;