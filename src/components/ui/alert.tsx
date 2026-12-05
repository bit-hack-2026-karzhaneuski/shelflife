import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./utils";

const alertVariants = cva("glass rounded-2xl px-4 py-3 text-sm", {
  variants: {
    variant: {
      info: "border-[#93c5fd]/30 text-[#dbeafe]",
      success: "border-[#6ee7b7]/35 text-[#a7f3d0]",
      error: "border-red-400/45 text-red-200",
    },
  },
  defaultVariants: { variant: "info" },
});

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof alertVariants> {}

export function Alert({ className, variant, ...props }: AlertProps) {
  return <div className={cn(alertVariants({ variant }), className)} {...props} />;
}
