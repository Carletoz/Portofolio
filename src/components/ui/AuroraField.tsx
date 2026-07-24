import { cn } from "../../lib/cn";

export interface AuroraFieldProps {
  intensity?: "full" | "dim"; // dim -> opacity-40
  className?: string;
}

export default function AuroraField({ intensity = "full", className }: AuroraFieldProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        intensity === "dim" && "opacity-40",
        className,
      )}
    >
      <div
        className="absolute -top-1/4 -right-1/4 h-[65vmax] w-[65vmax] rounded-full
                    animate-aurora-a will-change-transform
                    [background:radial-gradient(circle_at_center,rgb(0_240_255/0.18)_0%,transparent_62%)]"
      />
      <div
        className="absolute -bottom-1/3 -left-1/4 h-[70vmax] w-[70vmax] rounded-full
                    animate-aurora-b will-change-transform
                    [background:radial-gradient(circle_at_center,rgb(124_58_237/0.20)_0%,transparent_62%)]"
      />
      <div
        className="absolute left-1/3 top-1/4 h-[45vmax] w-[45vmax] rounded-full
                    animate-aurora-c will-change-transform
                    [background:radial-gradient(circle_at_center,rgb(139_92_246/0.12)_0%,transparent_65%)]"
      />
    </div>
  );
}
