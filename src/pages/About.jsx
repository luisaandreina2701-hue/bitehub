import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-50 px-8 py-16">

        <div className="max-w-4xl mx-auto">

          <h1 className="text-5xl font-bold text-center">
            About BiteHub
          </h1>

          <p className="text-gray-600 text-center mt-6 text-lg">
            BiteHub is a web application designed to help BYU–Idaho students
            discover restaurants, cafés, and student discounts near campus.
          </p>

          <section className="mt-16">
            <h2 className="text-3xl font-bold mb-4">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-8">
              Finding good food between classes should be quick and simple.
              BiteHub helps students explore nearby restaurants, compare
              options, and discover exclusive student deals—all in one place.
            </p>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-bold mb-4">
              Built With
            </h2>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>React</li>
              <li>Vite</li>
              <li>Tailwind CSS</li>
              <li>React Router</li>
            </ul>
          </section>

          <section className="mt-16">
            <h2 className="text-3xl font-bold mb-4">
              Future Improvements
            </h2>

            <ul className="list-disc ml-6 text-gray-600 space-y-2">
              <li>User authentication with Firebase</li>
              <li>Favorite restaurants</li>
              <li>Restaurant reviews</li>
              <li>Interactive maps</li>
              <li>Expanded restaurant database</li>
            </ul>
          </section>

        </div>

      </main>
    </>
  );
}

export default About;