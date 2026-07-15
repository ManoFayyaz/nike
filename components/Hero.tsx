import Link from 'next/link';

const Hero = () => {
  return (
    <div className="relative bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight max-w-3xl">
            Your Ultimate Style Destination
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl text-gray-300">
            Explore our premium collection of Nike shoes and apparel. Elevate your game with the best in sportswear.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/search"
              className="inline-block bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
            >
              Shop Now
            </Link>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;