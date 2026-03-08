import { Link } from "react-router-dom";
import { Play, ChevronRight, Tv, Zap, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChannelCard from "@/components/ChannelCard";
import MovieCard from "@/components/MovieCard";
import { channels } from "@/data/channels";
import { movies, Movie } from "@/data/movies";
import { useState } from "react";
import MoviePlayerModal from "@/components/MoviePlayerModal";

const featuredChannels = channels.slice(0, 8);
const liberianChannels = channels.filter((c) => c.category === "Liberian");
const newsChannels = channels.filter((c) => c.category === "News").slice(0, 6);
const featuredMovies = movies.filter((m) => m.isFeatured);

const stats = [
  { value: "50+", label: "Live Channels" },
  { value: "FREE", label: "Always Free" },
  { value: "24/7", label: "Non-Stop" },
  { value: "🇱🇷", label: "Made for Liberia" },
];

export default function Index() {
  const [playingMovie, setPlayingMovie] = useState<Movie | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0f0a1a] to-[#0a0a0f]" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-red-900/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-800/10 rounded-full blur-[80px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "50px 50px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-red-900/30 border border-red-500/30 text-red-300 text-sm font-medium px-4 py-2 rounded-full mb-6 animate-fade-in">
              <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              Liberia's #1 Free TV Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] tracking-tight mb-6">
              Watch the World.
              <br />
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-orange-400 bg-clip-text text-transparent">
                Completely Free.
              </span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Stream 50+ live channels from Liberia, Africa, and around the world. News, sports, movies, music — all free, all day, all night.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link
                to="/live"
                className="flex items-center gap-2 px-7 py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-xl shadow-red-900/40 hover:shadow-red-900/60 hover:-translate-y-0.5"
              >
                <Play className="w-5 h-5 fill-white" />
                Watch Live TV
              </Link>
              <Link
                to="/movies"
                className="flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white font-semibold text-base rounded-xl border border-white/10 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Tv className="w-5 h-5" />
                Browse Movies
              </Link>
            </div>

            <div className="grid grid-cols-4 gap-4 max-w-lg">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                  <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Now Banner */}
      <section className="bg-red-600/10 border-y border-red-600/20 py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 text-sm font-bold uppercase tracking-wider">Live Now</span>
            </div>
            <div className="h-4 w-px bg-red-600/30 flex-shrink-0" />
            <div className="flex items-center gap-6 overflow-x-auto">
              {channels.slice(0, 12).map((ch) => (
                <Link
                  key={ch.id}
                  to={`/watch/${ch.id}`}
                  className="flex items-center gap-1.5 flex-shrink-0 text-gray-300 hover:text-white text-sm transition-colors"
                >
                  <span>{ch.logo}</span>
                  <span>{ch.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Channels */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white">Featured Channels</h2>
            <p className="text-gray-500 text-sm mt-1">Top picks for you right now</p>
          </div>
          <Link
            to="/live"
            className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
          >
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredChannels.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>
      </section>

      {/* Liberian Channels */}
      <section className="bg-gradient-to-r from-red-950/20 to-transparent border-y border-red-900/20 py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">🇱🇷</span>
                <h2 className="text-2xl md:text-3xl font-black text-white">Liberian Channels</h2>
              </div>
              <p className="text-gray-500 text-sm">Local news and culture from home</p>
            </div>
            <Link
              to="/live"
              className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm font-medium transition-colors"
            >
              See all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {liberianChannels.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </div>
        </div>
      </section>

      {/* World News */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Globe className="w-6 h-6 text-red-400" />
              <h2 className="text-2xl md:text-3xl font-black text-white">World News</h2>
            </div>
            <p className="text-gray-500 text-sm">International news channels streaming live</p>
          </div>
          <Link to="/live" className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm font-medium transition-colors">
            All news <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {newsChannels.map((channel) => (
            <ChannelCard key={channel.id} channel={channel} />
          ))}
        </div>
      </section>

      {/* Featured Movies */}
      <section className="bg-gray-950/50 border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-2xl md:text-3xl font-black text-white">Featured Movies</h2>
              </div>
              <p className="text-gray-500 text-sm">Free movies you can watch right now</p>
            </div>
            <Link to="/movies" className="flex items-center gap-1 text-red-400 hover:text-red-300 text-sm font-medium transition-colors">
              All movies <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {featuredMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} onPlay={setPlayingMovie} variant="featured" />
            ))}
          </div>
        </div>
      </section>

      {/* Why AkinTV */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Why AkinTV?</h2>
          <p className="text-gray-400 text-base max-w-lg mx-auto">Built by Liberians, for Liberians — and the whole world.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🆓",
              title: "100% Free",
              desc: "No subscription, no credit card, no hidden fees. AkinTV is and will always be free for everyone.",
            },
            {
              icon: "🌍",
              title: "Africa & World",
              desc: "Watch local Liberian channels, pan-African content, and international news and entertainment.",
            },
            {
              icon: "📱",
              title: "Any Device",
              desc: "Works perfectly on your phone, tablet, laptop or desktop. Watch anywhere, anytime.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-gray-900/50 border border-white/5 hover:border-red-500/20 rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-16">
        <div className="relative bg-gradient-to-r from-red-950/40 via-red-900/20 to-red-950/40 border border-red-800/30 rounded-3xl p-8 md:p-12 overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent" />
          <div className="relative">
            <p className="text-red-400 text-sm font-semibold uppercase tracking-wider mb-3">Community Supported</p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Help Keep AkinTV Free</h2>
            <p className="text-gray-300 text-base md:text-lg max-w-xl mx-auto mb-8">
              AkinTV is free for everyone. Your support helps us maintain servers, add more channels, and improve the experience for all Liberians.
            </p>
            <Link
              to="/support"
              className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold text-base rounded-xl transition-all shadow-xl shadow-red-900/40 hover:-translate-y-0.5"
            >
              Support AkinTV — $50 via MoMo
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      {playingMovie !== null && (
        <MoviePlayerModal movie={playingMovie} onClose={() => setPlayingMovie(null)} />
      )}
    </div>
  );
}
