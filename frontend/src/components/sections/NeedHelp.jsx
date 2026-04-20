import React from "react";

const NeedHelp = () => {
  return (
    <section className="bg-[#8B2C4A] py-12">

      <div className="max-w-4xl mx-auto text-center px-6">

        {/* TEXT */}
        <h2 className="text-2xl md:text-3xl font-semibold text-white">
          Need help to setup your free fundraiser?
        </h2>

        {/* BUTTON */}
        <button className="mt-6 bg-white text-[#8B2C4A] px-6 py-3 rounded-full font-medium hover:opacity-90 transition flex items-center gap-2 mx-auto">
          📞 Request a call
        </button>

      </div>

    </section>
  );
};

export default NeedHelp;