"use client";

import React, { useEffect, useState } from 'react';
import { Clock, MapPin } from 'lucide-react';
import Avatar from './Avatar';
import SocialLinks from './SocialLinks';
import DarkVeil from './DarkVeil';

interface ProfileCardProps {
  avatarSrc: string;
  title: string;
  role: string;
  location?: string;
  timeZone?: string;
  className?: string;
}

export default function ProfileCard({
  avatarSrc,
  title,
  role,
  location,
  timeZone,
  className = "",
}: ProfileCardProps): React.JSX.Element {
  const [localTime, setLocalTime] = useState<string>("");
  const [relativeOffset, setRelativeOffset] = useState<string>("");

  // Keep local time updated on the client to avoid SSR hydration mismatches
  useEffect(() => {
    if (!timeZone) return;

    const timeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
    });

    const getRelativeOffset = (now: Date) => {
      const target = new Date(now.toLocaleString("en-US", { timeZone }));
      const local = new Date(now.toLocaleString("en-US"));
      const diffMin = Math.round((target.getTime() - local.getTime()) / 60_000);

      if (diffMin === 0) return "same time";
      const hours = Math.abs(diffMin) / 60;
      return `${Number.isInteger(hours) ? hours : hours.toFixed(1)}h ${
        diffMin > 0 ? "ahead" : "behind"
      }`;
    };

    const updateTime = () => {
      const now = new Date();
      setLocalTime(timeFormatter.format(now));
      setRelativeOffset(getRelativeOffset(now));
    };
    updateTime();

    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, [timeZone]);

  const hasStats = Boolean(location || timeZone);

  return (
    <div
      className={`relative w-full max-w-[280px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-6 flex flex-col justify-center gap-4 shadow-2xl backdrop-blur-md ${className}`}
    >
      
      {/* 
        BACKGROUND LAYER: Absolute layout wrapper for DarkVeil canvas animation.
        -z-10 moves it behind your profile elements.
        pointer-events-none makes sure your clicks pass straight to the social buttons.
      */}
      <div className="absolute inset-0 -z-10 pointer-events-none opacity-60">
        <DarkVeil hueShift={15} speed={0.8} />
      </div>

      {/* RENDER AVATAR: The visual profile anchor */}
      <Avatar
        src={avatarSrc}
        alt="Profile headshot"
        size="lg"
        className="border border-white/20 shadow-xl"
      />

      <div className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {title}
        </p>
        <p className="text-sm font-medium text-muted-foreground">
          {role}
        </p>
      </div>

      {/* PROFILE STATS: Optional metadata rows (location, local time) */}
      {hasStats && (
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          {location && (
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              <span>{location}</span>
            </div>
          )}
          {timeZone && (
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-primary" />
              <span className="tabular-nums">
                {localTime || "--:--"}
                {relativeOffset && (
                  <span className="text-muted-foreground/50">
                    {" "}
                    · {relativeOffset}
                  </span>
                )}
              </span>
            </div>
          )}
        </div>
      )}

      {/* VISUAL DIVIDER: Subtle separation rule line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* RENDER SOCIAL LINKS: The interactive action links */}
      <SocialLinks />
      
    </div>
  );
}