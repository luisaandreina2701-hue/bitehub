import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import RestaurantList from "../components/RestaurantList";
import StudentDeals from "../components/StudentDeals";
import StudentFavorites from "../components/StudentFavorites";
import CTA from "../components/CTA";
import Footer from "../components/Footer";


function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <RestaurantList />
      <StudentDeals />
      <StudentFavorites />
      <CTA />
      <Footer />
    </main>
  );
}

export default Home;