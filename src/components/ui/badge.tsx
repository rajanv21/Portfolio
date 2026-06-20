import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary/15 text-primary hover:bg-primary/25",
        secondary:
          "border-white/[0.08] bg-white/[0.04] text-foreground/80 hover:bg-white/[0.08] hover:border-white/[0.12]",
        destructive:
          "border-transparent bg-destructive/15 text-destructive",
        outline:
          "border-white/10 bg-transparent text-muted-foreground hover:border-primary/30 hover:text-foreground",
        glass:
          "border-white/10 bg-white/[0.04] backdrop-blur-sm text-foreground/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
