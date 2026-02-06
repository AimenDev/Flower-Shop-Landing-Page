import { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribed:', email);
    setEmail('');
  };

  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <div className="bg-gradient-to-r from-pink-50 to-warm-beige rounded-3xl p-8 md:p-12 shadow-md">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Stay in Bloom
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Subscribe for exclusive offers, flower care tips, and new arrivals.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-6 py-3 rounded-full border-2 border-gray-300 focus:outline-none focus:border-soft-pink transition-all duration-300 bg-white"
              required
            />
            <button
              type="submit"
              className="bg-soft-pink text-white px-8 py-3 rounded-full hover:bg-pink-400 transition-all duration-300 shadow-md hover:shadow-lg font-semibold whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
