import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const Footer = () => {

    const { token } = useSelector((state) => state.auth);
const navigate = useNavigate();

const handleStart = () => {
  if (!token) {
    navigate("/login");
  } else {
    navigate("/creator/create"); // ya /creator/create jo tera route hai
  }
};


  return (
    <footer className="bg-[#F8F4F6] pt-12">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* LEFT LINKS */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">CrowdFunding</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:text-[#8B2C4A] cursor-pointer">About us</li>
            <li className="hover:text-[#8B2C4A] cursor-pointer">Team</li>
            <li className="hover:text-[#8B2C4A] cursor-pointer">Careers</li>
            <li className="hover:text-[#8B2C4A] cursor-pointer">Contact</li>
            <li className="hover:text-[#8B2C4A] cursor-pointer">Resources</li>
            <li className="hover:text-[#8B2C4A] cursor-pointer">Blogs</li>
          </ul>
        </div>

        {/* ADDRESS */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-3">
            Singapore office address
          </h3>

          <p className="text-sm text-gray-600 leading-6">
            CrowdFunding Social Ventures (International) Pte. Ltd. <br />
            28 Bukit Pasoh Road, YWCA Fort Canning Lodge, <br />
            Singapore 089842
          </p>

          {/* PAYMENT */}
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">Supported by</p>
            <div className="flex gap-3 text-xs text-gray-500">
              <span>VISA</span>
              <span>Mastercard</span>
              <span>Paytm</span>
              <span>AmEx</span>
            </div>
          </div>
        </div>

        {/* CENTER CTA */}
        <div className="text-center md:text-left">

          <button  onClick={handleStart} className="bg-[#8B2C4A] text-white px-6 py-3 rounded-full hover:opacity-90 transition">
            Start a fundraiser
          </button>

          <div className="mt-4 text-sm text-gray-600 space-x-3">
            <span className="hover:text-[#8B2C4A] cursor-pointer">Pricing</span>
            <span className="hover:text-[#8B2C4A] cursor-pointer">Reviews</span>
            <span className="hover:text-[#8B2C4A] cursor-pointer">FAQs</span>
          </div>

          {/* SOCIAL */}
          <div className="mt-4 flex gap-3 justify-center md:justify-start">

            <div className="w-8 h-8 rounded-full border flex items-center justify-center text-sm cursor-pointer hover:bg-[#8B2C4A] hover:text-white transition">
              f
            </div>

            <div className="w-8 h-8 rounded-full border flex items-center justify-center text-sm cursor-pointer hover:bg-[#8B2C4A] hover:text-white transition">
              t
            </div>

            <div className="w-8 h-8 rounded-full border flex items-center justify-center text-sm cursor-pointer hover:bg-[#8B2C4A] hover:text-white transition">
              in
            </div>

            <div className="w-8 h-8 rounded-full border flex items-center justify-center text-sm cursor-pointer hover:bg-[#8B2C4A] hover:text-white transition">
              ig
            </div>

          </div>
        </div>

        {/* RIGHT MOBILE */}
        <div className="bg-gray-50 p-6 rounded-xl text-center">

          <p className="text-sm text-gray-600 mb-2">
            Set up, manage and promote your fundraiser with our app
          </p>

          <p className="text-[#8B2C4A] font-medium mb-4">
            Download Now!
          </p>

          <div className="flex flex-col gap-3 items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-10"
            />
          </div>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="mt-10 bg-gray-900 text-gray-300 text-sm py-4 text-center">
        Security & Privacy &nbsp; | &nbsp; Conditions of use &nbsp; | &nbsp;
        © 2010 - 2026 crowdfunding.org. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;