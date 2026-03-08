import { useState, useMemo } from "react";
import { Film, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MovieCard from "@/components/MovieCard";
import MoviePlayerModal from "@/components/MoviePlayerModal";
import { movies, movieCategories, Movie } from "@/data/movies";

export default function Movies() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      const matchesCategory = selectedCategory === "All" || m.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (m.director ?? "").toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-yellow-600/20 border border-yellow-600/30 flex items-center justify-center">
            <Film className="w-5 h-5 text-yellow-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white">Movies</h1>
          <span className="ml-2 bg-yellow-900/30 border border-yellow-600/20 text-yellow-400 text-xs px-3 py-1 rounded-full font-semibold">
            FREE
          </span>
        </div>
        <p className="text-gray-400 text-base mb-8">
          {movies.length} free movies — classics, African cinema, and more
        </p>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-white/10 text-white placeholder-gray-500 text-sm pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-yellow-500/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1">
            {movieCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-yellow-600 text-black font-bold shadow-lg shadow-yellow-900/30"
                    : "bg-gray-900 text-gray-400 border border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Movie Grid — grouped by category if "All" */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center">
              <Search className="w-7 h-7 text-gray-600" />
            </div>
            <p className="text-gray-400 text-base">No movies found for "{searchQuery}"</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="px-4 py-2 bg-yellow-600/20 text-yellow-400 border border-yellow-600/30 text-sm rounded-lg hover:bg-yellow-600/30 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : selectedCategory === "All" ? (
          // Group by category when showing all
          <>
            {movieCategories.slice(1).map((cat) => {
              const catMovies = filtered.filter((m) => m.category === cat);
              if (catMovies.length === 0) return null;
              return (
                <div key={cat} className="mb-12">
                  <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                    <span className="w-1 h-6 bg-yellow-400 rounded-full" />
                    {cat}
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {catMovies.map((movie) => (
                      <MovieCard key={movie.id} movie={movie} onPlay={setPlayingMovie} />
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <>
            <p className="text-gray-500 text-sm mb-5">
              {filtered.length} movie{filtered.length !== 1 ? "s" : ""} in {selectedCategory}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filtered.map((movie) => (
                <MovieCard key={movie.id} movie={movie} onPlay={setPlayingMovie} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />

      {playingMovie !== null && (
        <MoviePlayerModal movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
