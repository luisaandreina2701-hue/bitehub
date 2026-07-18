function CategoryCard({ emoji, title }) {
  return (
    <button className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm hover:shadow-lg hover:bg-orange-500 hover:text-white transition-all duration-300 w-32 h-28">

      <span className="text-3xl mb-2">{emoji}</span>

      <span className="font-semibold">
        {title}
      </span>

    </button>
  );
}

export default CategoryCard;