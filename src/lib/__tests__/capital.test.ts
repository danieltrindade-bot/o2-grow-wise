import { describe, expect, it } from "vitest";
import {
  CAPITAL_MONTHLY,
  CAPITAL_MONTHS,
  capitalContractTotal,
  capitalSuccessFee,
} from "@/lib/capital-pricing";
import { proposalService, renderCapitalProposalHTML } from "@/lib/proposal";

describe("O2 Capital pricing", () => {
  it("charges 4 months of R$ 2.500 with no discount", () => {
    expect(CAPITAL_MONTHLY).toBe(2500);
    expect(CAPITAL_MONTHS).toBe(4);
    expect(capitalContractTotal()).toBe(10000);
  });

  it("computes the 2% success fee on gross volume", () => {
    expect(capitalSuccessFee(1_000_000)).toBe(20000);
    expect(capitalSuccessFee(-5)).toBe(0);
  });
});

describe("renderCapitalProposalHTML", () => {
  const html = renderCapitalProposalHTML({
    client: { name: "Acme <Ltda>", monthlyRevenue: 500_000 },
    services: [proposalService("capital", "O2 Capital", CAPITAL_MONTHLY)],
  });

  it("shows the monthly fee, the total and the success fee", () => {
    expect(html).toContain("4 mensalidades");
    expect(html).toMatch(/R\$\s?10\.000/);
    expect(html).toContain("2% de êxito");
  });

  it("escapes the client name", () => {
    expect(html).toContain("Acme &lt;Ltda&gt;");
    expect(html).not.toContain("Acme <Ltda>");
  });

  it("never shows a closing discount", () => {
    expect(html).not.toContain("Condição de fechamento");
  });
});
