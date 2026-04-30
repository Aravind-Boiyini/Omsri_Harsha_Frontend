import React from "react";
import container from "../assets/Container.png";
import office from "../assets/OfficeInterior.png";
import Architecture from "../assets/Architecture.png";
import livingSpace from "../assets/livingSpace.png";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate()

  const services = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#1a2e3b]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 10v4m4-4v4m4-4v4"
          />
        </svg>
      ),
      title: "Open Plots",
      desc: "Strategic locations for your future dreams and investments.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#1a2e3b]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0h6"
          />
        </svg>
      ),
      title: "Residential",
      desc: "Modern homes designed for comfort and luxury living.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#1a2e3b]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.5 6h13M7 13l-1-5m5 5v6m4-6v6"
          />
        </svg>
      ),
      title: "Retail",
      desc: "Prime retail spaces in high-traffic urban locations.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#1a2e3b]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2M5 21H3M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 8v-4h4v4H9z"
          />
        </svg>
      ),
      title: "Commercial",
      desc: "Next-generation office spaces for growing businesses.",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-[#1a2e3b]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11"
          />
        </svg>
      ),
      title: "Luxury Villas",
      desc: "Bespoke living experiences for the elite lifestyle.",
    },
  ];

  const reasons = [
    {
      num: "01",
      title: "Uncompromising Quality",
      desc: "We source only the finest materials and employ expert craftsmen for every project.",
    },
    {
      num: "02",
      title: "Transparency & Trust",
      desc: "Clear communication and honest dealings are the bedrock of our company values.",
    },
    {
      num: "03",
      title: "Timely Delivery",
      desc: "Your time is valuable. We pride ourselves on meeting every project milestone.",
    },
    {
      num: "04",
      title: "Prime Locations",
      desc: "Strategic asset placement ensures your investment appreciates over time.",
    },
    {
      num: "05",
      title: "Architectural Integrity",
      desc: "Buildings that aren't just functional but are works of art designed for life.",
    },
  ];

  return (
    <div>
      {/* ───── HERO SECTION ───── */}
      <section className="relative h-screen w-full flex-shrink-0">
        <img
          src={container}
          alt="hero"
          className="absolute inset-0 w-full h-full object-fill"
        />
        <div className="relative z-10 flex items-center h-full px-6 md:px-16">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-serif leading-tight">
              <span className="text-white">Building Trust.</span>
              <br />
              <span className="text-orange-500">Creating Spaces.</span>
            </h1>
            <p className="mt-6 text-gray-300 text-sm md:text-base leading-6">
              Experience a new standard of architectural integrity and
              aspirational living with Omshree Harsha's premium real estate
              developments.
            </p>
            <div className="mt-8 flex gap-4">
              <button className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-3 rounded-md font-medium flex items-center gap-2" onClick={() => navigate('/properties')}>
                Explore Properties →
              </button>
              <button className="border border-white text-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition" onClick={() => navigate('/contact')}>
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───── LEGACY SECTION ───── */}
      <div
        className="bg-[#FBF9F4] flex items-center justify-center px-10"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="rounded-sm w-full max-w-6xl bg-[#FBF9F4] mt-20 mb-20">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            {/* Left: Image + Badge */}
            <div className="relative flex-shrink-0 w-[480px]">
              <div className="rounded-xl overflow-hidden w-full h-[560px] relative bg-[#1a3a4a]">
                <img
                  src={office}
                  alt="Office"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-5 -right-10 bg-white shadow-lg px-12 py-8 rounded-sm border-l-4 border-[#c8a84b]">
                <p
                  className="text-2xl font-bold text-[#1a2e3b]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  4+ Years
                </p>
                <p className="text-xs text-gray-500 leading-tight mt-0.5">
                  Of Dedicated Real
                  <br />
                  Estate Excellence
                </p>
              </div>
            </div>

            {/* Right: Content */}
            <div className="flex-1 py-6 pl-4">
              <p className="text-sm font-semibold tracking-[0.2em] text-[#c8a84b] uppercase mb-3">
                Since 2020
              </p>

              <h2
                className="text-5xl font-bold text-[#1a2e3b] leading-tight mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Legacy of
                <br />
                Excellence
              </h2>

              <p className="text-base text-gray-600 leading-relaxed mb-8 max-w-lg">
                At Omshree Harsha, we specialize in delivering high-quality
                residential and commercial properties that redefine urban
                living. Our commitment to transparency, quality construction,
                and timely delivery has made us a trusted name for
                high-net-worth individuals and families.
              </p>

              {/* Feature Badges */}
              <div className="flex gap-8 mb-8">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#f5f0e8] border border-[#c8a84b] flex items-center justify-center text-[#c8a84b] text-base">
                    ✓
                  </span>
                  <span className="text-sm font-semibold text-[#1a2e3b]">
                    Premium
                    <br />
                    Quality
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#f5f0e8] border border-[#c8a84b] flex items-center justify-center text-[#c8a84b] text-base">
                    ◈
                  </span>
                  <span className="text-sm font-semibold text-[#1a2e3b]">
                    Client Centric
                  </span>
                </div> 
              </div>

              {/* CTA */}
              <button className="text-xs font-semibold tracking-[0.15em] uppercase text-[#1a2e3b] border-b-2 border-[#1a2e3b] pb-0.5 hover:text-[#c8a84b] hover:border-[#c8a84b] transition-colors" onClick={() => navigate('/about')}>
                Read Our Story
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ───── CORE SERVICES SECTION ───── */}
      <div className="bg-[#f5f3EE] flex items-center justify-center">
        <div className="w-full max-w-6xl mb-20">
          <div className="text-center mb-10 mt-20">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a84b] uppercase mb-2">
              What We Offer
            </p>
            <h2
              className="text-4xl font-bold text-[#1a2e3b]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Core Services
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* Row 1 */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              {services.slice(0, 3).map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-5 h-40 w-90 rounded-xl flex flex-col justify-center gap-4"
                >
                  <div className="w-10 h-10 bg-[#f0ece4] rounded-sm flex items-center justify-center">
                    {service.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a2e3b] mb-1">
                      {service.title}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-3 gap-4">
              {services.slice(3).map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-5 h-40 w-90 rounded-xl flex flex-col gap-4"
                >
                  <div className="w-10 h-10 bg-[#f0ece4] rounded-sm flex items-center justify-center">
                    {service.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a2e3b] mb-1">
                      {service.title}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
              <div className="bg-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* ───── WHY US SECTION ───── */}

      <div className="bg-white py-16 px-6 mb-10">

        <p className="text-sm text-center font-semibold tracking-[0.2em] mb-10 mt-3 text-[#6b9ca8] uppercase">
          Why Us
        </p>

        <div className="flex items-center justify-center">

        <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold text-[#1a2e3b] mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Why Choose Omshree Harsha?
            </h2>
            <div className="flex flex-col gap-6">
              {reasons.map((item) => (
                <div key={item.num} className="flex gap-4 items-start">
                  <div className="min-w-[45px] h-11 bg-[#f0ece4] rounded-md flex items-center justify-center text-sm font-semibold text-[#1a2e3b]">
                    {item.num}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-[#1a2e3b] mb-1">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Images */}
          <div className="grid grid-cols-2 gap-4 h-[400px]">
            <img
              src={Architecture}
              alt="architecture"
              className="w-full h-100 object-cover rounded-lg"
            />
            <img
              src={livingSpace}
              alt="interior"
              className="w-full h-80 mt-50 object-cover rounded-lg"
            />
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
