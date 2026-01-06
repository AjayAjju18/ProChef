import React from "react";
import { ChevronLeft, Loader } from "lucide-react";
import { Link } from "react-router-dom";
import RecipeCard from "./RecipeCard";

const SearchView = ({ meals, loading }) => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      {/* Back */}
      <Link
        to="/"
        className="inline-flex items-center text-sm text-gray-400 hover:text-white mb-4 transition"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Back
      </Link>

      {/* Loader */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <Loader className="w-6 h-6 animate-spin mb-3 text-gray-300" />
          <p className="text-sm">Finding delicious recipes…</p>
        </div>
      )}

      {/* Results */}
      {!loading && meals.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal, index) => (
            <RecipeCard key={index} meal={meal} />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && meals.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <p className="text-lg mb-2">😕 No recipes found</p>
          <p className="text-sm">
            Try searching with another ingredient or cuisine.
          </p>
        </div>
      )}

    </main>
  );
};

export default SearchView;
