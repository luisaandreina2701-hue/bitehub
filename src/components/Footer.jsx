function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-24">

      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-10">

        <div>
          <h3 className="text-3xl font-bold text-orange-500">
            🍔 BiteHub
          </h3>

          <p className="text-gray-400 mt-4">
            Discover the best food around campus.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4">
            Quick Links
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Restaurants</li>
            <li>Deals</li>
            <li>About</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-4">
            Contact
          </h4>

          <p className="text-gray-400">
            support@bitehub.com
          </p>
        </div>

      </div>

      <div className="border-t border-gray-800 text-center py-6 text-gray-500">
        © 2026 BiteHub. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;