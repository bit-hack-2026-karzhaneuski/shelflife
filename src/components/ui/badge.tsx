import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight transition-colors",
  {
    variants: {
      variant: {
        default: "border-white/25 bg-white/14 text-white",
        secondary: "border-white/14 bg-white/[0.06] text-[#d6dce6]",
        outline: "border-white/18 bg-transparent text-[#d6dce6]",
        accent: "chip-dot-accent border-[#93c5fd]/40 bg-[#93c5fd]/14 text-[#dbeafe]",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
