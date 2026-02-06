const Hero = () => {
  return (
    <section className="container mx-auto px-4 py-8 md:py-12">
      <div className="relative rounded-3xl overflow-hidden shadow-lg">
        {/* Hero Image */}
        <div className="relative h-[500px] md:h-[600px]">
          <img
            src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=1200&h=800&fit=crop"
            alt="Beautiful flower arrangement"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Fresh Flowers Delivered With Love
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
              Hand-tied bouquets and custom arrangements for every occasion, delivered with care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-soft-pink text-white px-8 py-3 rounded-full hover:bg-pink-400 transition-all duration-300 shadow-md hover:shadow-lg font-semibold">
                Shop Now
              </button>
              <button className="bg-warm-beige text-gray-800 px-8 py-3 rounded-full border-2 border-gray-300 hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg font-semibold">
                View Collections
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
