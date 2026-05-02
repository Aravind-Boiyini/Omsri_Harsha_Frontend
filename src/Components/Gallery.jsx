import React, { useState } from "react";

function Gallery() {
    const [active, setActive] = useState("All Projects");

    const tabs = ["All Projects", "Plots", "Villas", "Completed"];

    // Different images for each category
    const galleryData = {
        "All Projects": [
            {
                id: 1,
                img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 2,
                img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 3,
                img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 4,
                img: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 5,
                img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 6,
                img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
            },
        ],

        Plots: [
            {
                id: 1,
                img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 2,
                img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 3,
                img: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=800&q=80",
            },
        ],

        Villas: [
            {
                id: 1,
                img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 2,
                img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 3,
                img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
            },
        ],

        Completed: [
            {
                id: 1,
                img: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 2,
                img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
            },
            {
                id: 3,
                img: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=800&q=80",
            },
        ],
    };

    const items = galleryData[active];

    return (
        <div className="bg-[#e9e6e1]">
            <div className="bg-[#e9e6e1] px-6 py-16 md:px-16 lg:px-24 text-center">

                
                <p className="text-xs tracking-widest text-orange-600 mb-3 font-semibold">
                    ARCHITECTURAL EXCELLENCE
                </p>

               
                <h1 className="text-3xl md:text-5xl font-serif text-[#1f2d2a] mb-6">
                    Our Projects Gallery
                </h1>

                <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed mb-8">
                    Explore a curated collection of our finest residential plots, luxury villas,
                    and premium commercial spaces. Each project reflects our commitment to
                    architectural integrity and aspirational living.
                </p>

                {/* TABS */}
                <div className="flex justify-center flex-wrap gap-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActive(tab)}
                            className={`px-5 py-2 rounded-full text-sm border transition ${active === tab
                                    ? "bg-[#0f2f2b] text-white border-[#0f2f2b]"
                                    : "bg-transparent text-gray-700 border-gray-300"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>


                <div className="p-6">
                    <div className="grid md:grid-cols-3 gap-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="overflow-hidden rounded-xl shadow-md hover:scale-105 transition duration-300"
                            >
                                <img
                                    src={item.img}
                                    alt=""
                                    className="w-full h-[280px] object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>


            </div>

            {/* <div className='min-h-screen  bg-white p-4 md:p-6 flex justify-center'>
                <div className='w-full max-w-6xl'>
                    <div className='grid grid-cols-3 gap-3 auto-rows-[160px]'>
                        <div className='col-span-2 row-span-2 overflow-hidden rounded-md'>
                            <img src={items[0].img} className='w-full h-full object-cover' />
                        </div>
                        <div className='col-span-1 row-span-2 overflow-hidden rounded-md'>
                            <img src={items[1].img} className='w-full h-full object-cover' />
                        </div>

                        <div className='col-span-1 overflow-hidden rounded-md'>
                            <img src={items[2].img} className='w-full h-full object-cover' />
                        </div>
                        <div className='col-span-1 overflow-hidden rounded-md'>
                            <img src={items[3].img} className='w-full h-full object-cover' />
                        </div>
                        <div className='col-span-1 overflow-hidden rounded-md'>
                            <img src={items[4].img} className='w-full h-full object-cover' />
                        </div>

                        <div className='col-span-1 overflow-hidden rounded-md'>
                            <img src={items[5].img} className='w-full h-full object-cover' />
                        </div>
                        <div className='col-span-2 overflow-hidden rounded-md'>
                            <img src={items[6].img} className='w-full h-full object-cover' />
                        </div>
                    </div>
                </div>
            </div> */}
        </div>
    )
}

export default Gallery;