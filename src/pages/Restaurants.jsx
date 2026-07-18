import { useState } from "react";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";
import restaurants from "../data/restaurants";

function Restaurants() {
  const [search, setSearch] = useState("");

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-8 py-12">

        <div className="max-w-7xl mx-auto">

          <h1 className="text-4xl font-bold text-center">
            Explore Restaurants
          </h1>

          <p className="text-center text-gray-500 mt-3">
            Discover restaurants near BYU–Idaho.
          </p>

          <div className="mt-8 flex justify-center">
            <input
              type="text"
              placeholder="Search restaurants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-lg border rounded-xl px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">

            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
              />
            ))}

            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500 text-lg">
                No restaurants found.
              </p>
            )}

          </div>

        </div>

      </main>
    </>
  );
}

export default Restaurants;