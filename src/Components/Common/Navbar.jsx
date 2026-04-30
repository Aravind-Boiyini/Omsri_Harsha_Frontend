import React from "react";
import { Menu } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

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

          <NavLink to="/contact" className="bg-orange-500 text-white px-5 py-2 rounded-md font-medium hover:bg-orange-600 transition">
            Book a Site Visit
          </NavLink>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
