import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Trust = () => {
        const navigate = useNavigate();

  return (
    <section>
  <div className="bg-[#F8F4F6] py-16">

  <div className="max-w-7xl mx-auto px-6 text-center">

    {/* HEADING */}
    <h2 className="text-3xl font-semibold text-gray-800">
      Why People Trust{" "}
      <span className="text-[#8B2C4A]">CrowdFunding</span>
    </h2>

    <p className="text-gray-500 mt-2">
      Our commitment to transparency and user-first policies sets us apart
    </p>

    {/* CARDS */}
    <div className="grid md:grid-cols-4 gap-6 mt-10">

      {/* CARD 1 */}
      <div className="bg-white p-6 rounded-xl shadow-sm transition duration-300 hover:shadow-md hover:-translate-y-1">

        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B2C4A]/10 flex items-center justify-center text-[#8B2C4A] text-xl">
          🎁
        </div>

        <h3 className="font-semibold text-gray-800">
          Zero Platform Fees
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Only actual payment processing charges with voluntary tipping model
        </p>
      </div>

      {/* CARD 2 */}
      <div className="bg-white p-6 rounded-xl shadow-sm transition duration-300 hover:shadow-md hover:-translate-y-1">

        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B2C4A]/10 flex items-center justify-center text-[#8B2C4A] text-xl">
          ⏱
        </div>

        <h3 className="font-semibold text-gray-800">
          Fast Withdrawals
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Within 24 hours for INR and 5 working days for foreign currencies
        </p>
      </div>

      {/* CARD 3 */}
      <div className="bg-white p-6 rounded-xl shadow-sm transition duration-300 hover:shadow-md hover:-translate-y-1">

        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B2C4A]/10 flex items-center justify-center text-[#8B2C4A] text-xl">
          🤝
        </div>

        <h3 className="font-semibold text-gray-800">
          Employer Matching
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Employers contribute towards donations by their employees doubling impact
        </p>
      </div>

      {/* CARD 4 */}
      <div className="bg-white p-6 rounded-xl shadow-sm transition duration-300 hover:shadow-md hover:-translate-y-1">

        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B2C4A]/10 flex items-center justify-center text-[#8B2C4A] text-xl">
          👨‍💼
        </div>

        <h3 className="font-semibold text-gray-800">
          Dedicated Support
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Personal relationship managers available via WhatsApp, call & email
        </p>
      </div>

    </div>

    {/* BUTTON */}
    <button 
    onClick={ () => navigate("/code-of-practice")}
    className="mt-10 border border-[#8B2C4A] text-[#8B2C4A] px-6 py-3 rounded-full hover:bg-[#8B2C4A]/10 transition">
      Read about our code of practice
    </button>

  </div>
</div>
    </section>
  );
};

export default Trust;