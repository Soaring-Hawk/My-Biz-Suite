/**
 * VoiceAIROI — thin wrapper around the VoiceAI page that automatically
 * scrolls to the #roi-calculator section once the page has rendered.
 *
 * Accessible at: /ai-tools/voice-ai/roi-calculator
 * Direct shareable URL: https://mybizsuite.com/ai-tools/voice-ai/roi-calculator
 */
import { useEffect } from "react";
import VoiceAI from "./VoiceAI";

export default function VoiceAIROI() {
  useEffect(() => {
    // Wait one tick for the VoiceAI page to fully render, then scroll.
    const timer = setTimeout(() => {
      const section = document.getElementById("roi-calculator");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return <VoiceAI />;
}
