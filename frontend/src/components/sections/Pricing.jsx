import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import heroImg from "../../assets/Pricing-1.png"; //  image path

const Pricing = () => {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleStart = () => {
    if (!token) {
      navigate("/login");
    } else {
      navigate("/creator/create");
    }
  };

  return (
    <section className="bg-[#8B2C4A] text-white py-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div className="flex justify-center">
          <img
            src={heroImg}
            alt="pricing"
            className="w-full max-w-md"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>

          <h2 className="text-xl md:text-2xl font-medium tracking-wide">
            FREE FUNDRAISING FOR ALL!
          </h2>

          <h1 className="text-5xl md:text-6xl font-bold mt-3">
            0%
            <span className="text-2xl ml-2 font-medium">
              PLATFORM FEES
            </span>
          </h1>

          {/* LINE */}
          <div className="border-t border-white/30 my-6"></div>

          <p className="text-lg md:text-xl font-medium">
            RAISE MAXIMUM FUNDS FOR THE CAUSE YOU CARE ABOUT
          </p>

          {/* LINE */}
          <div className="border-t border-white/30 my-6"></div>

          {/* BUTTON */}
          <button
            onClick={handleStart}
            className="bg-white text-[#8B2C4A] px-6 py-3 rounded-full font-medium hover:opacity-90 transition"
          >
            Start a fundraiser
          </button>

        </div>

      </div>
    </section>
  );
};

export default Pricing;