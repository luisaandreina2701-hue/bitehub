import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Register() {

  const handleRegister = () => {
    alert("User registration will be available in a future version.");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

        <div className="bg-white shadow-lg rounded-3xl p-10 w-full max-w-md">

          <h1 className="text-4xl font-bold text-center">
            Create Account
          </h1>

          <p className="text-center text-gray-500 mt-3">
            Join BiteHub and discover restaurants near campus.
          </p>

          <form className="mt-8 space-y-5">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />

            <button
              type="button"
              onClick={handleRegister}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Create Account
            </button>

          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            User registration will be available in a future version using Firebase Authentication.
          </p>

          <p className="text-center mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-orange-500 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

      </main>
    </>
  );
}

export default Register;