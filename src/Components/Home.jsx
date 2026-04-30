import React from "react";
import container from '../assets/Container.png'


function Home() {
    return (
        <div>
            <section className="relative h-screen w-full">

                {/* Background Image */}
                <img
                    src={container} // put your image in public folder
                    alt="hero"
                    className="absolute inset-0 w-full h-full object-fill"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Content */}
                <div className="relative z-10 flex items-center h-full px-6 md:px-16">
                    <div className="max-w-2xl text-white">

                        {/* Heading */}
                        <h1 className="text-4xl md:text-6xl font-serif leading-tight">
                            <span className="text-white">Building Trust.</span>
                            <br />
                            <span className="text-orange-500">Creating Spaces.</span>
                        </h1>

                       
                        <p className="mt-6 text-gray-300 text-sm md:text-base leading-6">
                            Experience a new standard of architectural integrity and aspirational
                            living with Omshree Harsha’s premium real estate developments.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex gap-4">
                            <button className="bg-orange-500 hover:bg-orange-600 text-black px-6 py-3 rounded-md font-medium flex items-center gap-2">
                                Explore Properties →
                            </button>

                            <button className="border border-white text-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition">
                                Contact Us
                            </button>
                        </div>

                    </div>
                </div>

                {/* Bottom subtle line */}
                <div className="absolute bottom-0 w-full h-[1px] bg-white/30"></div>
            </section>
        </div>
    )
}

export default Home;