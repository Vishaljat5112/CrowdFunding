import { useEffect, useState } from "react";
import userApi from "../../services/userApi";
import CampaignCard from "../CampaignCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const CampaignSlider = () => {
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const res = await userApi.get("/campaigns/all");
      setCampaigns(res.data.reverse());
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="mt-20 px-4 md:px-10">

      {/* SLIDER CONTAINER */}
      <div className="max-w-6xl mx-auto relative">

        {/*  LEFT BUTTON */}
        <div className="swiper-button-prev-custom absolute left-[-60px] top-1/2 -translate-y-1/2 z-10">
          <button className="w-11 h-11 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:scale-105 transition">
            ‹
          </button>
        </div>

        {/*  RIGHT BUTTON */}
        <div className="swiper-button-next-custom absolute right-[-60px] top-1/2 -translate-y-1/2 z-10">
          <button className="w-11 h-11 bg-white border border-gray-300 rounded-full shadow flex items-center justify-center hover:scale-105 transition">
            ›
          </button>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {campaigns.map((c) => (
            <SwiperSlide key={c.id}>
              <div className="scale-95">
                <CampaignCard campaign={c} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* SEE MORE BUTTON */}
      <div className="flex justify-center mt-8 mb-10">
        <button
          onClick={() => (window.location.href = "/campaigns")}
          className="text-[#8B2C4A] text-sm font-medium hover:underline"
        >
          See more fundraisers
        </button>
      </div>

      {/* HIDE DEFAULT SWIPER BUTTONS */}
      <style>
        {`
          .swiper-button-next,
          .swiper-button-prev {
            display: none;
          }
        `}
      </style>

    </div>
  );
};

export default CampaignSlider;