/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { X, Check, Heart, Sparkles } from "lucide-react";
import { GiftAppConfig } from "../types";

interface GiftLandingProps {
  key?: React.Key;
  config: GiftAppConfig;
  onAccept: () => void;
  onDecline: () => void;
}

export default function GiftLanding({
  config,
  onAccept,
  onDecline,
}: GiftLandingProps) {
  const { recipientName, senderName, personalMessage } = config;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen p-4 text-center select-none bg-gradient-to-b from-[#FFF9F9] to-[#FFF0F0] text-[#4A3535]"
    >
      {/* Decorative Sparkles & Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="absolute text-pink-300 top-12 left-[10%] opacity-60"
        >
          <Heart size={24} fill="currentColor" />
        </motion.div>
        <motion.div
          animate={{ y: [10, -10, 10] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute text-red-300 bottom-24 right-[15%] opacity-50"
        >
          <Heart size={20} fill="currentColor" />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="absolute text-yellow-300 top-20 right-[10%] opacity-70"
        >
          <Sparkles size={20} />
        </motion.div>
      </div>

      {/* Main Card Container tailored specifically for compact mobile & comfortable views */}
      <div id="landing-card" className="relative flex flex-col items-center max-w-[340px] sm:max-w-md w-full px-5 py-6 sm:py-8 bg-white/75 backdrop-blur-md border border-pink-100 shadow-lg rounded-3xl z-10 transition-all">
        
        {/* Recipient Greeting Tag */}
        {recipientName && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 mb-3 text-[10px] font-bold tracking-wider uppercase bg-pink-100 text-pink-600 rounded-full"
          >
            <Heart size={10} fill="currentColor" />
            For {recipientName}
          </motion.div>
        )}

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-600 to-rose-500 mb-1 leading-tight"
        >
          I have a gift for you
        </motion.h1>

        {personalMessage && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xs sm:text-sm px-3 text-pink-700/80 mb-4 italic leading-relaxed"
          >
            "{personalMessage}"
          </motion.p>
        )}

        {/* Dynamic Vector Cute Illustration (Scaled perfectly for small/tall displays) */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
          className="w-40 h-40 sm:w-48 sm:h-48 my-2 relative justify-center items-center flex animate-float-gift cursor-pointer select-none"
          whileHover={{ scale: 1.05 }}
        >
          {/* Sparkles trailing behind gift */}
          <div className="absolute -top-1 left-4 text-yellow-400 animate-pulse">
            <Sparkles size={16} />
          </div>
          <div className="absolute top-8 right-2 text-pink-400 animate-bounce">
            <Heart size={14} fill="currentColor" />
          </div>

          {/* Adorable Kitten & Gift SVG Graphic */}
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Shadow ground */}
            <ellipse cx="100" cy="180" rx="60" ry="10" fill="#F4E3E3" />

            {/* Kitten Body */}
            <circle cx="100" cy="105" r="45" fill="#FFFFFF" stroke="#FCE9E9" strokeWidth="2" />
            
            {/* Kitten Ears */}
            <path d="M65 75 L50 40 L80 65 Z" fill="#FFFFFF" stroke="#FCE9E9" strokeWidth="2" strokeLinejoin="round" />
            <path d="M70 73 L60 50 L80 65 Z" fill="#FFD7D7" /> {/* Inner Pink Ear */}
            
            <path d="M135 75 L150 40 L120 65 Z" fill="#FFFFFF" stroke="#FCE9E9" strokeWidth="2" strokeLinejoin="round" />
            <path d="M130 73 L140 50 L120 65 Z" fill="#FFD7D7" /> {/* Inner Pink Ear */}

            {/* Kitten Eyes */}
            <circle cx="82" cy="100" r="5" fill="#3D2B2B" />
            <circle cx="80" cy="98" r="1.5" fill="#FFFFFF" /> {/* Sparkle in left eye */}
            
            <circle cx="118" cy="100" r="5" fill="#3D2B2B" />
            <circle cx="116" cy="98" r="1.5" fill="#FFFFFF" /> {/* Sparkle in right eye */}

            {/* Cute Rosy Cheeks */}
            <ellipse cx="72" cy="108" rx="7" ry="4" fill="#FFA5A5" opacity="0.6" />
            <ellipse cx="128" cy="108" rx="7" ry="4" fill="#FFA5A5" opacity="0.6" />

            {/* Mouth & Nose */}
            <path d="M97 101 Q100 99 103 101" stroke="#3D2B2B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M97 105 Q100 108 103 105" stroke="#3D2B2B" strokeWidth="2" strokeLinecap="round" />
            <path d="M96 105 L104 105" stroke="#3D2B2B" strokeWidth="1" />

            {/* Tiny Kitten Paws under gift */}
            <circle cx="75" cy="148" r="10" fill="#FFFFFF" stroke="#F4E3E3" strokeWidth="1" />
            <circle cx="125" cy="148" r="10" fill="#FFFFFF" stroke="#F4E3E3" strokeWidth="1" />

            {/* Elegant Gift Box Overlay - floats dynamically */}
            <g className="animate-pulse-gift">
              {/* Box Cover */}
              <rect x="65" y="125" width="70" height="40" rx="6" fill="#F43F5E" />
              {/* Box Ribbon */}
              <rect x="94" y="125" width="12" height="40" fill="#FCD34D" />
              
              {/* Cute heart design on box */}
              <path
                d="M100 152 C98 148, 92 148, 92 144 C92 141, 95 139, 98 141 C100 143, 100 144, 100 144 C100 144, 100 143, 102 141 C105 139, 108 141, 108 144 C108 148, 102 148, 100 152 Z"
                fill="#FFFFFF"
              />

              {/* Big Red/Gold Bow */}
              <path
                d="M100 125 C92 110, 75 115, 88 125 C95 125, 98 125, 100 125 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M100 125 C108 110, 125 115, 112 125 C105 125, 102 125, 100 125 Z"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <circle cx="100" cy="125" r="6" fill="#D97706" />
            </g>
          </svg>
        </motion.div>

        {/* Buttons Label */}
        <p className="text-[10px] uppercase tracking-widest text-pink-500/80 font-bold mb-3">
          Will you open it?
        </p>

        {/* Interactive Side-By-Side Circle Buttons */}
        <div className="flex items-center gap-6 justify-center">
          {/* Left Red Button (Cross) */}
          <motion.button
            id="btn-no"
            title="Declines the gift"
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={onDecline}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 to-red-600 text-white shadow-md cursor-pointer transition-shadow hover:shadow-red-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-red-150"
          >
            <X size={24} strokeWidth={3} />
          </motion.button>

          {/* Right Green Button (Checkmark) */}
          <motion.button
            id="btn-yes"
            title="Opens the magical gift!"
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={onAccept}
            className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 text-white shadow-md cursor-pointer transition-shadow hover:shadow-emerald-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-150 group"
          >
            {/* Pulsing ring indicator around acceptance */}
            <span className="absolute -inset-1 rounded-full bg-emerald-400/20 animate-ping opacity-75 pointer-events-none" />
            <Check size={24} strokeWidth={3} />
          </motion.button>
        </div>

        {/* Subtle Signoff */}
        {senderName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-5 text-[11px] font-medium text-pink-600/70"
          >
            With love, <span className="font-bold underline decoration-dotted decoration-pink-300">{senderName}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
