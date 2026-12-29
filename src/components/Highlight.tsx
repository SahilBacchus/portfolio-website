import React from "react";
import type { IconType } from "react-icons";

interface HighlightProps {
  icon?: IconType;
  children: React.ReactNode;
}

/** Subtly emphasizes key skills, tools, and metrics inside highlight bullets. */
export default function Highlight({ icon: Icon, children }: HighlightProps) {
  return (
    <strong
      className={`font-semibold text-foreground${Icon ? " whitespace-nowrap" : ""}`}
    >
      {Icon && (
        <Icon
          className="inline-block h-3.5 w-3.5 -mt-0.5 mr-1.5 overflow-visible text-primary"
          aria-hidden="true"
        />
      )}
      {children}
    </strong>
  );
}
