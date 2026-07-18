import { cn } from "@/utils/cn";
import { HTMLAttributes } from "react";

type AlertVariant = "default" | "destructive";

const variantStyles: Record<AlertVariant, string> = {
  default: "border-border bg-muted text-foreground",
  destructive: "border-destructive/50 bg-destructive/10 text-destructive",
};

export function Alert({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: AlertVariant }) {
  return (
    <div
      role="alert"
      className={cn("rounded-lg border px-4 py-3 text-sm", variantStyles[variant], className)}
      {...props}
    />
  );
}
