import React from "react";
import { Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logo2 from "../../assets/logo2.png"

function Footer() {
    return (
        <div>
            <footer className="bg-gradient-to-r from-[#062f2f] to-[#021c1c] text-gray-300 mt-5">

                {/* Top Section */}
                <div className=" px-6 py-12 grid md:grid-cols-3 gap-10 md:ml-15">

                    {/* Left */}
                    <div>
                        <img
                            src={logo2}
                            alt="logo"
                            className="w-28 h-auto object-contain block -mb-3"
                        />
                        <p className="text-sm text-gray-400 leading-6 -mt-6">
                            Leading the luxury real estate market with architectural integrity
                            and a commitment to aspirational living.
                        </p>
                    </div>

                    {/* Middle */}
                    <div className="md:ml-15">
                        <h3 className="text-orange-400 text-sm font-semibold mb-4 tracking-wide">
                            QUICK LINKS
                        </h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
                            <li><Link to="/about" className="hover:text-orange-400">About Us</Link></li>
                            <li><Link to="/properties" className="hover:text-orange-400">Properties</Link></li>
                            <li><Link to="/gallery" className="hover:text-orange-400">Gallery</Link></li>
                            <li><Link to="/contact" className="hover:text-orange-400">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Right */}
                    <div>
                        <h3 className="text-orange-400 text-sm font-semibold mb-4 tracking-wide">
                            CONTACT US
                        </h3>
                        <p className="text-sm text-gray-400 leading-6 mb-4">
                            Corporate Office: 3& 4 BHK  Luxury Duplex Villas, Thummaloor, Maheshwaram, ORR Exit- 14, Tukkuguda, <br />
                            {/* Business District, Mumbai 400001 */}
                        </p>

                        <div className="flex gap-4 text-orange-400">
                            <a
                                href="mailto:omsriharshainfradevelopers@gmail.com"><Mail className="w-5 h-5 cursor-pointer" /></a>
                            <a href="tel:+919346858826"><Phone className="w-5 h-5 cursor-pointer" /></a>
                        </div>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
                    © 2026 Omshree Harsha Real Estate. All Rights Reserved.
                </div>
            </footer>
        </div>
    )
}

export default Footer;