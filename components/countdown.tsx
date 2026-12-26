"use client";
import React, { useEffect, useState } from "react";
import { useDiscountTier } from "@/lib/use-discount-tier";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(target: number): TimeLeft | null {
  const diff = target - Date.now();
  if (diff <= 0) return null;
  return {
    seconds: Math.floor((diff / 1000) % 60),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    hours: Math.floor((diff / 1000 / 60 / 60) % 24),
    days: Math.floor(diff / 1000 / 60 / 60 / 24),
  };
}

const Unit = ({
  value,
  label,
  light,
}: {
  value: number;
  label: string;
  light?: boolean;
}) => (
  <div className="flex flex-col items-center">
    <span
      className={`tabular-nums text-2xl md:text-4xl font-extrabold ${
        light ? "text-white" : "text-pink-500"
      }`}
    >
      {String(value).padStart(2, "0")}
    </span>
    <span
      className={`text-xs uppercase tracking-wide ${
        light ? "text-white/80" : "text-gray-500"
      }`}
    >
      {label}
    </span>
  </div>
);

// Counts down to the end of the currently active discount tier and renders
// nothing once all tiers have ended. `heading` is shown above the timer;
// "{name}" and "{discount}" in it are replaced with the active tier's values.
const Countdown = ({
  light = false,
  heading,
  headingClassName,
}: {
  light?: boolean;
  heading?: string;
  headingClassName?: string;
}) => {
  const tier = useDiscountTier();
  const [time, setTime] = useState<TimeLeft | null>(null);

  useEffect(() => {
    if (!tier) return;
    const target = new Date(tier.until).getTime();
    setTime(getTimeLeft(target));
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [tier]);

  if (!tier || !time) return null;

  return (
    <div className="flex flex-col items-center gap-4">
      {heading && (
        <p className={headingClassName}>
          {heading
            .replace("{name}", tier.name)
            .replace("{discount}", tier.discount)}
        </p>
      )}
      <div className="flex items-center gap-4 md:gap-6">
        <Unit value={time.days} label="Tage" light={light} />
        <Unit value={time.hours} label="Std" light={light} />
        <Unit value={time.minutes} label="Min" light={light} />
        <Unit value={time.seconds} label="Sek" light={light} />
      </div>
    </div>
  );
};

export default Countdown;
