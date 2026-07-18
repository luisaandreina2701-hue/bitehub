import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { Star, Clock, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import restaurants from "../data/restaurants";

function RestaurantDetails() {
  const { id } = useParams();

  const restaurant = restaurants.find(
    (item) => item.id === Number(id)
  );

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Restaurant not found
        </h1>
      </div>
    );
  }

  return (
    <>
    <Navbar/>

    <main className="min-h-screen bg-slate-50">

      <div className="max-w-6xl mx-auto px-8 py-12">

        <Link
          to="/restaurants"
          className="inline-flex items-center gap-2 text-orange-500 hover:underline mb-8"
        >
          <ArrowLeft size={18} />
          Back to Restaurants
        </Link>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="rounded-3xl shadow-lg w-full h-[450px] object-cover"
          />

          <div>

            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">
              {restaurant.discount}
            </span>

            <h1 className="text-5xl font-bold mt-6">
              {restaurant.name}
            </h1>

            <p className="text-xl text-gray-500 mt-4">
              {restaurant.category}
            </p>

            <div className="flex gap-8 mt-8">

              <div className="flex items-center gap-2">
                <Star fill="gold" color="gold" size={20} />
                <span>{restaurant.rating}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock size={20} />
                <span>{restaurant.time}</span>
              </div>

            </div>

            <button className="mt-10 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold transition">
              View Menu
            </button>

          </div>

        </div>

      </div>

    </main>
    </>
  );
  
}

export default RestaurantDetails;