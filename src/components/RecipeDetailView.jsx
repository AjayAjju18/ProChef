import React from "react";
import { useParams, Link } from "react-router-dom";
import { useFetch, API_URL } from "./useFetch";
import { Loader, ChevronLeft, Utensils, BookOpen } from "lucide-react";

const RecipeDetailView = () => {
  const { id } = useParams();
  const { data, loading } = useFetch(`${API_URL}lookup.php?i=${id}`);
  const meal = data?.meals?.[0];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-gray-400">
        <Loader className="w-8 h-8 animate-spin mb-3 text-blue-400" />
        <p className="text-sm">Preparing your delicious recipe…</p>
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const mea = meal[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push({ ingredient: ing.trim(), measure: mea?.trim() });
  }

  const instructions = meal.strInstructions
    ?.split(".")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center text-sm text-yellow-400 hover:text-yellow-300 mb-6 transition"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back to Dashboard
      </Link>

      {/* Top Section */}
      <div className="lg:flex lg:space-x-10">

        {/* Image */}
        <div className="lg:w-1/2 mb-8 lg:mb-0 relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-gray-700">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Category & Area Tags */}
          <div className="absolute bottom-4 left-4 flex gap-2">
            <span className="px-3 py-1.5 rounded-full bg-blue-600 text-white text-sm font-medium shadow-md">
              {meal.strCategory}
            </span>
            <span className="px-3 py-1.5 rounded-full bg-green-600 text-white text-sm font-medium shadow-md">
              {meal.strArea}
            </span>
          </div>
        </div>

        {/* Ingredients */}
        <div className="lg:w-1/2 bg-gray-900 rounded-2xl shadow-inner shadow-black/40 p-6 border border-gray-700">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-yellow-400 mb-6">
            <Utensils className="w-6 h-6 text-blue-400" /> Key Ingredients
          </h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ingredients.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2 text-gray-200 text-base"
              >
                <span className="text-blue-400 font-bold text-lg shrink-0">›</span>
                <span className="font-semibold text-white">{item.measure}</span> {item.ingredient}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-12">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-100 mb-6">
          <BookOpen className="w-6 h-6 text-blue-400" /> Preparation Steps
        </h2>

        <ol className="space-y-5">
          {instructions.map((step, index) => (
            <li
              key={index}
              className="relative flex gap-4 p-5 rounded-xl bg-gray-800 border border-gray-700 shadow-lg hover:bg-gray-700 transition duration-300"
            >
              <span className="font-extrabold text-yellow-400 text-xl flex-shrink-0">{index + 1}</span>
              <p className="text-gray-200 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </div>

    </main>
  );
};

export default RecipeDetailView;
