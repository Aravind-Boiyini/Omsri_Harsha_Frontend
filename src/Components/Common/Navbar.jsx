import React, { useState } from "react";

import { Link, NavLink } from "react-router-dom";
import logo3 from '../../assets/logo2.png'
import { Building, ContactRound, House, Images, Menu, UsersRound, X } from "lucide-react";
import logo2 from '../../assets/logo2.png'


function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <nav className="w-full bg-gray-100  shadow-sm">
                <div className=" px-4 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-0 space-x-0">
                        
                            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                                {isOpen ? <X className="-mt-5" /> : <Menu />}
                            </button>
                           <img
  src={logo2}
  alt="building"
  className="w-[80px] md:w-[120px] h-auto object-contain block"
/>
                        
                    </div>

                    <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                        <NavLink
                            to="/home"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500"
                                    : "hover:text-orange-500 transition-colors"
                            }
                        >
                            Home
                        </NavLink>
                        <NavLink
                            to="/about"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500"
                                    : "hover:text-orange-500 transition-colors"
                            }
                        >
                            About Us
                        </NavLink>
                        <NavLink
                            to="/properties"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500"
                                    : "hover:text-orange-500 transition-colors"
                            }
                        >
                            Properties
                        </NavLink>
                        <NavLink
                            to="/gallery"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500"
                                    : "hover:text-orange-500 transition-colors"
                            }
                        >
                            Gallery
                        </NavLink>
                        <NavLink
                            to="/contact"
                            className={({ isActive }) =>
                                isActive
                                    ? "text-orange-500"
                                    : "hover:text-orange-500 transition-colors"
                            }
                        >
                            Contact
                        </NavLink>
                    </ul>

                    <NavLink
                        to="/contact"
                        className="bg-orange-500 text-white px-3 py-1.5 text-xs md:px-5 md:py-2 md:text-base rounded-md font-medium hover:bg-orange-600 transition"
                    >
                        Book a Site Visit
                    </NavLink>
                </div>
            </nav>

            {/* <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? <X /> : <Menu />}
            </button> */}

            {isOpen && (
                <div className="fixed inset-0 z-50 flex">


                    <div
                        className="fixed inset-0 "
                        onClick={() => setIsOpen(false)}
                    ></div>

                    {/* Sidebar */}
                    <div className="relative w-64 h-full bg-white shadow-lg p-5 flex flex-col gap-5">

                        <div className="flex justify-between">
                            <img
                                src={logo3}
                                alt="building"
                                className="w-14 h-20 sm:w-12 sm:h-8 md:w-20 md:h-12 -mt-5 object-fill"
                            />


                            <button
                                className="self-end mb-4"
                                onClick={() => setIsOpen(false)}
                            >
                                <X size={28} />
                            </button>
                        </div>

                        {/* Your same links */}
                        <NavLink to="/home" onClick={() => setIsOpen(false)} className="flex items-center gap-3"><House size={20} /> Home</NavLink>
                        <NavLink to="/about" onClick={() => setIsOpen(false)} className="flex items-center gap-3"><ContactRound size={20} /> About Us</NavLink>
                        <NavLink to="/properties" onClick={() => setIsOpen(false)} className="flex items-center gap-3"><Building size={20} />Properties</NavLink>
                        <NavLink to="/gallery" onClick={() => setIsOpen(false)} className="flex items-center gap-3"><Images size={20} />Gallery</NavLink>
                        <NavLink to="/contact" onClick={() => setIsOpen(false)} className="flex items-center gap-3"><UsersRound size={20} />Contact</NavLink>

                        <NavLink
                            to="/contact"
                            onClick={() => setIsOpen(false)}
                            className="bg-orange-500 text-white px-2 py-1 text-xs leading-tight rounded-md text-center whitespace-nowrap"
                        >
                            Book a Site Visit
                        </NavLink>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;
