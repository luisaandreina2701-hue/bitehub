import restaurants from "../data/restaurants";
import RestaurantCard from "./RestaurantCard";

function StudentFavorites() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20">

      <h2 className="text-4xl font-bold text-gray-900">
        ❤️ Student Favorites
      </h2>

      <p className="text-gray-500 mt-2 mb-10">
        The restaurants students love the most.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

        {restaurants.slice(0, 4).map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}

      </div>

    </section>
  );
}

export default StudentFavorites;