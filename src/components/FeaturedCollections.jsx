import { collections } from '../data/collections';

const FeaturedCollections = () => {
  return (
    <section id="collections" className="container mx-auto px-4 py-12 md:py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
        Featured Collections
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {collections.map((collection) => (
          <div
            key={collection.id}
            className="bg-warm-beige rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-center"
          >
            <div className="text-5xl mb-4">{collection.icon}</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              {collection.title}
            </h3>
            <p className="text-gray-600 text-sm">
              {collection.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;
