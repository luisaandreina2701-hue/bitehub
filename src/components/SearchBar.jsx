function SearchBar() {
  return (
    <div className="mt-10 flex max-w-xl rounded-2xl bg-white shadow-lg overflow-hidden">

      <input
        type="text"
        placeholder="Search restaurants..."
        className="flex-1 px-6 py-4 outline-none text-gray-700"
      />

      <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 font-semibold transition">
        Search
      </button>

    </div>
  );
}

export default SearchBar;