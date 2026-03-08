import { Link } from "react-router-dom";
import { Play, Radio } from "lucide-react";
import { Channel } from "@/data/channels";
import { cn } from "@/lib/utils";

interface ChannelCardProps {
  channel: Channel;
  variant?: "grid" | "featured";
}

export default function ChannelCard({ channel, variant = "grid" }: ChannelCardProps) {
  if (variant === "featured") {
    return (
      <Link
        to={`/watch/${channel.id}`}
        className="group relative flex-shrink-0 w-64 md:w-72 rounded-xl overflow-hidden border border-white/10 hover:border-red-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/20 hover:-translate-y-1"
      >
        <div className="relative aspect-video overflow-hidden">
          {channel.thumbnail ? (
            <img
              src={channel.thumbnail}
              alt={channel.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gray-900 flex items-center justify-center">
              <span className="text-5xl">{channel.logo}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute top-2 left-2 flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            LIVE
          </div>
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="w-12 h-12 rounded-full bg-red-600/90 flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            </div>
          </div>
        </div>
        <div className="p-3 bg-gray-900/80">
          <div className="flex items-center gap-2">
            <span className="text-lg">{channel.logo}</span>
            <div className="min-w-0">
              <p className="text-white text-sm font-semibold truncate">{channel.name}</p>
              <p className="text-gray-400 text-xs truncate">{channel.country}</p>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/watch/${channel.id}`}
      className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-red-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-red-900/20 hover:-translate-y-0.5 bg-gray-900/50"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-gray-900">
        {channel.thumbnail ? (
          <img
            src={channel.thumbnail}
            alt={channel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl">{channel.logo}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

        {/* Live Badge */}
        <div className="absolute top-2 left-2">
          <div className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            LIVE
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 right-2">
          <span className="bg-black/60 text-gray-300 text-xs px-2 py-0.5 rounded-full border border-white/10">
            {channel.category}
          </span>
        </div>

        {/* Play Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-14 h-14 rounded-full bg-red-600/90 flex items-center justify-center shadow-2xl shadow-black/50 border border-red-400/30">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <div className="flex items-start gap-2">
          <span className="text-xl flex-shrink-0 mt-0.5">{channel.logo}</span>
          <div className="min-w-0 flex-1">
            <p className="text-white text-sm font-semibold truncate leading-tight">{channel.name}</p>
            <div className="flex items-center gap-1 mt-1">
              <Radio className={cn("w-3 h-3", channel.isLive ? "text-red-400" : "text-gray-500")} />
              <p className="text-gray-400 text-xs truncate">{channel.language} • {channel.country}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
