import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";

const CategorySelection = ({ filterByCategory }) => {
  const featuredCategories = [
    { name: "Chicken", icon: "🍗" },
    { name: "Dessert", icon: "🍰" },
    { name: "Seafood", icon: "🦐" },
    { name: "Vegetarian", icon: "🥦" },
    { name: "Breakfast", icon: "🍳" },
    { name: "Pasta", icon: "🍝" },
    { name: "Goat", icon: "🐐" },
    { name: "Pork", icon: "🥩" },
    { name: "Lamb", icon: "🍖" },
  ];

  return (
    <section className="mt-12">

      {/* Heading */}
      <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-semibold text-white mb-5">
        <Utensils className="w-5 h-5 text-gray-400" />
        Filter by Ingredient
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {featuredCategories.map((cat) => (
          <Link
            key={cat.name}
            to={`search/${cat.name}`}
            onClick={() => filterByCategory(cat.name)}
            className="
              flex items-center justify-center gap-2
              rounded-lg border border-white/10
              bg-white/5 px-4 py-3
              text-sm font-medium text-gray-300
              hover:bg-white/10 hover:text-white
              transition-colors
            "
          >
            <span className="text-lg">{cat.icon}</span>
            <span>{cat.name}</span>
          </Link>
        ))}
      </div>

    </section>
  );
};

export default CategorySelection;
