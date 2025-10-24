

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-black text-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              Creating Unforgettable <span className="text-purple-500">Events</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 leading-relaxed">
              Professional event planning services for corporate events, weddings, and special occasions
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg">
                Get Started
              </button>
              <button className="border-2 border-gray-400 text-gray-300 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 hover:border-purple-500 transform hover:scale-105 transition-all duration-200">
                View Services
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 text-center">
              <div>
                <p className="text-2xl font-bold text-purple-400">500+</p>
                <p className="text-gray-400">Events Organized</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">98%</p>
                <p className="text-gray-400">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-purple-400">50+</p>
                <p className="text-gray-400">Professional Team</p>
              </div>
            </div>
          </div>
          
          {/* Hero Image with Local Asset */}
          <div className="relative">
            <div className="bg-gray-800 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 shadow-2xl">
              <div className="aspect-square rounded-lg overflow-hidden relative group">
                <img 
                 src="/ev.png"
                  alt="Luxury event with beautiful lighting and decor" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white font-semibold text-lg">Premium Event Experience</p>
                  <p className="text-gray-300 text-sm">Elegant • Professional • Memorable</p>
                </div>
              </div>
            </div>
            
            {/* Floating Badges */}
            <div className="absolute -top-4 -right-4 bg-purple-600 text-white px-4 py-2 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-transform duration-200">
              🎉 Since 2020
            </div>
            <div className="absolute -bottom-4 -left-4 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
              ⭐ 5-Star Rated
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center text-gray-400 hover:text-purple-400 transition-colors duration-300">
            <span className="text-sm mb-2">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;