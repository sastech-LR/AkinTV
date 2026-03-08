import { useState, useMemo } from "react";
import { Search, Radio } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChannelCard from "@/components/ChannelCard";
import { channels, categories } from "@/data/channels";

export default function LiveTV() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return channels.filter((ch) => {
      const matchesCategory = selectedCategory === "All" || ch.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === "" ||
        ch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ch.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ch.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-10 max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-600/30 flex items-center justify-center">
            <Radio className="w-5 h-5 text-red-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white">Live TV</h1>
          <div className="flex items-center gap-1.5 ml-2 bg-red-600/20 border border-red-500/30 px-3 py-1 rounded-full">
            <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
            <span className="text-red-300 text-xs font-bold uppercase tracking-wider">Live</span>
          </div>
        </div>
        <p className="text-gray-400 text-base mb-8">
          {channels.length} channels streaming free 24/7
        </p>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search channels..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900 border border-white/10 text-white placeholder-gray-500 text-sm pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:border-red-500/50 transition-colors"
            />
          </div>

          {/* Category Pills - scrollable on mobile */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 flex-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-red-600 text-white shadow-lg shadow-red-900/30"
                    : "bg-gray-900 text-gray-400 border border-white/10 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Channel Grid */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-16 h-16 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center">
              <Search className="w-7 h-7 text-gray-600" />
            </div>
            <p className="text-gray-400 text-base">No channels found for "{searchQuery}"</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="px-4 py-2 bg-red-600/20 text-red-400 border border-red-600/30 text-sm rounded-lg hover:bg-red-600/30 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <>
            <p className="text-gray-500 text-sm mb-5">
              Showing {filtered.length} channel{filtered.length !== 1 ? "s" : ""}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {filtered.map((channel) => (
                <ChannelCard key={channel.id} channel={channel} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}
