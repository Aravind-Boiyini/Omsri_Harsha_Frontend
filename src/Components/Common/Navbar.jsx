import React from "react";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <nav className="w-full bg-gray-100  shadow-sm">
                <div className=" px-4 py-4 flex items-center justify-between">

                    
                    <div className="flex items-center gap-4">
                        

                        <h1 className="text-lg font-semibold leading-tight">
                            Omshree Harsha
                        </h1>
                    </div>

                   
                    <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                        <Link to="/home" className="text-orange-500 cursor-pointer">Home</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/properties">Properties</Link>
                        <Link to="/gallery" className="cursor-pointer">Gallery</Link>
                        <Link to="/contact" className="cursor-pointer">Contact</Link>
                    </ul>

                 
                    <button className="bg-orange-500 text-white px-5 py-2 rounded-md font-medium hover:bg-orange-600 transition">
                        Book a Site Visit
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default Navbar;