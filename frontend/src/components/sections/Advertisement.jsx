import React from "react";
import { motion } from "framer-motion";

const Advertisement = () => {
  const data = [
    {
      icon: "✔️",
      title: "Why It Matters",
      desc: "CrowdFunding adheres to ASCI’s code to protect donor trust and prevent exploitation through advertising. This includes avoiding misleading or emotionally manipulative content and maintaining clarity, dignity, and truthfulness."
    },
    {
      icon: "🛡️",
      title: "Our Commitment",
      desc: "We actively review promotional campaigns to ensure they meet ASCI standards, especially in sensitive fundraisers. This helps uphold public trust while promoting only verified, compassionate storytelling."
    },
  ];

  return (
    <section className="bg-gray-50 py-20">

      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* HEADING */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
          Advertising Standards & Regulatory Compliance
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          At CrowdFunding, we ensure our advertising practices align with nationally recognized ethical guidelines.
          These standards ensure fairness, transparency, and dignity in all campaigns.
        </p>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

          {data.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm 
              hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02] 
              transition duration-300 ease-in-out"
            >

              {/* ICON */}
              <div className="w-14 h-14 mx-auto flex items-center justify-center 
              rounded-full bg-[#8B2C4A] text-white text-xl mb-4">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-[#8B2C4A] mb-2">
                {item.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Advertisement;