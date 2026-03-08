import { Link } from "react-router-dom";
import { Mail, Facebook, Heart, Phone, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Support() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    }).catch(() => {});
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-red-900/15 rounded-full blur-[100px]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 md:px-6 text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-600/30 flex items-center justify-center mx-auto mb-6">
            <Heart className="w-8 h-8 text-red-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Support <span className="bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">AkinTV</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mx-auto">
            AkinTV is 100% free for everyone in Liberia and the diaspora. Your support keeps the servers running, adds more channels, and helps us grow.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          {/* MoMo Card */}
          <div className="relative bg-gradient-to-br from-yellow-950/40 via-orange-950/20 to-red-950/30 border border-yellow-600/20 rounded-3xl p-7 overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500/5 rounded-full blur-2xl" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Mobile Money</h2>
                  <p className="text-yellow-400/80 text-sm">Fastest way to support us</p>
                </div>
              </div>

              <div className="bg-black/40 border border-yellow-500/20 rounded-2xl p-5 mb-5">
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Send to MoMo Number</p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-black text-white tracking-wider">+231 889 183 557</p>
                  <button
                    onClick={() => copyToClipboard("+231889183557", "momo")}
                    className="p-2 rounded-lg bg-yellow-600/20 hover:bg-yellow-600/30 text-yellow-400 transition-colors"
                    title="Copy number"
                  >
                    {copied === "momo" ? <CheckCheck className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <div className="mt-3 pt-3 border-t border-white/5">
                  <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">Suggested Amount</p>
                  <p className="text-yellow-400 text-xl font-black">$50 USD</p>
                  <p className="text-gray-500 text-xs mt-1">Any amount is deeply appreciated</p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-0.5">1.</span>
                  Open your MTN or Lonestar MoMo app
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-0.5">2.</span>
                  Send to: <strong className="text-white">+231 889 183 557</strong>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-yellow-400 mt-0.5">3.</span>
                  Put "AkinTV Support" in the note
                </p>
              </div>
            </div>
          </div>

          {/* About + Contact */}
          <div className="flex flex-col gap-5">
            {/* About */}
            <div className="bg-gray-900/60 border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-4 flex items-center gap-2">
                <span className="text-2xl">🇱🇷</span>
                About AkinTV
              </h3>
              <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
                <p>
                  AkinTV is Liberia's first free live TV streaming platform, founded by <strong className="text-white">Akin S. Sokpah</strong> — a Liberian entrepreneur passionate about connecting communities through media.
                </p>
                <p>
                  Built and operated by <strong className="text-white">SASTech Inc</strong>, based in Monrovia, Liberia.
                </p>
                <p>
                  Our mission: bring world-class TV streaming to every Liberian, completely free.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gray-900/60 border border-white/5 rounded-2xl p-6">
              <h3 className="text-white font-bold text-base mb-4">Get In Touch</h3>
              <div className="space-y-3">
                <a
                  href="mailto:sokpahakinsaye@gmail.com"
                  className="flex items-center gap-3 p-3 bg-gray-800/60 hover:bg-gray-800 border border-white/5 hover:border-red-500/20 rounded-xl transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-red-600/20 border border-red-600/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white text-sm font-medium group-hover:text-red-300 transition-colors">Email Us</p>
                    <p className="text-gray-500 text-xs truncate">sokpahakinsaye@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://www.facebook.com/share/1DPw76F3zg/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 bg-gray-800/60 hover:bg-gray-800 border border-white/5 hover:border-blue-500/20 rounded-xl transition-all group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-600/30 flex items-center justify-center flex-shrink-0">
                    <Facebook className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium group-hover:text-blue-300 transition-colors">Facebook</p>
                    <p className="text-gray-500 text-xs">Follow AkinTV on Facebook</p>
                  </div>
                </a>

                <button
                  onClick={() => copyToClipboard("sokpahakinsaye@gmail.com", "email")}
                  className="w-full flex items-center gap-3 p-3 bg-gray-800/60 hover:bg-gray-800 border border-white/5 rounded-xl transition-all group text-left"
                >
                  <div className="w-9 h-9 rounded-lg bg-gray-700/60 border border-white/5 flex items-center justify-center flex-shrink-0">
                    {copied === "email" ? (
                      <CheckCheck className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Copy Email</p>
                    <p className="text-gray-500 text-xs">
                      {copied === "email" ? "Copied!" : "Click to copy email address"}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* What Your Support Does */}
        <div className="bg-gray-900/40 border border-white/5 rounded-3xl p-7 mb-10">
          <h2 className="text-xl font-bold text-white mb-6 text-center">What Your Support Does</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { icon: "🖥️", title: "Server Costs", desc: "Keeps streams running 24/7 without buffering" },
              { icon: "📡", title: "More Channels", desc: "We add new Liberian and African channels each month" },
              { icon: "⚡", title: "Faster Speeds", desc: "Better CDN infrastructure for smoother streaming" },
              { icon: "🆓", title: "Stays Free", desc: "Your support ensures AkinTV never charges users" },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <p className="text-white font-semibold text-sm mb-1">{item.title}</p>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="relative bg-gradient-to-r from-red-950/40 via-red-900/20 to-red-950/40 border border-red-800/30 rounded-3xl p-8 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent" />
          <div className="relative">
            <div className="text-4xl mb-4">🇱🇷</div>
            <h2 className="text-2xl font-black text-white mb-3">Together, We Build Liberia's Media</h2>
            <p className="text-gray-300 text-sm max-w-md mx-auto mb-6 leading-relaxed">
              Every Liberian deserves access to quality TV. AkinTV is our gift to the nation. Help us keep the lights on.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:sokpahakinsaye@gmail.com"
                className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-sm rounded-xl border border-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </a>
              <a
                href="https://www.facebook.com/share/1DPw76F3zg/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 font-semibold text-sm rounded-xl border border-blue-600/20 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Follow on Facebook
              </a>
              <Link
                to="/live"
                className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-xl transition-colors shadow-lg shadow-red-900/30"
              >
                Start Watching Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
