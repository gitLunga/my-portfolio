import React from "react";
import { Pause, Play } from "lucide-react";
import { setMotion, useMotion } from "../site/motion";

export default function MotionToggle() {
  const moving = useMotion();
  const label = moving ? "Pause animations" : "Play animations";
  return (
    <button type="button" className="icon-btn motion-toggle" onClick={() => setMotion(!moving)} aria-label={label} title={label}>
      {moving ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
    </button>
  );
}
