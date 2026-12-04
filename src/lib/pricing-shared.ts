export type SegmentType = "mesmo" | "correlato" | "diferente" | "muito_diferente";
export type Classification = "padrao" | "complexo";

export function classifySetup(cnpjCount: number, segmentType: SegmentType): Classification {
  if (cnpjCount === 1) return "padrao";
  if (cnpjCount >= 2 && cnpjCount <= 5 && segmentType === "mesmo") return "padrao";
  return "complexo";
}

export function segmentSurcharge(cnpjCount: number, segmentType: SegmentType): number {
  if (segmentType !== "mesmo" && cnpjCount > 1) return (cnpjCount - 1) * 3_000;
  return 0;
}

export interface SetupResult {
  classification: Classification;
  base: number;
  surcharge: number;
  total: number;
}

export interface PricingRow {
  min_revenue: number;
  max_revenue: number | null;
  price_standard: number;
  price_complex: number;
}

export function lookupBaseFromRules(
  rules: PricingRow[],
  monthlyRevenue: number,
  classification: Classification,
  inclusiveMax = false,
): number {
  if (!rules.length) return 0;
  const sorted = [...rules].sort((a, b) => a.min_revenue - b.min_revenue);
  for (const r of sorted) {
    const max = Number(r.max_revenue);
    if (
      r.max_revenue === null ||
      monthlyRevenue < max ||
      (inclusiveMax && monthlyRevenue === max)
    ) {
      return Number(classification === "padrao" ? r.price_standard : r.price_complex);
    }
  }
  const last = sorted[sorted.length - 1];
  return Number(classification === "padrao" ? last.price_standard : last.price_complex);
}

export function calcSetupPriceFromRules(
  rules: PricingRow[],
  monthlyRevenue: number,
  cnpjCount: number,
  segmentType: SegmentType,
  inclusiveMax = false,
): SetupResult {
  const classification = classifySetup(cnpjCount, segmentType);
  const base = lookupBaseFromRules(rules, monthlyRevenue, classification, inclusiveMax);
  const surcharge = segmentSurcharge(cnpjCount, segmentType);
  return { classification, base, surcharge, total: base + surcharge };
}

// ── Coordenador Financeiro ──
// Matriz fixa do Playbook/Escopo (valores são a fonte da verdade; os rótulos
// "+20%/+40%" do material não batem com os números, então não calculamos %).
export type CoordPerfil = "essencial" | "estruturado" | "integrado";
export type CoordNivel = "baixa" | "media" | "alta";

const COORD_SETUP: Record<CoordPerfil, Record<CoordNivel, number>> = {
  essencial: { baixa: 8000, media: 8427, alta: 8854 },
  estruturado: { baixa: 11200, media: 11628, alta: 12055 },
  integrado: { baixa: 14401, media: 14828, alta: 15255 },
};

// Matriz de recorrência (mensalidade) — item 10 "Precificação" do Playbook Coordenador V3.
export const COORD_MENSAL: Record<CoordPerfil, Record<CoordNivel, number>> = {
  essencial: { baixa: 2546.58, media: 3022.58, alta: 3499.58 },
  estruturado: { baixa: 3664.83, media: 4327.42, alta: 4990.0 },
  integrado: { baixa: 5280.08, media: 6240.67, alta: 7202.25 },
};

// Piso da mensalidade (menor faixa da tabela: Essencial · Baixa).
export const COORD_MENSAL_MINIMUM = 2546.58;

// Piso do setup do Coordenador, mesmo com desconto.
export const COORD_SETUP_MINIMUM = 8000;

// Complexidade operacional derivada de multi-CNPJ + volume (faturamento mensal),
// conforme nota do item 10 ("ajustes por multi-CNPJ, volume, nº de sistemas").
export function coordComplexidade(
  cnpjCount: number,
  monthlyRevenue: number,
): { nivel: CoordNivel; points: number; reasons: string[] } {
  let points = 0;
  const reasons: string[] = [];

  if (cnpjCount >= 3) {
    points += 2;
    reasons.push(`${cnpjCount} CNPJs`);
  } else if (cnpjCount === 2) {
    points += 1;
    reasons.push("2 CNPJs");
  }

  if (monthlyRevenue >= 1_500_000) {
    points += 2;
    reasons.push("faturamento ≥ R$ 1,5M/mês");
  } else if (monthlyRevenue >= 500_000) {
    points += 1;
    reasons.push("faturamento R$ 500k–1,5M/mês");
  }

  const nivel: CoordNivel = points >= 3 ? "alta" : points === 2 ? "media" : "baixa";
  return { nivel, points, reasons };
}

export const COORD_NIVEL_LABEL: Record<CoordNivel, string> = {
  baixa: "Baixa (padrão)",
  media: "Média",
  alta: "Alta",
};

// Perfil derivado de nº de funcionários + nº de CNPJs (pega o maior tier quando divergem).
// Essencial: ≤3 func. e 1 CNPJ · Estruturado: 4-8 func. ou 2 CNPJs · Integrado: 9+ func. ou multi-CNPJ.
export function perfilFromInputs(employees: number, cnpjCount: number): CoordPerfil {
  const colabTier = employees <= 3 ? 1 : employees <= 8 ? 2 : 3;
  const cnpjTier = cnpjCount <= 1 ? 1 : cnpjCount === 2 ? 2 : 3;
  const tier = Math.max(colabTier, cnpjTier);
  return tier === 1 ? "essencial" : tier === 2 ? "estruturado" : "integrado";
}

export interface CoordResult {
  perfil: CoordPerfil;
  nivel: CoordNivel;
  setup: number;
  mensal: number;
}

export function calcCoordenadorPrice(perfil: CoordPerfil, nivel: CoordNivel): CoordResult {
  return { perfil, nivel, setup: COORD_SETUP[perfil][nivel], mensal: COORD_MENSAL[perfil][nivel] };
}

export { formatBRL } from "./format";

export const cents = (v: number) => Math.round(v * 100) / 100;

/** Setup parcel + monthly fee, rounded to cents so the shown parts always add up. */
export function firstYearMonthly(setupParcel: number, monthly: number): number {
  return cents(cents(setupParcel) + cents(monthly));
}
