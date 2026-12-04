import { cn } from "@/lib/utils";

export interface DiscountOption {
  id: string;
  label: string;
  percent: number;
}

interface DiscountOptionsProps {
  options: DiscountOption[];
  value: string;
  onChange: (id: string) => void;
}

/**
 * Seletor discreto de condição de desconto: só bolinhas, sem texto, para o
 * cliente não ver na tela que existe desconto. A ordem segue `options`
 * (1ª = Força Empresário, 2ª = fechamento na reunião). Clicar no ativo desliga.
 */
export function DiscountOptions({ options, value, onChange }: DiscountOptionsProps) {
  return (
    <div className="flex justify-end gap-2.5 px-3">
      {options
        .filter((o) => o.percent > 0)
        .map((o, i) => {
          const active = value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-label={`Opção ${i + 1}`}
              aria-pressed={active}
              onClick={() => onChange(active ? "none" : o.id)}
              className={cn(
                "h-3.5 w-3.5 rounded-full border transition-colors",
                active
                  ? "border-primary bg-primary"
                  : "border-white/15 bg-transparent hover:border-white/30",
              )}
            />
          );
        })}
    </div>
  );
}
