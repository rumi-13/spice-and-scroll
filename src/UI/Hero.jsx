import { NavLink } from "react-router-dom";
import homeBg from "../assets/homeBg.jpg";

const Hero = () => {
  return (
    <section
      className="relative h-screen bg-no-repeat bg-cover bg-right md:bg-[center_right_20%] pt-20"
      style={{
        backgroundImage: `url(${homeBg})`,
      }}
    >
      <div className="absolute inset-0 bg-black/50 z-0" />

      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-black/30 to-transparent z-10" />

      {/* Content */}
      <div className="relative h-full flex items-center px-6 sm:px-10 md:px-16 pt-24 z-20">
        <div className="max-w-lg text-white">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Delicious Food is Waiting For You
          </h1>
          <button className="mt-6 px-6 py-3 bg-white text-red-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition">
            <NavLink to="/menu">View Menu</NavLink>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
