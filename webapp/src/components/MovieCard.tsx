import { Play, Clock, Star } from "lucide-react";
import { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  onPlay?: (movie: Movie) => void;
  variant?: "grid" | "featured";
}

export default function MovieCard({ movie, onPlay, variant = "grid" }: MovieCardProps) {
  if (variant === "featured") {
    return (
      <button
        onClick={() => onPlay?.(movie)}
        className="group relative flex-shrink-0 w-48 md:w-56 rounded-xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/20 hover:-translate-y-1 text-left"
      >
        <div className="relative aspect-[2/3] overflow-hidden bg-gray-900">
          <img
            src={movie.thumbnail}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-12 h-12 rounded-full bg-red-600/90 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <p className="text-white text-xs font-semibold leading-tight line-clamp-2">{movie.title}</p>
            <p className="text-gray-400 text-xs mt-0.5">{movie.year}</p>
          </div>
        </div>
      </button>
    );
  }

  return (
    <button
      onClick={() => onPlay?.(movie)}
      className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-red-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/20 hover:-translate-y-0.5 bg-gray-900/50 text-left w-full"
    >
      {/* Poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-900">
        <img
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

        {/* Rating badge */}
        <div className="absolute top-2 right-2">
          <span className="bg-black/70 text-yellow-400 text-xs px-2 py-0.5 rounded border border-yellow-400/20 flex items-center gap-1">
            <Star className="w-2.5 h-2.5 fill-current" />
            {movie.rating}
          </span>
        </div>

        {/* Play Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-14 h-14 rounded-full bg-red-600/90 flex items-center justify-center shadow-2xl border border-red-400/30">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>

        {/* Title at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white text-sm font-semibold line-clamp-2 leading-tight">{movie.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-400 text-xs">{movie.year}</span>
            <span className="text-gray-600 text-xs">•</span>
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              <Clock className="w-2.5 h-2.5" />
              {movie.duration}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
