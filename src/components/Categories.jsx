import CategoryCard from "./CategoryCard";

const categories = [
  { emoji: "🍕", title: "Pizza" },
  { emoji: "🍔", title: "Burgers" },
  { emoji: "🌮", title: "Mexican" },
  { emoji: "☕", title: "Coffee" },
  { emoji: "🍣", title: "Sushi" },
  { emoji: "🍦", title: "Desserts" },
];

function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-8 mt-16">

      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Categories
      </h2>

      <div className="flex flex-wrap gap-6">

        {categories.map((category) => (
          <CategoryCard
            key={category.title}
            emoji={category.emoji}
            title={category.title}
          />
        ))}

      </div>

    </section>
  );
}

export default Categories;