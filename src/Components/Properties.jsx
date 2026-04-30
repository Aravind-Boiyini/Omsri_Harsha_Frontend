import React from "react";
import propertyimg from '../assets/propertiesimg.png'
import propertyimg1 from '../assets/propertiesimg2.png'
import img1 from '../assets/propertyimg3.jpg'
import img2 from '../assets/propertyimg4.jpg'
import img3 from '../assets/propertyimg5.jpg'
import { Settings, TrendingUp, Shield, Gem } from "lucide-react";

function Properties() {
    return (
        <div className="bg-[#e9e6e1]" >
            <div className="bg-[#e9e6e1] px-6 py-12 md:px-16 lg:px-24">
                <div className="max-w-4xl ml-8">
                    <h1 className="text-3xl md:text-4xl font-serif text-gray-800 mb-4">
                        Our Properties
                    </h1>

                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        Discover a curated portfolio of exceptional real estate opportunities.
                        From serene residential sanctuaries to high-yield commercial hubs,
                        Omshree Harsha delivers architectural integrity and aspirational living
                        in every square foot.
                    </p>
                </div>
            </div>

            <div className="bg-[#e9e6e1] p-6 md:p-1 flex justify-center ">
                <div className="max w-7xl  grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* LEFT CARD */}
                    <div className="bg-white">
                        {/* IMAGE */}
                        <div className="relative">
                            <img
                                src={propertyimg}
                                alt="Open Plots"
                                className="w-full h-64 object-cover"
                            />
                            <span className="absolute top-3 left-3 bg-black text-yellow-400 text-xs px-3 py-1 font-semibold">
                                NEW LAUNCH
                            </span>
                        </div>

                        
                        <div className="p-6">
                            <h2 className="text-xl font-serif text-gray-800 mb-2">
                                Open Plots
                            </h2>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                Strategically located land parcels in high-growth corridors,
                                perfect for custom dream homes or long-term investment portfolios
                                with clear titles and modern infrastructure.
                            </p>

                            <button className="text-orange-500 text-sm font-semibold flex items-center gap-2">
                                VIEW DETAILS →
                            </button>
                        </div>
                    </div>

                    {/* RIGHT CARD */}
                    <div className="bg-white">
                        
                        <div className="relative">
                            <img
                                src={propertyimg1}
                                alt="Luxury Villas"
                                className="w-full h-64 object-cover"
                            />
                            <span className="absolute top-3 left-3 bg-black text-yellow-400 text-xs px-3 py-1 font-semibold">
                                ELITE
                            </span>
                        </div>

                        
                        <div className="p-6">
                            <h2 className="text-xl font-serif text-gray-800 mb-2">
                                Luxury Villas
                            </h2>
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                Exquisitely designed private residences offering unmatched
                                privacy, premium finishes, and integrated smart home technology.
                            </p>

                            <button className="text-orange-500 text-sm font-semibold flex items-center gap-2">
                                VIEW DETAILS →
                            </button>
                        </div>
                    </div>

                </div>
            </div>

            <div className="bg-[#e9e6e1] px-6 py-10 md:px-12 lg:px-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* CARD 1 */}
                    <div className="bg-white h-100">
                        <img src={img1} alt="Residential" className="w-full h-48 object-cover" />

                        <div className="p-6">
                            <h2 className="text-lg font-serif text-gray-800 mb-3">
                                Residential<br />Properties
                            </h2>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                Modern apartments and gated communities designed for the
                                contemporary urban family, focusing on comfort and community.
                            </p>
                        </div>
                    </div>

                    {/* CARD 2 */}
                    <div className="bg-white h-100">
                        <img src={img2} alt="Retail Spaces" className="w-full h-48 object-cover" />

                        <div className="p-6">
                            <h2 className="text-lg font-serif text-gray-800 mb-3">
                                Retail Spaces
                            </h2>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                High-visibility commercial units in bustling neighborhoods,
                                ideal for luxury brands and boutique retail experiences.
                            </p>
                        </div>
                    </div>

                    {/* CARD 3 */}
                    <div className="bg-white h-100">
                        <img src={img3} alt="Commercial" className="w-full h-48 object-cover" />

                        <div className="p-6">
                            <h2 className="text-lg font-serif text-gray-800 mb-3">
                                Commercial<br />Properties
                            </h2>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                State-of-the-art office spaces and corporate hubs designed
                                to foster productivity and elevate business presence.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            <div className="bg-gradient-to-r from-[#062f2f] to-[#021c1c] text-white px-6 py-16 md:px-16 lg:px-24">

               
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-center mb-12">
                    Why Invest with Omshree Harsha?
                </h2>

                {/* GRID */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* ITEM 1 */}
                    <div className="flex gap-4">
                        <div className="border border-yellow-500 p-3 rounded-md">
                            <Settings className="text-yellow-500 w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-yellow-500 font-semibold mb-2">
                                Architectural Integrity
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Every project is built on a foundation of structural excellence and
                                aesthetic perfection, ensuring long-term durability and value.
                            </p>
                        </div>
                    </div>

                    {/* ITEM 2 */}
                    <div className="flex gap-4">
                        <div className="border border-yellow-500 p-3 rounded-md">
                            <TrendingUp className="text-yellow-500 w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-yellow-500 font-semibold mb-2">
                                High Appreciation Potential
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Our properties are located in high-growth corridors, strategically
                                selected to provide maximum capital appreciation for our investors.
                            </p>
                        </div>
                    </div>

                    {/* ITEM 3 */}
                    <div className="flex gap-4">
                        <div className="border border-yellow-500 p-3 rounded-md">
                            <Shield className="text-yellow-500 w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-yellow-500 font-semibold mb-2">
                                Transparent Transactions
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                We uphold the highest standards of transparency with 100% clear
                                titles and legal documentation for every square foot we sell.
                            </p>
                        </div>
                    </div>

                    {/* ITEM 4 */}
                    <div className="flex gap-4">
                        <div className="border border-yellow-500 p-3 rounded-md">
                            <Gem className="text-yellow-500 w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-yellow-500 font-semibold mb-2">
                                Luxury Lifestyle
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Our developments go beyond bricks and mortar, offering curated
                                amenities and premium finishes for an aspirational lifestyle.
                            </p>
                        </div>
                    </div>

                </div>
            </div>


        </div>
    )
}

export default Properties;