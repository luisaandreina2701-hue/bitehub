import { Star, Clock, Heart } from "lucide-react";
import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurants/${restaurant.id}`}>
      <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

        <div className="relative">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-52 object-cover"
          />

          <button
            className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:bg-orange-500 hover:text-white transition"
            onClick={(e) => e.preventDefault()}
          >
            <Heart size={18} />
          </button>
        </div>

        <div className="p-5">

          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">
              {restaurant.name}
            </h3>
          </div>

          <div className="flex items-center gap-5 mt-3 text-gray-500">

            <div className="flex items-center gap-1">
              <Star size={16} fill="gold" color="gold" />
              <span>{restaurant.rating}</span>
            </div>

            <div className="flex items-center gap-1">
              <Clock size={16} />
              <span>{restaurant.time}</span>
            </div>

          </div>

          <p className="mt-3 text-gray-600">
            {restaurant.category}
          </p>

          <span className="inline-block mt-4 bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-semibold">
            {restaurant.discount}
          </span>

        </div>

      </div>
    </Link>
  );
}

export default RestaurantCard;