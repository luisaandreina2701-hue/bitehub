import SearchBar from "./SearchBar";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <div className="grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}

        <div>

          <p className="text-orange-500 font-semibold mb-4">
            ✨ Built for BYU–Idaho students
          </p>

          <h1 className="text-6xl font-extrabold text-gray-900 leading-tight">
            Hungry between classes?
          </h1>

          <p className="text-xl text-gray-500 mt-6 max-w-xl leading-8">
           Discover restaurants, cafés, desserts and exclusive student deals all in one place.
          </p>

          <SearchBar />

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="w-[430px] h-[430px] rounded-full bg-orange-100 flex items-center justify-center shadow-xl">

            <span className="text-[180px]">
              🍔
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;