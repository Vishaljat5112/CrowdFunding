import React from "react";

const CommitmentSection = () => {
  const data = [
    {
      icon: "👤",
      title: "Dignified Storytelling",
      desc: "Uphold the dignity of the individuals and families whose stories are shared"
    },
    {
      icon: "❤️",
      title: "Voluntary Giving",
      desc: "Avoid inducing guilt or shame in donors—the choice to give must always remain voluntary"
    },
    {
      icon: "💬",
      title: "Transparent Communication",
      desc: "Ensure donors are provided with clear, complete, and respectful information"
    },
  ];

  return (
    <section className="bg-gray-50 py-20">

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-3xl font-semibold text-gray-800 mb-4">
          Our Commitment to Ethical Fundraising
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          In 2014, we witnessed a shift in how people turned to communities for help.
          As crowdfunding grows, so does our responsibility to ensure ethical storytelling.
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-8">

          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg 
              transform hover:-translate-y-2 hover:scale-[1.02] 
              transition duration-300 ease-in-out"
            >

              {/* ICON */}
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#8B2C4A] text-white text-xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-[#8B2C4A] mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default CommitmentSection;