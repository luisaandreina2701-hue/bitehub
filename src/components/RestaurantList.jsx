import restaurants from "../data/restaurants";
import RestaurantCard from "./RestaurantCard";

function RestaurantList() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20">

      <div className="flex justify-between items-center mb-10">

        <h2 className="text-4xl font-bold">
          Popular Near You
        </h2>

        <button className="text-orange-500 font-semibold hover:underline">
          View All →
        </button>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}

      </div>

    </section>
  );
}

export default RestaurantList;