/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowLeft, BrainCircuit as HeartCrack, Skull, Frown } from "lucide-react";

interface PoutingScreenProps {
  key?: React.Key;
  onBack: () => void;
  recipientName: string;
}

export default function PoutingScreen({ onBack, recipientName }: PoutingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center select-none bg-gradient-to-b from-[#FFF5F5] to-[#FFEBEB] text-[#5A3838]"
    >
      {/* Playful Floating Angry Clouds or broken hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [-15, 15, -15], y: [-5, 5, -5] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute text-rose-300 top-20 left-[20%] opacity-40 animate-float-cloud"
        >
          {/* Custom cartoon grumpy cloud shape */}
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z" />
          </svg>
        </motion.div>
        
        <motion.div
          animate={{ x: [10, -10, 10], y: [10, -10, 10] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
          className="absolute text-rose-300 bottom-32 right-[25%] opacity-40 animate-float-cloud"
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z" />
          </svg>
        </motion.div>
      </div>

      {/* Main card box */}
      <div id="pouting-card" className="relative flex flex-col items-center max-w-md w-full px-8 py-10 bg-white/70 backdrop-blur-md border border-rose-150 shadow-xl rounded-3xl z-10">
        
        {/* Playful alert text */}
        <motion.div
          animate={{ rotate: [-3, 3, -3] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="inline-flex items-center gap-1.5 px-3 py-1 mb-4 text-xs font-bold uppercase tracking-widest bg-rose-100 text-rose-600 rounded-full"
        >
          <Frown size={13} />
          Offense
        </motion.div>

        {/* Playful angry greeting */}
        <motion.h2
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl font-extrabold tracking-tight text-rose-600 mb-2 leading-tight"
        >
          How dare you say no!
        </motion.h2>

        <p className="text-sm px-4 text-rose-700/70 mb-4 font-medium">
          {recipientName ? `${recipientName}, that is legally and emotionally forbidden!` : "Wait, that's not allowed in this household!"}
        </p>

        {/* Dramatic Custom Vector Pouting Illustration */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
            x: [-4, 4, -4, 4, 0]
          }}
          transition={{
            type: "spring",
            stiffness: 120,
            delay: 0.2,
            x: {
              repeat: Infinity,
              repeatDelay: 4,
              duration: 0.5,
              ease: "easeInOut"
            }
          }}
          className="w-56 h-56 my-4 relative flex items-center justify-center cursor-pointer select-none"
          whileHover={{ scale: 1.05 }}
        >
          {/* Animated exclamation marks/question marks */}
          <motion.div
            animate={{ y: [0, -8, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute top-2 left-10 text-rose-500 font-extrabold text-2xl"
          >
            !?
          </motion.div>
          <motion.div
            animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
            className="absolute top-4 right-12 text-rose-500 font-extrabold text-xl"
          >
            ⚡
          </motion.div>

          <svg
            viewBox="0 0 200 200"
            className="w-full h-full drop-shadow-md"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft Shadow floor */}
            <ellipse cx="100" cy="180" rx="55" ry="9" fill="#E8D1D1" />

            {/* Main Soft Pink Pouting Heart Character */}
            <path
              d="M100 160 C80 145, 45 120, 45 85 C45 55, 68 38, 93 42 C100 44, 100 48, 100 48 C100 48, 100 44, 107 42 C132 38, 155 55, 155 85 C155 120, 120 145, 100 160 Z"
              fill="#FF8091"
              stroke="#EA586E"
              strokeWidth="2.5"
            />

            {/* Cute bandages on broken heart */}
            {/* Bandage strips */}
            <rect x="110" y="70" width="22" height="10" rx="3" transform="rotate(-30 110 70)" fill="#FFE1C1" stroke="#E2AE7F" strokeWidth="1" />
            <line x1="117" y1="67" x2="123" y2="71" stroke="#E2AE7F" strokeWidth="1.5" />
            
            {/* Grumpy Eyes (Angry Chibi look: sloping lines / curved frowns) */}
            {/* Left Angry Eyebrow */}
            <path d="M70 70 L90 77" stroke="#3D2B2B" strokeWidth="3.5" strokeLinecap="round" />
            {/* Right Angry Eyebrow */}
            <path d="M130 70 L110 77" stroke="#3D2B2B" strokeWidth="3.5" strokeLinecap="round" />

            {/* Grumpy/Teasing Eyes */}
            <circle cx="82" cy="85" r="4.5" fill="#3D2B2B" />
            <circle cx="118" cy="85" r="4.5" fill="#3D2B2B" />
            
            {/* Sparkle tears */}
            <circle cx="80" cy="83" r="1.5" fill="#FFFFFF" />
            <circle cx="116" cy="83" r="1.5" fill="#FFFFFF" />

            {/* Big Grumpy Red Cheeks */}
            <ellipse cx="70" cy="95" rx="8" ry="4" fill="#E11D48" opacity="0.4" />
            <ellipse cx="130" cy="95" rx="8" ry="4" fill="#E11D48" opacity="0.4" />

            {/* Pouting Mouth (Wavy or inverted U curve) */}
            <path d="M94 99 Q100 92 106 99" stroke="#3D2B2B" strokeWidth="3" strokeLinecap="round" fill="none" />
            
            {/* Teasing tongue sticking out slightly */}
            <path d="M97 99 Q100 106 103 99 Z" fill="#FF8091" stroke="#3D2B2B" strokeWidth="1.5" />

            {/* Little tiny crying tear drop on left cheek */}
            <path d="M78 90 C78 95, 75 97, 75 97 C75 97, 72 95, 72 90 C72 87, 78 87, 78 90 Z" fill="#93C5FD" />

            {/* Crossed Angry Arms */}
            <path d="M50 115 Q75 125 100 120" stroke="#3E2A2A" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M150 115 Q125 125 100 120" stroke="#3E2A2A" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        </motion.div>

        {/* Back Button with hover arrow effect */}
        <motion.button
          id="back-button"
          title="Return to the gift choice"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="inline-flex items-center gap-2 px-6 py-3 w-full justify-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold rounded-2xl shadow-md cursor-pointer transition-all hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-rose-200"
        >
          <ArrowLeft size={18} />
          <span>Okay, I will change my answer!</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
