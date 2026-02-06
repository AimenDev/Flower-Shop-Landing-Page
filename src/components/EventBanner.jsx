const EventBanner = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="relative rounded-3xl overflow-hidden shadow-lg">
        <div className="relative h-[400px] md:h-[500px]">
          <img
            src="https://images.unsplash.com/photo-1519167758481-83f29da27c1a?w=1200&h=800&fit=crop"
            alt="Wedding event with flowers"
            className="w-full h-full object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Make Your Event Unforgettable
            </h2>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-8">
              Schedule a consultation for wedding flowers and event installations.
            </p>
            <button className="bg-warm-beige text-gray-800 px-8 py-3 rounded-full border-2 border-gray-300 hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg font-semibold">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventBanner;
