// app/components/ui/Badge.tsx
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={
        "inline-flex items-center justify-center px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full " +
        (className ?? "")
      }
    >
      {children}
    </span>
  );
}
