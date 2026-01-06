import React from "react";
import Slider from "react-slick";
import { useFetch } from "./useFetch";
import { Link } from "react-router-dom";
import { Clock, Loader } from "lucide-react";

const TrendingSlider = ({ title, fetchUrl }) => {
  const { data, loading } = useFetch(fetchUrl);
  const meals = data?.meals || [];

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "ease-in-out",
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 4 } },
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <Loader className="w-8 h-8 animate-spin text-blue-400 mb-3" />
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

      <Slider {...settings} className="group">
        {meals.map((meal) => (
          <div key={meal.idMeal} className="px-3 py-2 flex justify-center">
            <Link to={`/recipe/${meal.idMeal}`}>
              <div className="relative bg-gray-900 rounded-xl overflow-hidden shadow-xl shadow-black/50 hover:shadow-blue-600/40 transform transition duration-500 cursor-pointer">
                
                {/* Image */}
                <div className="flex justify-center items-center p-4">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className="h-32 w-32 sm:h-36 sm:w-36 md:h-40 md:w-40 rounded-xl object-cover border border-yellow-400 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Optional overlay on hover */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default TrendingSlider;
