import React from "react";
import mobileImg from "../../assets/image.png";
const MobileApp = () => {
  return (
    <section className="bg-white py-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT */}
        <div>

          {/* BADGE */}
          <div className="inline-block bg-gray-100 text-gray-600 px-4 py-2 rounded-full text-sm mb-6">
            Mobile App
          </div>

          {/* HEADING */}
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
            Fundraise More Efficiently with Our Mobile App
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-600 mt-4 max-w-md">
            Manage your fundraiser, track donations, and reach out to your network - all
            from the convenience of your smartphone.
          </p>

          {/* FEATURES */}
          <div className="mt-6 space-y-4">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#8B2C4A]/10 text-[#8B2C4A]">
                ⚡
              </div>
              <p className="text-gray-700">
                Send quick updates to donors
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#8B2C4A]/10 text-[#8B2C4A]">
                🛡
              </div>
              <p className="text-gray-700">
                Securely withdraw funds
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#8B2C4A]/10 text-[#8B2C4A]">
                🎁
              </div>
              <p className="text-gray-700">
                Thank donors with personalized messages
              </p>
            </div>

          </div>

          {/* STORE BUTTONS */}
          <div className="flex gap-4 mt-6 flex-wrap">

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-12 cursor-pointer"
            />

            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-12 cursor-pointer"
            />

          </div>

        </div>

        {/* RIGHT */}
        <div className="flex justify-center">

          <div className="bg-gray-50 p-6 rounded-3xl shadow-sm">

            <img
             src={mobileImg}
              alt="Mobile App"
              className="w-full max-w-lg"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default MobileApp;