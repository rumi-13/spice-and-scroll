import { FaStar } from "react-icons/fa";
import useCartStore from "../store/cartStore";

const MenuCard = ({ item }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  if (!item) return null;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 hover:shadow-2xl hover:bg-white/15 transition-all duration-300 ease-in-out flex flex-col overflow-hidden group hover:scale-105">
      {/* Image Container */}
      <div className="relative w-full h-40 sm:h-44 bg-black/20 flex items-center justify-center overflow-hidden">
        <img
          src={item.thumbnail}
          alt={item.title || "Food Item"}
          className="object-cover w-full h-full transition-transform duration-300 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Content Container */}
      <div className="p-3 flex-1 flex flex-col justify-between">
        {/* Title */}
        <h3 className="font-poppins text-base sm:text-lg font-semibold text-white mb-1 line-clamp-2 leading-tight">
          {item.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-2">
          <div className="flex items-center bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-md border border-white/30">
            <FaStar className="text-yellow-400 mr-1 text-xs" />
            <span className="font-roboto text-xs font-medium text-white">
              {item.rating || "4.5"}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="mb-2">
          <p className="font-poppins text-lg sm:text-xl font-bold text-white">
            ${item.price}
          </p>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={() => addToCart(item)}
          className="w-full font-roboto font-medium bg-orange-500 hover:bg-orange-600 text-white py-2 px-3 rounded-xl hover:shadow-xl transition-all duration-300 ease-in-out hover:scale-105 text-sm sm:text-base"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
