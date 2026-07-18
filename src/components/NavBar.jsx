import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-orange-500">
          🍔 BiteHub
        </Link>

        {/* Navigation */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">

          <li>
            <Link to="/" className="hover:text-orange-500">
              Home
            </Link>
          </li>

          <li>
            <Link to="/restaurants" className="hover:text-orange-500">
              Explore
            </Link>
          </li>

          <li>
            <Link to="/" className="hover:text-orange-500">
              Deals
            </Link>
          </li>

          <li>
            <Link to="/about" className="hover:text-orange-500">
              About
            </Link>
          </li>

        </ul>

        {/* Buttons */}
        <div className="flex gap-4">

          <Link
            to="/login"
            className="px-5 py-2 rounded-lg hover:bg-gray-100"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg"
          >
            Sign Up
          </Link>

        </div>

      </nav>
    </header>
  );
}

export default Navbar;