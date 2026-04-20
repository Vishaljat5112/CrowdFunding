import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import home from "../../assets/home.svg";

const Hero = () => {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleCreate = () => {
    if (!token) {
      navigate("/login");
    } else {
      navigate("/creator/create");
    }
  };

  return (
    <section className="bg-[#F8F4F6] py-16">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT */}
        <div>

          {/* BADGE */}
          <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm text-sm text-gray-600 mb-6">
            Trusted by millions since 2010
          </div>

          {/* HEADING */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Crowdfunding for <br />
            India with{" "}
            <span className="text-[#8B2C4A]">Trust</span> & <br />
            Transparency
          </h1>

          {/* DESC */}
          <p className="text-gray-600 mt-5 max-w-md">
            From personal needs and medical emergencies to NGOs,
            our crowdfunding platform makes it easy to raise funds in India.
          </p>

          {/* BUTTONS */}
          <div className="mt-6 flex gap-4 flex-wrap">

            <button
              onClick={handleCreate}
              className="bg-[#8B2C4A] text-white px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              Start a fundraiser
            </button>

            <button
              onClick={() => navigate("/campaigns")}
              className="border border-[#8B2C4A] text-[#8B2C4A] px-6 py-3 rounded-full hover:bg-[#8B2C4A]/10 transition"
            >
              Donate now
            </button>

          </div>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center">

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <img
              src={home}
              alt="Crowdfunding"
              className="w-full max-w-md rounded-lg"
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;