import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { GiNoodles } from "react-icons/gi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navLinkClasses =
    "text-white hover:text-orange-500 transition-colors duration-300";
  const activeLinkClasses = "text-orange-500";

  return (
    <nav
  className={`w-full z-50 transition-colors duration-500 ease-in-out ${
    isHome
      ? "absolute top-0 left-0 bg-transparent backdrop-blur-md"
      : "sticky top-0 bg-[#3B060A] shadow-md"
  }`}
>
 <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16 px-4 sm:px-6">
          {/* Brand with Icon */}
          <div className="flex items-center gap-2 text-white">
            <GiNoodles className="text-2xl sm:text-3xl text-orange-500" />
            <Link
              to="/"
              className="text-xl sm:text-2xl md:text-3xl font-bold text-white"
            >
             Spice & Scroll
            </Link>
          </div>

          {/* Links (Larger Screens) */}
          <div className="hidden sm:flex gap-8 text-base sm:text-lg md:text-xl">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `${navLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/menu"
              className={({ isActive }) =>
                `${navLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              Menu
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `${navLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `${navLinkClasses} ${isActive ? activeLinkClasses : ""}`
              }
            >
              <FiShoppingCart size={22} />
            </NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="sm:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-white hover:bg-gray-700 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="sm:hidden absolute top-16 right-4 mt-2 w-48 bg-[#3B060A] rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-2" role="menu">
            <NavLink
              to="/"
              end
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2 text-sm ${
                  isActive ? activeLinkClasses : navLinkClasses
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/menu"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2 text-sm ${
                  isActive ? activeLinkClasses : navLinkClasses
                }`
              }
            >
              Menu
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2 text-sm ${
                  isActive ? activeLinkClasses : navLinkClasses
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 text-sm ${
                  isActive ? activeLinkClasses : navLinkClasses
                }`
              }
            >
              <FiShoppingCart />
              <span>Cart</span>
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
