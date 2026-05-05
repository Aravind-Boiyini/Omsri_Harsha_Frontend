import React from "react";
import container from "../assets/pngtree-buildings-in-the-middle-of-a-large-city-at-sunset-image_13135026.jpg";
import office from "../assets/OfficeInterior.png";
import Architecture from "../assets/Architecture.png";
import livingSpace from "../assets/livingSpace.png";
import { useNavigate } from "react-router-dom";
import mobileproperty from "../assets/mobileproperty.png";
import featuredproperty1 from "../assets/featuredproperty1.png";
import featuredproperty2 from "../assets/featurerdpropety2.png";
import featuredproperty3 from "../assets/featuredproperty3.png";
import { BadgeCheck, ShieldCheck, Building2, Users } from "lucide-react";

import handimage from "../assets/handshakeimg.jpg";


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
            <div className="mt-8 flex gap-3">
              <button
                className="bg-orange-500 hover:bg-orange-600 text-black px-3 py-1.5 text-xs md:px-6 md:py-3 md:text-base rounded-md font-medium flex items-center gap-2"
                onClick={() => navigate('/properties')}
              >
                Explore Properties →
              </button>

              <button
                className="border border-white text-white px-3 py-1.5 text-xs md:px-6 md:py-3 md:text-base rounded-md hover:bg-white hover:text-black transition"
                onClick={() => navigate('/contact')}
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ───── LEGACY SECTION ───── */}
      <div
        className="bg-[#FBF9F4] hidden md:flex  flex items-center justify-center px-10"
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

      {/*  Mobile Stats Section */}
      <div className="md:hidden  py-12 flex flex-col items-center gap-12">

        <div className="text-center">
          <p className="text-4xl font-bold text-[#1a2e3b]">4+</p>
          <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mt-2">
            Years Experience
          </p>
        </div>

        <div className="text-center">
          <p className="text-4xl font-bold text-[#1a2e3b]">200+</p>
          <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mt-2">
            Properties
          </p>
        </div>

        <div className="text-center">
          <p className="text-4xl font-bold text-[#1a2e3b]">150+</p>
          <p className="text-xs tracking-[0.2em] text-gray-500 uppercase mt-2">
            Happy Clients
          </p>
        </div>

      </div>

      {/*  Mobile Legacy Section */}
      <div className="md:hidden  px-4 py-10">


        <div className="w-full h-[260px] rounded-xl overflow-hidden mb-6">
          <img
            src={office}
            alt="Office"
            className="w-full h-full object-cover"
          />
        </div>


        <p className="text-[10px] tracking-[0.2em] text-[#c8a84b] uppercase mb-2">
          Our Legacy
        </p>

        <h2
          className="text-xl font-bold text-[#1a2e3b] leading-snug mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          4+ Years of Real <br /> Estate Excellence
        </h2>

        <p className="text-xs text-gray-600 leading-relaxed mb-4">
          Omshree Harsha has built a reputation on the pillars of integrity and visionary design.
          Our journey began with a simple mission: to bridge the gap between architectural
          aspiration and reality. Over the past four years, we have evolved into a trusted name,
          specializing in high-yield properties and bespoke residential developments.
        </p>

        <p className="text-xs text-gray-600 leading-relaxed mb-6">
          We don’t just sell property; we curate lifestyles. Our deep understanding of market
          dynamics combined with an uncompromising commitment to quality ensures every project
          we touch becomes a landmark.
        </p>


        <button
          onClick={() => navigate('/about')}
          className="bg-[#1a2e3b] text-white text-xs px-4 py-2 rounded-md"
        >
          READ MORE
        </button>

      </div>

      {/* ───── CORE SERVICES SECTION ───── */}
      <div className="bg-[#f5f3EE] hidden md:flex  items-center justify-center">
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

      <div className=" px-4 py-12 md:hidden">

        <div className="text-center mb-8">
          <p className="text-[10px] tracking-[0.2em] text-[#c8a84b] uppercase mb-2">
            SPECIALIZATIONS
          </p>
          <h2
            className="text-2xl font-bold text-[#1a2e3b]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Offerings
          </h2>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-5">
          {services.slice(0, 3).map((service, index) => (
            <div
              key={index}
              className={`p-6 rounded-sm ${index === 1
                ? "bg-[#0f2d44] text-white"
                : "bg-[#dfe3ea] text-[#1a2e3b]"
                }`}
            >
              {/* Icon */}
              <div className="mb-4 text-[#c8a84b] text-xl">
                {service.icon}
              </div>

              {/* Title */}
              <p className="text-sm font-semibold mb-1">
                {service.title}
              </p>

              {/* Description */}
              <p
                className={`text-xs leading-relaxed ${index === 1 ? "text-gray-300" : "text-gray-600"
                  }`}
              >
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="md:hidden b px-4 py-6">
        {/* Card */}
        <div className="border border-gray-300 p-4 bg-[#e9e9e9]">


          <span className="inline-block bg-[#e5c07b] text-[10px] px-3 py-1 mb-3">
            NEW ARRIVAL
          </span>


          <h2
            className="text-xl font-semibold text-[#1a2e3b] mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Luxury Villas
          </h2>


          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            Signature estates offering unparalleled privacy and bespoke architectural details.
          </p>

          {/* Arrow */}
          <div className="text-[#a67c2d] text-lg mb-4">
            →
          </div>

          {/* Image */}
          <div className="w-full">
            <img
              src={mobileproperty} // replace with your actual image path
              alt="Luxury Villa"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>


        <div className="mt-6 bg-[#cfd6e3] p-5">
          <div className="text-[#a67c2d] text-xl mb-3">
            ⛰
          </div>

          <h3 className="text-base font-semibold text-[#1a2e3b] mb-1">
            Plots
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed">
            Investment-grade land opportunities in developing sectors.
          </p>
        </div>
      </div>


      <div className="md:hidden  px-4 py-8">

        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <p className="text-[11px] tracking-[0.2em] text-[#c8a84b] uppercase mb-2">
              Curated Selection
            </p>
            <h2
              className="text-2xl font-bold text-[#1a2e3b] leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured <br /> Properties
            </h2>
          </div>

          <div className="text-right mt-6">
            <p className="text-xs text-[#1a2e3b] flex items-center gap-1 justify-end">
              VIEW <span>→</span>
            </p>
            <p className="text-xs text-[#1a2e3b] border-b border-[#c8a84b] inline-block">
              ALL
            </p>
          </div>
        </div>


        <div className="relative px-4 py-6 mb-4">
          <img
            src={featuredproperty1} // replace with your image
            alt="property"
            className="w-full h-auto object-cover"
          />


          <span className="absolute top-3 left-3 bg-white text-[10px] px-2 py-1">
            AVAILABLE
          </span>
        </div>


        <p className="text-lg font-semibold text-[#1a2e3b] mb-1">
          ₹3.45 Cr
        </p>


        <h3 className="text-sm font-semibold text-[#1a2e3b] mb-1">
          The Celestial Penthouse
        </h3>

        <p className="text-xs text-gray-500 mb-3">
          Downtown Hub, Floor 42
        </p>

        {/* Divider */}
        <div className="border-t border-gray-300 mb-3"></div>


        <div className="flex justify-between text-[11px] text-gray-500">
          <span>🛏 4 Beds</span>
          <span>🛁 3.5 Baths</span>
          <span>📐 3,200 sqft</span>
        </div>

        <div className="md:hidden mt-5 px-4 py-6">

          {/* Image Section */}
          <div className="relative mb-4">
            <img
              src={featuredproperty2}
              alt="estate"
              className="w-full h-auto object-cover"
            />

            {/* Tag */}
            <span className="absolute top-3 left-3 bg-[#e5c07b] text-[10px] px-2 py-1">
              SIGNATURE
            </span>
          </div>

          {/* Price */}
          <p className="text-lg font-semibold text-[#1a2e3b] mb-1">
            ₹1.20 Cr
          </p>

          {/* Title */}
          <h3 className="text-sm font-semibold text-[#1a2e3b] mb-1">
            Harsha Woods Estate
          </h3>

          {/* Location */}
          <p className="text-xs text-gray-500 mb-3">
            Oakridge Enclave
          </p>

          {/* Divider */}
          <div className="border-t border-gray-300 mb-3"></div>

          {/* Features */}
          <div className="flex justify-between text-[11px] text-gray-500">
            <span>🛏 3 Beds</span>
            <span>🛁 2 Baths</span>
            <span>📐 2,400 sqft</span>
          </div>

        </div>

        <div className="md:hidden  px-4 py-6">

          {/* Image Section */}
          <div className="relative mb-4">
            <img
              src={featuredproperty3} // replace with your image
              alt="commercial property"
              className="w-full h-auto object-cover"
            />


            <span className="absolute top-3 left-3 bg-white text-[10px] px-2 py-1">
              COMMERCIAL
            </span>
          </div>


          <p className="text-lg font-semibold text-[#1a2e3b] mb-1">
            ₹8.75 Cr
          </p>


          <h3 className="text-sm font-semibold text-[#1a2e3b] mb-1">
            The Quartz Plaza
          </h3>


          <p className="text-xs text-gray-500 mb-3">
            Central Business District
          </p>

          {/* Divider */}
          <div className="border-t border-gray-300 mb-3"></div>


          <div className="flex justify-between text-[11px] text-gray-500">
            <span>🏢 Offices</span>
            <span>🏙 15 Units</span>
            <span>📐 12,500 sqft</span>
          </div>

        </div>


      </div>


      <div className="block lg:hidden bg-[#021B33] px-4 py-6">

        <div className="text-center mb-6">
          <p className="text-[#C9A96E] text-xs tracking-widest uppercase">
            Our Projects
          </p>
          <h2 className="text-white text-2xl font-semibold mt-2">
            Gallery Preview
          </h2>
        </div>


        <div className="flex flex-col gap-4">
          <img
            src={featuredproperty1}
            alt=""
            className="w-full h-40 object-cover"
          />
          <img
            src={featuredproperty2}
            alt=""
            className="w-full h-40 object-cover"
          />
          <img
            src={featuredproperty3}
            alt=""
            className="w-full h-40 object-cover"
          />
        </div>
      </div>

      <div className="block lg:hidden bg-[#E6EBF2] px-4 py-6 ">

        <h2 className="text-[#1E2A38] text-2xl font-semibold leading-snug mb-6">
          Why Choose <br /> Omshree Harsha?
        </h2>


        <div className="flex flex-col gap-9">
          {/* Item 1 */}
          <div className="flex gap-4">
            <div className="bg-[#E7C384] p-3 rounded">
              <BadgeCheck className="text-black w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#1E2A38] font-semibold">
                4+ Years Experience
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                A proven track record of delivering excellence in every square foot.
              </p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="flex gap-4">
            <div className="bg-[#E7C384] p-3 rounded">
              <ShieldCheck className="text-black w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#1E2A38] font-semibold">Trusted Deals</h3>
              <p className="text-gray-600 text-sm mt-1">
                Transparent processes ensuring complete security for your investments.
              </p>
            </div>
          </div>

          {/* Item 3 */}
          <div className="flex gap-4">
            <div className="bg-[#E7C384] p-3 rounded">
              <Building2 className="text-black w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#1E2A38] font-semibold">Market Knowledge</h3>
              <p className="text-gray-600 text-sm mt-1">
                Expert insights that help you navigate complex real estate landscapes.
              </p>
            </div>
          </div>

          {/* Item 4 */}
          <div className="flex gap-4">
            <div className="bg-[#E7C384] p-3 rounded">
              <Users className="text-black w-5 h-5" />
            </div>
            <div>
              <h3 className="text-[#1E2A38] font-semibold">E-Infra Partner</h3>
              <p className="text-gray-600 text-sm mt-1">
                Collaborating with industry leaders to bring sustainable infrastructure.
              </p>
            </div>
          </div>
        </div>


         <div className="block lg:hidden bg-[#0B2A45] px-4 py-8 mt-15">
        <div className="flex flex-col items-center text-center">
          {/* Icon */}
          <div className="bg-[#E7C384] p-3 rounded mb-4">
            <Building2 className="w-6 h-6 text-black" />
          </div>

          {/* Title */}
          <h3 className="text-white text-lg font-semibold mb-2">
            Wide Range
          </h3>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs mb-6">
            From compact urban studios to expansive industrial plots, our
            portfolio caters to every vision.
          </p>

          {/* Image */}
          <img
            src={handimage}
            alt=""
            className="w-full max-w-xs h-44 object-cover"
          />
        </div>
      </div>

      
      </div>

       <div className="block lg:hidden bg-[#0B2A45] px-4 py-6">
      <div className="text-center">
        {/* Heading */}
        <h2 className="text-white text-3xl font-semibold leading-tight mb-4">
          Looking <br />
          for the <br />
          Right <br />
          Property?
        </h2>

        {/* Sub text */}
        <p className="text-gray-300 text-sm leading-relaxed mb-6">
          Connect with our consultants today for a personalized
          property walkthrough.
        </p>

        {/* Button */}
        <button className="bg-[#E7C384] text-[#1E2A38] px-8 py-3 text-sm tracking-widest">
          GET IN TOUCH
        </button>
      </div>
    </div>


     

      {/* ───── WHY US SECTION ───── */}

      <div className="bg-white py-16 px-6 mb-10 hidden sm:block">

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
