import React, { useState } from "react";
import { Search, Zap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ handleSearch }) => {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const searchHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      handleSearch(input.trim());
      navigate(`search/${input}`);
      setInput("");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-gray-950/90 via-gray-900/80 to-gray-950/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="group flex items-center text-2xl font-extrabold tracking-wider"
          >
            <div className="relative">
              <Zap className="w-7 h-7 mr-2 text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.8)] group-hover:rotate-12 transition-transform duration-300" />
            </div>

            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 animate-gradient">
              Pro
            </span>
            <span className="text-white ml-1 group-hover:text-blue-300 transition">
              Chef
            </span>
          </Link>

          {/* SEARCH */}
          <form
            onSubmit={searchHandler}
            className="relative flex-1 max-w-xl mx-6 hidden sm:flex"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search dishes, ingredients, cuisine..."
              className="w-full pl-6 pr-14 py-2.5 rounded-full bg-gray-900/80 text-gray-100 border border-white/10
              focus:outline-none focus:ring-2 focus:ring-cyan-500/60 focus:border-cyan-400
              placeholder-gray-400 shadow-inner shadow-black/60 transition"
            />

            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2
              bg-gradient-to-r from-blue-600 to-cyan-500
              p-2.5 rounded-full
              hover:from-blue-500 hover:to-cyan-400
              shadow-[0_0_15px_rgba(34,211,238,0.6)]
              hover:shadow-[0_0_25px_rgba(34,211,238,0.9)]
              transition-all duration-300"
            >
              <Search className="w-5 h-5 text-white" />
            </button>
          </form>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
