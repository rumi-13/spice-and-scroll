
import { FaUtensils, FaHeart, FaStar, FaLeaf } from "react-icons/fa";
import { MdDeliveryDining, MdRestaurantMenu } from "react-icons/md";
import { GiChopsticks, GiNoodles } from "react-icons/gi";

const About = () => {
  const features = [
    {
      icon: <GiChopsticks className="text-2xl text-orange-500" />,
      title: "Authentic Flavors",
      description: "Traditional Chinese recipes passed down through generations"
    },
    {
      icon: <FaLeaf className="text-2xl text-green-500" />,
      title: "Fresh Ingredients",
      description: "Only the finest and freshest ingredients in every dish"
    },
    {
      icon: <MdDeliveryDining className="text-2xl text-blue-500" />,
      title: "Fast Delivery",
      description: "Hot, delicious meals delivered right to your doorstep"
    },
    {
      icon: <FaHeart className="text-2xl text-red-500" />,
      title: "Made with Love",
      description: "Every dish is crafted with passion and attention to detail"
    }
  ];

  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800 relative overflow-hidden">
   
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-40 left-10 w-24 h-24 bg-white/5 rounded-full blur-xl"></div>
      
      <div className="relative z-10 px-4 py-16 sm:px-6 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight">
              About Spice & Scroll
            </h2>
            <div className="w-32 h-1 bg-orange-500 mx-auto rounded-full mb-6"></div>
            <p className="font-sans text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Where authentic Chinese cuisine meets modern convenience
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            
            {/* Left: Text Content */}
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20">
                <div className="flex items-center mb-6">
                  <GiNoodles className="text-3xl text-orange-500 mr-3" />
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Our Story
                  </h3>
                </div>
                <p className="font-sans text-base sm:text-lg leading-relaxed text-white/90 mb-4">
                  Spice & Scroll brings you the most delicious and authentic Chinese meals, 
                  crafted with traditional techniques and the finest ingredients. Our passion 
                  lies in preserving the rich culinary heritage of China while making it 
                  accessible to food lovers everywhere.
                </p>
                <p className="font-sans text-base sm:text-lg leading-relaxed text-white/90">
                  From classic Szechuan dishes to Cantonese favorites, every recipe tells a 
                  story of tradition, flavor, and the art of Chinese cooking. We're here to 
                  bring these incredible tastes directly to your table.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                  <div className="text-2xl sm:text-3xl font-bold text-orange-500 mb-1">500+</div>
                  <div className="font-sans text-sm text-white/80">Happy Customers</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                  <div className="text-2xl sm:text-3xl font-bold text-orange-500 mb-1">50+</div>
                  <div className="font-sans text-sm text-white/80">Authentic Dishes</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center border border-white/20">
                  <div className="text-2xl sm:text-3xl font-bold text-orange-500 mb-1">4.8</div>
                  <div className="font-sans text-sm text-white/80 flex items-center justify-center">
                    <FaStar className="text-yellow-500 mr-1 text-xs" />
                    Rating
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="flex justify-center">
              <div className="relative group">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl border border-white/20 transition-all duration-300 group-hover:scale-105">
                  <div className="w-full h-64 sm:h-80 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-white shadow-inner">
                    <div className="text-center">
                      <MdRestaurantMenu className="text-6xl mb-4 mx-auto opacity-80" />
                      <p className="font-sans text-lg opacity-90">
                        Delicious Chinese Cuisine
                      </p>
                    </div>
                  </div>
                </div>
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 bg-orange-500 rounded-full p-3 shadow-lg">
                  <FaUtensils className="text-white text-xl" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg">
                  <GiChopsticks className="text-red-900 text-xl" />
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 transition-all duration-300 hover:scale-105 hover:bg-white/15"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animation: 'fadeInUp 0.6s ease-out forwards'
                }}
              >
                <div className="flex items-center mb-4">
                  {feature.icon}
                  <h4 className="font-display text-lg sm:text-xl font-semibold text-white ml-3">
                    {feature.title}
                  </h4>
                </div>
                <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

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
    </section>
  );
};

export default About;
