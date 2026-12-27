import React from "react";
import Image from "next/image";
import { Building2, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExperienceCardProps {
  role: string;
  company: string;
  location: string;
  highlights: React.ReactNode[];
  skills: string[];
  logo?: string;
  url?: string;
}

export default function ExperienceCard({
  role,
  company,
  location,
  highlights,
  skills,
  logo,
  url,
}: ExperienceCardProps) {
  return (
    <div className="group relative pr-4">
      {/* Job Header */}
      <div className="mb-4 flex gap-4">
        {/* Company Logo */}
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
          {logo ? (
            <Image
              src={logo}
              alt={`${company} logo`}
              width={64}
              height={64}
              className="h-full w-full object-cover"
            />
          ) : (
            <Building2 className="h-8 w-8 text-muted-foreground" />
          )}
        </div>

        <div>
          <h3 className="text-xl md:text-3xl font-bold text-foreground tracking-tight">
            {role}
          </h3>

          <p className="mt-1">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                {company}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              <span className="font-medium text-primary">{company}</span>
            )}
          </p>

          <p className="mt-1 text-xs md:text-sm font-medium text-muted-foreground">
            {location}
          </p>
        </div>
      </div>

      {/* Bullet Points of Experience Highlights */}
      <ul className="space-y-3 text-muted-foreground text-sm md:text-base leading-relaxed list-none pl-0">
        {highlights.map((bullet, idx) => (
          <li key={idx} className="flex items-start">
            {/* Minimal geometric dot instead of generic bullet */}
            <span className="text-primary mr-3 mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* SKILL TAGS: Technologies and tools used in the role */}
      <div className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <Badge
            key={idx}
            variant="secondary"
            className="px-2.5 py-0.5 text-xs font-medium border border-border/40 hover:border-primary/50 transition-colors duration-200"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}
