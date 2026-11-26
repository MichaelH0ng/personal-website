import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/** The site's panel surface: near-black with a green edge. Shared so every page's panels match. */
export const cardSurface = "rounded-2xl border border-green-500/30 bg-black/95 backdrop-blur-md";

/** The site's dark glass card. Pass className to adjust padding or add hover effects. */
export default function GlassCard({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        cardSurface,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
