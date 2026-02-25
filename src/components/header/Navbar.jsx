import React from "react";
import { ChevronDown } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `hover:text-yellow-300 transition ${isActive ? "text-yellow-300 font-semibold" : ""
    }`;

  return (
    <div className="bg-primary text-white px-4 md:px-8 py-3 flex justify-between items-center text-sm font-medium">
      <div className="flex gap-6 items-center flex-wrap">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>

        <NavLink to="/shop" className={({ isActive }) =>
          `flex items-center gap-1 cursor-pointer transition ${isActive ? 'text-yellow-300 font-semibold' : 'hover:text-yellow-300'}`
        }>
          Shop <ChevronDown size={14} />
        </NavLink>

        <NavLink to="/vendors" className={({ isActive }) =>
          `flex items-center gap-1 cursor-pointer transition ${isActive ? 'text-yellow-300 font-semibold' : 'hover:text-yellow-300'}`
        }>
          Vendors <ChevronDown size={14} />
        </NavLink>

        <span className="flex items-center gap-1 cursor-pointer hover:text-yellow-300">
          Pages <ChevronDown size={14} />
        </span>

        <NavLink to="/blog" className={linkClass}>
          Blog
        </NavLink>

        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>

        <NavLink to="/contact" className={linkClass}>
          Contact
        </NavLink>
      </div>

      <div className="hidden lg:flex items-center gap-2">
        <span className="font-semibold">Become a Vendor!</span>
      </div>
    </div>
  );
};

export default Navbar;