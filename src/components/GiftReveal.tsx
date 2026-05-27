/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Heart, RefreshCw } from "lucide-react";
import { GiftAppConfig } from "../types";

interface GiftRevealProps {
  key?: React.Key;
  config: GiftAppConfig;
  onReset: () => void;
}

export default function GiftReveal({ config, onReset }: GiftRevealProps) {
  const { youtubeId, recipientName, senderName, personalMessage } = config;

  const parseStartSeconds = (value: string) => {
    const normalized = value.trim().toLowerCase();

    if (!normalized) {
      return 0;
    }

    if (/^\d+$/.test(normalized)) {
      return Number(normalized);
    }

    const timeMatch = normalized.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
    if (!timeMatch) {
      return 0;
    }

    const hours = Number(timeMatch[1] || 0);
    const minutes = Number(timeMatch[2] || 0);
    const seconds = Number(timeMatch[3] || 0);
    return hours * 3600 + minutes * 60 + seconds;
  };

  const resolveYouTubeSource = (value: string | undefined) => {
    const fallbackId = "hW_WLx_V6Uo";

    if (!value) {
      return { videoId: fallbackId, startSeconds: 0 };
    }

    const rawValue = value.trim();

    try {
      const url = new URL(rawValue);
      const startSeconds = parseStartSeconds(url.searchParams.get("t") || url.searchParams.get("start") || "0");

      if (url.hostname.includes("youtu.be")) {
        return {
          videoId: url.pathname.split("/").filter(Boolean)[0] || fallbackId,
          startSeconds,
        };
      }

      const watchId = url.searchParams.get("v") || fallbackId;
      return { videoId: watchId, startSeconds };
    } catch {
      const [videoPart, queryPart] = rawValue.split("?");
      const startSeconds = queryPart
        ? parseStartSeconds(new URLSearchParams(queryPart).get("t") || new URLSearchParams(queryPart).get("start") || "0")
        : 0;

      if (/^[a-zA-Z0-9_-]{11}$/.test(videoPart)) {
        return { videoId: videoPart, startSeconds };
      }

      return { videoId: fallbackId, startSeconds };
    }
  };

  const { videoId: finalVideoId, startSeconds } = resolveYouTubeSource(youtubeId);

  // Mobile browsers can reject strict referrer/origin setups with YouTube error 153.
  // Use the privacy-enhanced host and keep the query string minimal for compatibility.
  const embedUrl = `https://www.youtube-nocookie.com/embed/${finalVideoId}?autoplay=1&playsinline=1&mute=0&loop=1&playlist=${finalVideoId}&controls=1&rel=0&modestbranding=1&start=${startSeconds}`;

  return (
    <motion.div
      id="video-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="relative flex flex-col items-center justify-center min-h-screen px-4 py-6 overflow-y-auto select-none bg-radial from-[#0e0725] via-[#05030f] to-[#010103] text-gray-100"
    >
      {/* Immersive Background Star Field */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Twinkly star particles */}
        {[...Array(16)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-60 animate-twinkle-star"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              animationDelay: Math.random() * 5 + "s",
              animationDuration: Math.random() * 4 + 3 + "s",
            }}
          />
        ))}

        {/* Floating Glowing Hearts rising up */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: "100vh", opacity: 0, x: Math.random() * 100 + "vw" }}
            animate={{
              y: "-10vh",
              opacity: [0, 0.4, 0.4, 0],
              x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 30}px)`,
            }}
            transition={{
              repeat: Infinity,
              duration: Math.random() * 12 + 8,
              delay: i * 4,
              ease: "linear",
            }}
            className="absolute text-pink-500/25"
          >
            <Heart size={Math.random() * 16 + 10} fill="currentColor" />
          </motion.div>
        ))}

        {/* Ambient colored nebulas */}
        <div className="absolute top-[20%] left-[10%] w-60 h-60 rounded-full bg-pink-700/5 blur-[80px]" />
        <div className="absolute bottom-[30%] right-[10%] w-60 h-60 rounded-full bg-violet-700/10 blur-[80px]" />
      </div>

      <div className="relative flex flex-col items-center max-w-2xl w-full z-10 text-center gap-4 sm:gap-6">
        
        {/* Magical Glowing Header Title */}
        <motion.div
          initial={{ y: -15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="flex flex-col items-center gap-1.5"
        >
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/30 rounded-full shadow-md">
            <Sparkles size={10} className="animate-pulse" />
            <span>Unlocked For You</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-rose-300 to-indigo-300">
            {recipientName ? `Love is in the air, ${recipientName}!` : "A Special Moment Just For You"}
          </h1>
          
          <p className="text-[11px] sm:text-xs text-gray-400/90 max-w-md px-6">
            {personalMessage ? `"${personalMessage}"` : "This surprise was crafted perfectly for you to make your day sparkle."}
          </p>
        </motion.div>

        {/* Cinematic Responsive Video Frame Container (16:9 Landscape Aspect Ratio as requested) */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.4 }}
          className="relative w-full max-w-[95vw] sm:max-w-2xl rounded-[2rem] bg-gradient-to-br from-rose-400/25 via-pink-500/15 to-amber-300/20 p-2 sm:p-3 shadow-[0_0_60px_rgba(244,63,94,0.28)] border border-white/10 z-10"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-white/10 pointer-events-none" />
          <div className="absolute -top-3 left-5 flex items-center gap-1 rounded-full bg-rose-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white shadow-lg shadow-rose-900/20 pointer-events-none">
            <Heart size={10} fill="currentColor" />
            Love Frame
          </div>
          <div className="absolute -bottom-3 right-5 flex items-center gap-1 rounded-full bg-pink-500/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white shadow-lg shadow-pink-900/20 pointer-events-none">
            <Heart size={10} fill="currentColor" />
            For You
          </div>

          <div className="relative aspect-video overflow-hidden rounded-[1.4rem] bg-black ring-1 ring-white/10">
            {/* Responsive YouTube Embed with exact requested ID 'gift-video' */}
            <iframe
              id="gift-video"
              src={embedUrl}
              title="Romantic Gift Video"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full object-cover z-10 brightness-110 contrast-125 saturate-125"
            />

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_34%),linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent_24%,rgba(0,0,0,0.22))]" />
          </div>
        </motion.div>

        {/* Replay controller - Clean and minimal */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-center justify-center mt-2"
        >
          <button
            id="reveal-replay-btn"
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10 rounded-xl transition-all cursor-pointer shadow focus:outline-none focus:ring-1 focus:ring-pink-500"
          >
            <RefreshCw size={12} />
            <span>Replay Surprise</span>
          </button>
        </motion.div>

        {/* Signoff details */}
        {senderName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-[10px] sm:text-xs text-gray-500/70 mt-1"
          >
            Composed with love and warmth by <span className="text-pink-400/80 font-bold">{senderName}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

