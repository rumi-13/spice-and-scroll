import { useEffect } from "react";
import useFoodStore from "../store/foodStore";
import MenuCard from "../UI/MenuCard";

const Menu = () => {

  // Access the FoodStore for MenuData
  const { data, loading, fetchData } = useFoodStore();

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="font-poppins text-lg text-white/80 animate-pulse">
            Loading delicious food...
          </p>
        </div>
      ) : (
        <div className="w-full min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800 relative overflow-hidden">
         
          <div className="absolute inset-0 bg-black/20"></div>

          
          <div className="relative z-10 px-4 py-8 sm:px-6 md:px-12 lg:px-20 xl:px-24">
            {/* Page Header */}
            <div className="text-center mb-12">
              <h1 className="font-poppins text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-4">
                Our Menu
              </h1>
              <div className="w-24 h-1 bg-orange-500 mx-auto rounded-full mb-4"></div>
              <p className="font-roboto text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                Discover our authentic flavors and handcrafted dishes
              </p>
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-6 lg:gap-8">
              {data.map((item, index) => (
                <div
                  key={item.id}
                  className="transform transition-all duration-500 ease-in-out"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animation: "fadeInUp 0.6s ease-out forwards",
                  }}
                >
                  <MenuCard item={item} />
                </div>
              ))}
            </div>

            {/* If No Items Available */}
            {data.length === 0 && (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🍽️</div>
                <h3 className="font-poppins text-2xl font-semibold text-white mb-2">
                  No items available
                </h3>
                <p className="font-roboto text-white/70">
                  Our chefs are preparing something special. Please check back
                  soon!
                </p>
              </div>
            )}
          </div>

          <div className="absolute top-10 left-10 w-20 h-20 bg-orange-500/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default Menu;
