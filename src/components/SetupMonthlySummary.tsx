import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { useCountUp } from "@/components/calc-ui";
import { FromPrice } from "@/components/FromPrice";
import { formatBRL } from "@/lib/format";
import { cents, firstYearMonthly } from "@/lib/pricing-shared";
import { cn } from "@/lib/utils";

interface Props {
  serviceName: string;
  setupParcel: number;
  monthly: number;
  installments?: number;
  /** Valores sem desconto, para mostrar "de X por Y". */
  setupParcelFull?: number;
  monthlyFull?: number;
}

export function SetupMonthlySummary({
  serviceName,
  setupParcel,
  monthly,
  installments = 12,
  setupParcelFull = setupParcel,
  monthlyFull = monthly,
}: Props) {
  const total = firstYearMonthly(setupParcel, monthly);
  const totalFull = firstYearMonthly(setupParcelFull, monthlyFull);
  const animatedSetup = useCountUp(cents(setupParcel));
  const animatedMonthly = useCountUp(cents(monthly));
  const animatedTotal = useCountUp(total);

  return (
    <div className="rounded-xl border border-primary/40 bg-primary/10 p-5">
      <Line
        label={`Setup ${installments}x no cartão`}
        value={animatedSetup}
        target={cents(setupParcel)}
        full={cents(setupParcelFull)}
      />
      <Line
        label={`Mensalidade ${serviceName}`}
        value={animatedMonthly}
        target={cents(monthly)}
        full={cents(monthlyFull)}
        className="mt-4"
      />

      <div className="mt-4 border-t border-primary/30 pt-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-primary">
          Total mensal no 1º ano
        </p>
        <FromPrice full={totalFull} final={total} suffix="/mês" className="mt-1" />
        <p className="text-3xl md:text-4xl font-bold text-primary mt-1 tabular-nums">
          {formatBRL(animatedTotal)}
          <span className="text-sm font-normal text-primary/70">/mês</span>
        </p>
        <p className="text-xs text-primary/70 mt-1">Setup + mensalidade</p>
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        A partir do {installments + 1}º mês, só a mensalidade: {formatBRL(cents(monthly))}
      </p>
    </div>
  );
}

function Line({
  label,
  value,
  target,
  full,
  className,
}: {
  label: string;
  value: number;
  target: number;
  full: number;
  className?: string;
}) {
  const discounted = full - target > 0.005;
  return (
    <div className={cn("flex items-end justify-between gap-3", className)}>
      <span className="text-base text-muted-foreground pb-0.5">{label}</span>
      <span className="shrink-0 text-right">
        {discounted && (
          <s className="block text-xs text-muted-foreground tabular-nums">{formatBRL(full)}</s>
        )}
        <span className="whitespace-nowrap text-2xl md:text-[26px] font-semibold tabular-nums">
          {formatBRL(value)}
          <span className="text-sm font-normal text-muted-foreground">/mês</span>
        </span>
      </span>
    </div>
  );
}

export function PriceBreakdown({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-background/30">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-sm text-muted-foreground hover:text-foreground"
      >
        Como chegamos nesse valor
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}
