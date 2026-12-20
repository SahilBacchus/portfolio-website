"use client";

import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Moon, Sun } from 'lucide-react';
import { getPosition } from 'suncalc';
import Avatar from './Avatar';
import SocialLinks from './SocialLinks';
import DarkVeil from './DarkVeil';

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface ProfileCardProps {
  avatarSrc: string;
  title: string;
  role: string;
  location?: string;
  timeZone?: string;
  coordinates?: Coordinates;
  className?: string;
}

export default function ProfileCard({
  avatarSrc,
  title,
  role,
  location,
  timeZone,
  coordinates,
  className = "",
}: ProfileCardProps): React.JSX.Element {
  const [localTime, setLocalTime] = useState<string>("");
  const [isDaytime, setIsDaytime] = useState<boolean | null>(null);

  const latitude = coordinates?.latitude;
  const longitude = coordinates?.longitude;

  // Keep local time updated on the client to avoid SSR hydration mismatches
  useEffect(() => {
    if (!timeZone) return;

    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    });

    const updateTime = () => {
      const now = new Date();
      setLocalTime(formatter.format(now));
      if (latitude !== undefined && longitude !== undefined) {
        setIsDaytime(
          getPosition(now, latitude, longitude).altitude > 0 // Sun is above the horizon aka daytime
        );
      } else {
        // If no coordinates we do simple 6 am to 6 pm is daytime
        const hourFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "numeric",
          hour12: false,
        });
        const hour = Number(hourFormatter.format(now)) % 24;
        setIsDaytime(hour >= 6 && hour < 18);
      }
    };
    updateTime();

    const interval = setInterval(updateTime, 30_000);
    return () => clearInterval(interval);
  }, [timeZone, latitude, longitude]);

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
      {(location || timeZone) && (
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
              <span className="tabular-nums">{localTime || "--:--"}</span>
              {isDaytime !== null &&
                (isDaytime ? (
                  <Sun
                    className="h-3.5 w-3.5 shrink-0 text-amber-300/60"
                    aria-label="Daytime"
                  />
                ) : (
                  <Moon
                    className="h-3.5 w-3.5 shrink-0 text-sky-300/60"
                    aria-label="Nighttime"
                  />
                ))}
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