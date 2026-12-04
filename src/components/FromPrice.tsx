import { formatBRL } from "@/lib/format";
import { cn } from "@/lib/utils";

/** "de R$ X por" acima do preço final, só quando há desconto. */
export function FromPrice({
  full,
  final,
  prefix = "",
  suffix = "",
  className,
}: {
  full: number;
  final: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  if (full - final < 0.005) return null;
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      de{" "}
      <s className="tabular-nums">
        {prefix}
        {formatBRL(full)}
        {suffix}
      </s>{" "}
      por
    </p>
  );
}
