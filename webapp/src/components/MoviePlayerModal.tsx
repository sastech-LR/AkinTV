import { X, Clock, Star } from "lucide-react";
import { Movie } from "@/data/movies";

interface MoviePlayerModalProps {
  movie: Movie;
  onClose: () => void;
}

export default function MoviePlayerModal({ movie, onClose }: MoviePlayerModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-gray-950 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video */}
        <div className="relative aspect-video bg-black">
          <iframe
            src={movie.embedUrl}
            className="w-full h-full"
            allowFullScreen
            allow="autoplay; encrypted-media"
            title={movie.title}
          />
        </div>

        {/* Movie Info */}
        <div className="p-4 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-white text-xl md:text-2xl font-bold">{movie.title}</h2>
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                <span className="text-gray-400 text-sm">{movie.year}</span>
                <span className="flex items-center gap-1 text-yellow-400 text-sm">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {movie.rating}
                </span>
                <span className="flex items-center gap-1 text-gray-400 text-sm">
                  <Clock className="w-3.5 h-3.5" />
                  {movie.duration}
                </span>
                <span className="bg-red-900/30 text-red-300 text-xs px-2 py-0.5 rounded border border-red-800/30">
                  {movie.category}
                </span>
              </div>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed max-w-2xl">{movie.description}</p>
              {movie.director && (
                <p className="text-gray-500 text-xs mt-2">Director: <span className="text-gray-300">{movie.director}</span></p>
              )}
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
