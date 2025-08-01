import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiFacebook,
  FiInstagram,
  FiTwitter,
} from "react-icons/fi";
import { GiNoodles } from "react-icons/gi";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-br from-red-950 via-red-900 to-red-800 border-t border-red-800 text-white">
      <div className="px-6 py-12 max-w-7xl mx-auto flex flex-col sm:flex-row sm:justify-evenly sm:space-x-10 space-y-10 sm:space-y-0">
        {/* Left: Description */}
        <div className="flex-1">
          <div className="flex items-center space-x-2 text-orange-500 font-display font-semibold text-xl sm:text-2xl lg:text-3xl">
            <GiNoodles className="text-2xl sm:text-3xl lg:text-4xl" />
            <span>Spice & Scroll</span>
          </div>
          <p className="mt-4 font-sans text-sm sm:text-base lg:text-lg text-gray-200 leading-relaxed">
            Authentic Chinese cuisine delivered fresh to your doorstep.
            <br />
            Experience the perfect blend of traditional flavors and modern
            convenience.
          </p>
          <div className="flex space-x-4 mt-6 text-lg sm:text-xl lg:text-2xl text-gray-300">
            <FiFacebook className="hover:text-white hover:scale-110 transition-all duration-300" />
            <FiInstagram className="hover:text-white hover:scale-110 transition-all duration-300" />
            <FiTwitter className="hover:text-white hover:scale-110 transition-all duration-300" />
          </div>
        </div>

        {/* Middle: Quick Links & Contact */}
        <div className="flex justify-evenly gap-8 sm:gap-12">
          <div>
            <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 font-sans text-gray-200 text-sm sm:text-base lg:text-lg">
              <li className="hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                Home
              </li>
              <li className="hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                Menu
              </li>
              <li className="hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                About Us
              </li>
              <li className="hover:text-orange-500 transition-colors duration-300 cursor-pointer">
                Cart
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 font-sans text-gray-200 text-sm sm:text-base lg:text-lg">
              <li className="flex items-center space-x-2">
                <FiPhone className="text-orange-500 text-sm sm:text-base lg:text-lg" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMail className="text-orange-500 text-sm sm:text-base lg:text-lg" />
                <span>order@spiceandscroll.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMapPin className="text-orange-500 text-sm sm:text-base lg:text-lg" />
                <span>Anantnag, Kashmir</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-white/20 py-4">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-sans text-xs sm:text-sm lg:text-base text-white/60">
            © {new Date().getFullYear()} Spice & Scroll. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
