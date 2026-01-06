import React from "react";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Cuisine = ({ filterByArea }) => {
  const featuredAreas = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  return (
    <div className="bg-[#0b0f19] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 overflow-x-auto">
        <div className="flex items-center gap-3 py-3">

          {/* Label */}
          <div className="flex items-center gap-2 text-sm font-semibold text-gray-300 whitespace-nowrap">
            <Globe className="w-4 h-4 text-gray-400" />
            Cuisines
          </div>

          {/* Pills */}
          {featuredAreas.map((area) => (
            <Link
              key={area}
              to={`search/${area}`}
              onClick={() => filterByArea(area)}
              className="
                whitespace-nowrap text-sm font-medium
                px-4 py-1.5 rounded-full
                bg-white/5 text-gray-300
                border border-white/10
                hover:bg-white/10 hover:text-white
                transition-colors
              "
            >
              {area}
            </Link>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Cuisine;
