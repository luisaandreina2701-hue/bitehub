import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

        <div className="text-center">

          <h1 className="text-8xl font-bold text-orange-500">
            404
          </h1>

          <h2 className="text-4xl font-bold mt-4">
            Page Not Found
          </h2>

          <p className="text-gray-500 mt-4">
            Sorry, the page you are looking for doesn't exist.
          </p>

          <Link
            to="/"
            className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back Home
          </Link>

        </div>

      </main>
    </>
  );
}

export default NotFound;