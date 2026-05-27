/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { GiftState, GiftAppConfig } from "./types";
import GiftLanding from "./components/GiftLanding";
import PoutingScreen from "./components/PoutingScreen";
import GiftReveal from "./components/GiftReveal";

export default function App() {
  const [currentState, setCurrentState] = useState<GiftState>(GiftState.LANDING);
  const [config, setConfig] = useState<GiftAppConfig>({
    recipientName: "My Sweetheart",
    senderName: "Your Admired One",
    personalMessage: "I made a little surprise to brighten your day. Will you open it?",
    youtubeId: "https://youtu.be/HW4vCxqC95s?si=l5NDTQrhwLGahLA4&t=44", // Default to the shared video link
  });

  // Extract initial configuration from URL Search Params if available
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rParam = params.get("r");
    const sParam = params.get("s");
    const mParam = params.get("m");
    const vParam = params.get("v");

    if (rParam || sParam || mParam || vParam) {
      setConfig({
        recipientName: rParam || "My Sweetheart",
        senderName: sParam || "Your Admired One",
        personalMessage: mParam || "I made a little surprise to brighten your day. Will you open it?",
        youtubeId: vParam || "https://youtu.be/HW4vCxqC95s?si=l5NDTQrhwLGahLA4&t=44",
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#FAF6F6] text-[#4A3535] overflow-x-hidden antialiased">
      {/* Dynamic View rendering based on state */}
      <AnimatePresence mode="wait">
        {currentState === GiftState.LANDING && (
          <GiftLanding
            key="landing"
            config={config}
            onAccept={() => setCurrentState(GiftState.REVEALED)}
            onDecline={() => setCurrentState(GiftState.POUTING)}
          />
        )}

        {currentState === GiftState.POUTING && (
          <PoutingScreen
            key="pouting"
            recipientName={config.recipientName}
            onBack={() => setCurrentState(GiftState.LANDING)}
          />
        )}

        {currentState === GiftState.REVEALED && (
          <GiftReveal
            key="reveal"
            config={config}
            onReset={() => setCurrentState(GiftState.LANDING)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

