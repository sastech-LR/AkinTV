import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Radio, Globe, Languages, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import VideoPlayer from "@/components/VideoPlayer";
import ChannelCard from "@/components/ChannelCard";
import { channels } from "@/data/channels";

export default function Watch() {
  const { channelId } = useParams<{ channelId: string }>();
  const channel = channels.find((c) => c.id === channelId);

  const relatedChannels = channels
    .filter((c) => c.id !== channelId && c.category === (channel?.category ?? ""))
    .slice(0, 6);

  const otherChannels = channels
    .filter((c) => c.id !== channelId && !relatedChannels.includes(c))
    .slice(0, 6);

  if (!channel) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col items-center justify-center gap-4">
        <Navbar />
        <div className="text-center pt-20">
          <p className="text-6xl mb-4">📺</p>
          <h1 className="text-2xl font-bold text-white mb-2">Channel Not Found</h1>
          <p className="text-gray-400 mb-6">This channel doesn't exist in our library.</p>
          <Link
            to="/live"
            className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-semibold rounded-xl transition-colors"
          >
            Browse All Channels
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Watch ${channel.name} on AkinTV`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-20 pb-16">
        {/* Back nav */}
        <div className="flex items-center gap-3 mb-5">
          <Link
            to="/live"
            className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Live TV
          </Link>
          <span className="text-gray-700">/</span>
          <span className="text-gray-400 text-sm">{channel.category}</span>
          <span className="text-gray-700">/</span>
          <span className="text-white text-sm font-medium">{channel.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Player */}
          <div className="lg:col-span-2">
            <VideoPlayer channel={channel} autoplay={true} />

            {/* Channel Info */}
            <div className="mt-5 p-5 bg-gray-900/60 border border-white/5 rounded-2xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 border border-white/10 flex items-center justify-center flex-shrink-0 text-2xl">
                    {channel.logo}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-xl font-bold text-white">{channel.name}</h1>
                      {channel.isLive && (
                        <div className="flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          LIVE
                        </div>
                      )}
                    </div>
                    <p className="text-gray-400 text-sm mt-1">{channel.description}</p>
                    <div className="flex items-center gap-4 mt-3 flex-wrap">
                      <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Globe className="w-3.5 h-3.5" />
                        {channel.country}
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Languages className="w-3.5 h-3.5" />
                        {channel.language}
                      </span>
                      <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <Radio className="w-3.5 h-3.5 text-red-400" />
                        {channel.category}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleShare}
                  className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-white/10 hover:bg-white/15 text-gray-300 hover:text-white text-sm rounded-lg border border-white/10 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar — Related Channels */}
          <div className="space-y-6">
            {relatedChannels.length > 0 && (
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                  <span className="w-1 h-4 bg-red-500 rounded-full" />
                  More {channel.category}
                </h3>
                <div className="space-y-3">
                  {relatedChannels.map((ch) => (
                    <Link
                      key={ch.id}
                      to={`/watch/${ch.id}`}
                      className="flex items-center gap-3 p-3 bg-gray-900/60 hover:bg-gray-900 border border-white/5 hover:border-red-500/20 rounded-xl transition-all group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-800 border border-white/10 flex items-center justify-center flex-shrink-0 text-lg">
                        {ch.logo}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-white text-sm font-medium truncate group-hover:text-red-300 transition-colors">
                          {ch.name}
                        </p>
                        <p className="text-gray-500 text-xs truncate">{ch.country}</p>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-gray-500 rounded-full" />
                Other Channels
              </h3>
              <div className="space-y-3">
                {otherChannels.map((ch) => (
                  <Link
                    key={ch.id}
                    to={`/watch/${ch.id}`}
                    className="flex items-center gap-3 p-3 bg-gray-900/60 hover:bg-gray-900 border border-white/5 hover:border-red-500/20 rounded-xl transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gray-800 border border-white/10 flex items-center justify-center flex-shrink-0 text-lg">
                      {ch.logo}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-sm font-medium truncate group-hover:text-red-300 transition-colors">
                        {ch.name}
                      </p>
                      <p className="text-gray-500 text-xs truncate">{ch.category} • {ch.country}</p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Browse all CTA */}
            <Link
              to="/live"
              className="block w-full text-center py-3 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-600/20 text-sm font-medium rounded-xl transition-colors"
            >
              Browse All {channels.length} Channels
            </Link>
          </div>
        </div>

        {/* Bottom Grid of more channels */}
        <div className="mt-14">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-red-500 rounded-full" />
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {channels
              .filter((c) => c.id !== channelId)
              .slice(0, 12)
              .map((ch) => (
                <ChannelCard key={ch.id} channel={ch} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
