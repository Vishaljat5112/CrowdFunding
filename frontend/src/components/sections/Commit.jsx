import React from "react";

const Commit = () => {
  return (
    <section className="bg-gray-50 py-16">

      <div className="max-w-5xl mx-auto px-6">

        {/* HEADING */}
        <h2 className="text-2xl md:text-3xl font-semibold text-[#8B2C4A] mb-8">
          Our Commitment to Ethical Representation: In Adherence to NCPCR Guidelines
        </h2>

        {/* CARD 1 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition">

          <h3 className="font-semibold text-yellow-800 mb-2">
            About NCPCR
          </h3>

          <p className="text-gray-700 text-sm leading-relaxed">
            The National Commission for Protection of Child Rights (NCPCR) is a statutory body under the CPCR Act, 2005,
            mandated to monitor and ensure protection of child rights in India. It also oversees the implementation of
            POCSO Act, 2012; JJ Act, 2015 and RTE Act, 2009.
          </p>

        </div>

        {/* CARD 2 */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition">

          <h3 className="font-semibold text-yellow-800 mb-2">
            NCPCR Guideline
          </h3>

          <p className="text-gray-700 text-sm leading-relaxed">
            The Commission observes that using pictures or videos showcasing vulnerable children in deplorable conditions
            for fundraising violates child rights and the Juvenile Justice Act, 2015. It recommends refraining from such practices.
          </p>

        </div>

        {/* CARD 3 */}
        <div className="bg-green-50 border-l-4 border-green-500 rounded-xl p-6 shadow-sm hover:shadow-md transition">

          <h3 className="font-semibold text-green-800 mb-3">
            CrowdFunding's Practice
          </h3>

          <ul className="space-y-3 text-sm text-gray-700">

            <li>
              <span className="font-semibold text-green-700">
                Respectful Visual Representation:
              </span>{" "}
              Images/videos of minors always blur eyes and never disclose names. Campaigns undergo strict review.
            </li>

            <li>
              <span className="font-semibold text-green-700">
                Informed Consent and Caregiver Involvement:
              </span>{" "}
              Consent is recorded in English and native language. Parents are briefed on content usage.
            </li>

            <li>
              <span className="font-semibold text-green-700">
                Sensitive Storytelling:
              </span>{" "}
              Avoid portraying children in pitiable conditions or using guilt-inducing narratives.
            </li>

            <li>
              <span className="font-semibold text-green-700">
                Platform Moderation and Escalation Protocols:
              </span>{" "}
              Content is monitored by trained teams and violations are escalated as per protocol.
            </li>

          </ul>

        </div>

      </div>
    </section>
  );
};

export default Commit;