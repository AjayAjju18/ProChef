import React from "react";
import Slider from "react-slick";
import { useFetch } from "./useFetch";
import RecipeCard from "./RecipeCard";
import { Clock, Loader } from "lucide-react";

const RecipeSlider = ({ title, fetchUrl }) => {
  const { data, loading } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "ease-in-out",
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <Loader className="animate-spin w-8 h-8 text-blue-400 mb-3" />
        <p className="text-sm">Loading {title}...</p>
      </div>
    );

  return (
    <section className="mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Section Header */}
      <h2 className="flex items-center gap-2 text-2xl sm:text-3xl font-extrabold text-white mb-6">
        <Clock className="w-6 h-6 text-blue-400" />
        {title}
      </h2>

      {/* Slider */}
      <Slider {...settings} className="group">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="px-3 py-2 flex justify-center">
            <RecipeCard meal={meal} />
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default RecipeSlider;
