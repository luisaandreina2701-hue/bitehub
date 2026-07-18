import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Login() {

  const handleLogin = () => {
    alert("Authentication will be available in a future version.");
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

        <div className="bg-white shadow-lg rounded-3xl p-10 w-full max-w-md">

          <h1 className="text-4xl font-bold text-center">
            Welcome Back
          </h1>

          <p className="text-center text-gray-500 mt-3">
            Sign in to your BiteHub account.
          </p>

          <form className="mt-8 space-y-5">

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

            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold transition"
            >
              Login
            </button>

          </form>

          <p className="text-sm text-gray-500 text-center mt-6">
            Authentication will be implemented in a future version using Firebase.
          </p>

          <p className="text-center mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-orange-500 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </div>

      </main>
    </>
  );
}

export default Login;