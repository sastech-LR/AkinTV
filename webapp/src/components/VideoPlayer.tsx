import { useEffect, useRef, useState } from "react";
import { Channel } from "@/data/channels";
import { AlertCircle, Loader2, Tv } from "lucide-react";

interface VideoPlayerProps {
  channel: Channel;
  autoplay?: boolean;
}

declare global {
  interface Window {
    Hls: {
      isSupported: () => boolean;
      new (): HlsInstance;
      Events: { MANIFEST_PARSED: string; ERROR: string };
    };
  }
}

interface HlsInstance {
  loadSource: (url: string) => void;
  attachMedia: (el: HTMLVideoElement) => void;
  on: (event: string, cb: (event: string, data: HlsErrorData) => void) => void;
  destroy: () => void;
}

interface HlsErrorData {
  fatal?: boolean;
}

export default function VideoPlayer({ channel, autoplay = true }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<HlsInstance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const hasStream = Boolean(channel.streamUrl && channel.streamUrl.trim() !== "");
  const hasEmbed = Boolean(channel.embedUrl && channel.embedUrl.trim() !== "");

  useEffect(() => {
    if (!hasStream || !videoRef.current) return;

    const video = videoRef.current;
    setLoading(true);
    setError(null);

    const initPlayer = () => {
      if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hlsRef.current = hls;
        hls.loadSource(channel.streamUrl);
        hls.attachMedia(video);
        hls.on(window.Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false);
          if (autoplay) {
            video.play().catch(() => {
              // Autoplay blocked by browser — that's ok
            });
          }
        });
        hls.on(window.Hls.Events.ERROR, (_evt: string, data: HlsErrorData) => {
          if (data.fatal) {
            setError("Stream unavailable. Please try again later.");
            setLoading(false);
          }
        });
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Safari native HLS
        video.src = channel.streamUrl;
        video.addEventListener("loadedmetadata", () => {
          setLoading(false);
          if (autoplay) video.play().catch(() => {});
        });
        video.addEventListener("error", () => {
          setError("Stream unavailable. Please try again later.");
          setLoading(false);
        });
      } else {
        setError("Your browser does not support HLS streams.");
        setLoading(false);
      }
    };

    // Wait for HLS.js to be available from CDN
    if (window.Hls) {
      initPlayer();
    } else {
      const checkInterval = setInterval(() => {
        if (window.Hls) {
          clearInterval(checkInterval);
          initPlayer();
        }
      }, 100);
      setTimeout(() => clearInterval(checkInterval), 5000);
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [channel.streamUrl, autoplay, hasStream]);

  // Use official embed iframe if available and no direct stream
  if (hasEmbed && !hasStream) {
    return (
      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
        <iframe
          src={channel.embedUrl}
          className="absolute inset-0 w-full h-full"
          allowFullScreen
          allow="autoplay; encrypted-media"
          title={channel.name}
        />
      </div>
    );
  }

  if (!hasStream && !hasEmbed) {
    return (
      <div className="relative w-full aspect-video bg-gray-950 rounded-xl overflow-hidden border border-white/10 flex flex-col items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gray-800 flex items-center justify-center">
          <Tv className="w-8 h-8 text-gray-600" />
        </div>
        <div className="text-center">
          <p className="text-white font-semibold">{channel.name}</p>
          <p className="text-gray-500 text-sm mt-1">Stream coming soon</p>
          <p className="text-gray-600 text-xs mt-2 max-w-xs">
            This channel is in our library. Full streaming will be available soon.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden">
      {/* Loading Overlay */}
      {loading && (
        <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10 gap-3">
          <Loader2 className="w-10 h-10 text-red-500 animate-spin" />
          <p className="text-gray-300 text-sm">Loading {channel.name}...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="absolute inset-0 bg-gray-950 flex flex-col items-center justify-center z-10 gap-4">
          <div className="w-14 h-14 rounded-full bg-red-900/30 border border-red-500/30 flex items-center justify-center">
            <AlertCircle className="w-7 h-7 text-red-400" />
          </div>
          <div className="text-center">
            <p className="text-white font-semibold">Stream Error</p>
            <p className="text-gray-400 text-sm mt-1">{error}</p>
            <button
              onClick={() => {
                setError(null);
                setLoading(true);
              }}
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      <video
        ref={videoRef}
        className="w-full h-full"
        controls
        playsInline
        muted={false}
        style={{ display: error ? "none" : "block" }}
      />
    </div>
  );
}
