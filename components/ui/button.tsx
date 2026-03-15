import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          variant === "default" &&
            "bg-primary text-primary-foreground shadow-soft hover:opacity-95 active:opacity-90",
          variant === "secondary" &&
            "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/70",
          variant === "outline" &&
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground active:bg-accent/80",
          variant === "ghost" && "hover:bg-accent hover:text-accent-foreground",
          size === "default" && "h-11 px-5 py-2",
          size === "sm" && "h-9 rounded-lg px-4",
          size === "lg" && "h-12 rounded-xl px-8 text-base",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
