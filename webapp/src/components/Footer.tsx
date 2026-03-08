import { Link } from "react-router-dom";
import { Tv, Mail, Facebook, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/50">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                <span className="text-white">Akin</span>
                <span className="text-red-500">TV</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Liberia's premier free live TV streaming platform. Bringing the world to Liberia and Liberia to the world — powered by SASTech Inc.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a
                href="mailto:sokpahakinsaye@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-red-400 text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                sokpahakinsaye@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://www.facebook.com/share/1DPw76F3zg/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-blue-400 text-sm transition-colors"
              >
                <Facebook className="w-4 h-4" />
                Follow on Facebook
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigate</h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/live", label: "Live TV" },
                { to: "/movies", label: "Movies" },
                { to: "/support", label: "Support Us" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">About</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Powered by <span className="text-white font-medium">SASTech Inc</span></li>
              <li>Based in <span className="text-white font-medium">Monrovia, Liberia</span></li>
              <li>Founded by</li>
              <li className="text-white font-medium">Akin S. Sokpah</li>
            </ul>
            <div className="mt-4">
              <Link
                to="/support"
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-600/30 text-sm font-medium rounded-lg transition-colors"
              >
                <Heart className="w-4 h-4" />
                Support Us
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            &copy; {new Date().getFullYear()} AkinTV. All rights reserved. A SASTech Inc. product.
          </p>
          <p className="text-gray-600 text-xs flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> for Liberia
          </p>
        </div>
      </div>
    </footer>
  );
}
