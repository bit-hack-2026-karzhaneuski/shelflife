import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-45 cursor-pointer active:translate-y-0",
  {
    variants: {
      variant: {
        default: "btn-chrome",
        secondary:
          "glass text-foreground hover:bg-white/10 hover:border-white/30 hover:-translate-y-px",
        outline:
          "glass text-foreground hover:bg-white/10 hover:border-white/30 hover:-translate-y-px",
        ghost: "text-[#d6dce6] hover:bg-white/10 hover:text-white",
        destructive:
          "border border-red-400/50 bg-red-500/20 text-red-100 hover:bg-red-500/30 hover:border-red-400/70",
      },
      size: {
        default: "h-10 px-4.5 py-2",
        sm: "h-9 px-3.5 text-xs",
        lg: "h-11 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
