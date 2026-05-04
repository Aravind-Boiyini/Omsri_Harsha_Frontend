import React from "react";
import Abouthhero from '../assets/abouthero2.png'
import About2 from '../assets/About2.png'
import { DraftingCompass, Eye, Handshake, Rocket, ShieldCheck } from "lucide-react";

function AboutUs() {
    return (
        <div className="bg-[#f7f5f2]">
            <div className="relative w-full h-[80vh]">

                {/* Background Image */}
                <img
                    src={Abouthhero}
                    alt="building"
                    className="absolute inset-0 w-full h-full object-fill"
                />

                {/* Dark Overlay (for better text visibility) */}
                <div className="absolute inset-0 bg-black/30"></div>

                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

                    <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-serif font-semibold leading-tight">
                        About Omshree Harsha Real Estate
                    </h1>

                    <p className="text-white/90 mt-6 max-w-2xl text-sm md:text-lg leading-relaxed">
                        Building a legacy of trust and architectural excellence, where every
                        space tells a story of aspirational living.
                    </p>

                </div>
            </div>

            <div className="w-full bg-[#f7f5f2] mt-15 px-4 md:px-12">
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">


                    <div className="bg-[#f1efed] rounded-xl p-8 border-t-4 border-orange-500 shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-orange-500 text-2xl"><Rocket size={30} /></span>
                            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-800">
                                Our <br /> Mission
                            </h2>
                        </div>

                        <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                            Our mission is to redefine urban living by delivering premium real
                            estate projects that blend modern functionality with aesthetic
                            elegance. We strive to provide unparalleled value to our clients
                            through innovation, dedication, and a commitment to quality that
                            transcends expectations.
                        </p>

                        <p className="text-xs text-orange-500 mt-6 tracking-widest">
                            STRATEGIC ALLIANCE
                        </p>
                    </div>


                    <div className="bg-[#0f2a2a] rounded-xl p-8 shadow-sm text-white">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-orange-500 text-2xl"><Eye size={20} /></span>
                            <h2 className="text-2xl md:text-3xl font-serif font-semibold">
                                Our Vision
                            </h2>
                        </div>

                        <p className="text-white/80 leading-relaxed text-sm md:text-base">
                            To be the most trusted name in the real estate industry, recognized
                            globally for creating sustainable, high-value environments that
                            inspire and enrich the lives of the communities we build for.
                        </p>
                    </div>

                </div>
            </div>

            <div className="w-full bg-[#f5f3ef] mt-5  px-4 md:px-12 ">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                    {/* LEFT CONTENT */}
                    <div className="mt-15 mb-10" >
                        <h2 className="text-3xl md:text-3xl font-serif  text-gray-900 leading-tight">
                            Decades of  Growth  & Global Partnerships
                        </h2>

                        <p className="mt-6 text-gray-600 leading-relaxed max-w-md text-sm md:text-base">
                            With over two decades of industry experience, Omshree Harsha Real
                            Estate has evolved from a boutique developer to a dominant market
                            leader. Our journey is marked by consistent delivery and a focus on
                            high-yield assets.
                        </p>

                        {/* Card */}
                        <div className="mt-10 bg-[#ebe7e3] p-6 rounded-md border-l-4 border-gray-800 max-w-md">
                            <h3 className="text-xl font-serif font-semibold text-gray-800">
                                The E Infra Partnership
                            </h3>

                            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                                Our strategic partnership with E Infra brings together global
                                technical expertise and local market intelligence. This synergy
                                allows us to execute large-scale infrastructural projects with
                                surgical precision and world-class standards.
                            </p>
                        </div>
                    </div>

                    {/* RIGHT IMAGE SECTION */}
                    <div className="relative flex justify-center">

                        {/* Background Image */}
                        <div className="w-[260px] h-[340px] bg-[#e6e2dd] rounded-md overflow-hidden">
                            <img
                                src={About2}
                                alt="handshake"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute bottom-6 right-6 bg-orange-500 text-black px-6 py-4 rounded shadow-lg">
                            <h3 className="text-2xl font-serif font-bold">20+</h3>
                            <p className="text-xs font-medium">Years Of Excellence</p>
                        </div>

                    </div>
                </div>
            </div>

            <div className="w-full bg-[#f4f2ef] py-16 px-4 md:px-12">

                {/* Heading */}
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-serif font-semibold text-gray-900">
                        Our Core Values
                    </h2>
                    <p className="text-gray-600 mt-4 text-sm md:text-base">
                        The pillars of our organization that guide every decision and every construction.
                    </p>
                </div>

                {/* Cards */}
                <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mt-12">

                    {/* CARD 1 */}
                    <div className="bg-[#ebe7e3] rounded-xl p-8 h-[320px] flex flex-col">
                        <div className="w-12 h-12 flex items-center justify-center bg-[#dedad6] rounded-lg mb-6">
                            <span className="text-xl text-orange-500"><Handshake size={20} /></span>
                        </div>

                        <h3 className="text-xl font-serif font-semibold text-gray-800">
                            Trust
                        </h3>

                        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                            We build more than homes; we build relationships. Our clients trust
                            us with their life’s savings, and we honor that by being reliable partners.
                        </p>
                    </div>

                    {/* CARD 2 */}
                    <div className="bg-[#ebe7e3] rounded-xl p-8 h-[320px] flex flex-col">
                        <div className="w-12 h-12 flex items-center justify-center bg-[#dedad6] rounded-lg mb-6">
                            <span className="text-xl text-orange-500 "><ShieldCheck size={20} /></span>
                        </div>

                        <h3 className="text-xl font-serif font-semibold text-gray-800">
                            Transparency
                        </h3>

                        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                            No hidden costs, no legal ambiguities. We maintain complete clarity
                            in our dealings, from licensing and approvals to project timelines.
                        </p>
                    </div>

                    {/* CARD 3 */}
                    <div className="bg-[#ebe7e3] rounded-xl p-8 h-[320px] flex flex-col">
                        <div className="w-12 h-12 flex items-center justify-center bg-[#dedad6] rounded-lg mb-6">
                            <span className="text-xl text-orange-500"><DraftingCompass size={20} /></span>
                        </div>

                        <h3 className="text-xl font-serif font-semibold text-gray-800">
                            Quality
                        </h3>

                        <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                            Our commitment to using the finest materials and advanced construction
                            techniques ensures that every structure is built for generations.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default AboutUs;