import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, Download } from "lucide-react";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CurrencyInput } from "@/components/ui/currency-input";
import { formatBRL } from "@/lib/pricing-shared";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Row } from "@/components/calc-row";
import { MobilePriceSummary } from "@/components/MobilePriceSummary";
import { ProductPresentation, SERVICE_DETAILS } from "@/components/ProductPresentation";
import { ProposalActions } from "@/components/ProposalActions";
import { learningLines } from "@/lib/learning";
import { exportCalculatorPDF } from "@/lib/pdf-export";
import { proposalService, renderCapitalProposalHTML, type ProposalModel } from "@/lib/proposal";
import {
  CAPITAL_MONTHLY,
  CAPITAL_MONTHS,
  CAPITAL_SUCCESS_FEE_PCT,
  CAPITAL_SUCCESS_FEE_TEXT,
  capitalContractTotal,
  capitalSuccessFee,
} from "@/lib/capital-pricing";

export const Route = createFileRoute("/calculadora/capital")({
  component: CapitalPage,
});

const INCLUDES = [
  "Checklist de documentos e leitura de crédito da empresa",
  "Endividamento mapeado por instituição",
  "Operação levada a mais de um banco ou fundo",
  "Propostas comparadas e recomendação por escrito",
  "Acompanhamento até a liberação do recurso",
  "Relatório mensal de crédito e comitê mensal",
];

function CapitalPage() {
  const { state } = useDiagnostic();
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [volume, setVolume] = useState(0);
  const [showPrices, setShowPrices] = useState(false);

  useEffect(() => {
    if (monthlyRevenue === 0 && state.monthlyRevenue > 0) setMonthlyRevenue(state.monthlyRevenue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.monthlyRevenue]);

  const total = capitalContractTotal();
  const fee = capitalSuccessFee(volume);

  const buildProposalModel = (): ProposalModel => ({
    client: {
      name: state.companyName || "Cliente",
      monthlyRevenue,
      profile: "O2 Capital · crédito",
    },
    services: [
      proposalService("capital", "O2 Capital", CAPITAL_MONTHLY, {
        notIncluded: SERVICE_DETAILS.capital.notIncluded,
      }),
    ],
  });

  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-8 pb-20 lg:pb-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/servicos"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-2"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Voltar aos Serviços
        </Link>
        <Breadcrumbs items={[{ label: "Serviços", to: "/servicos" }, { label: "O2 Capital" }]} />

        <div className="mb-6">
          <ProductPresentation serviceKey="capital" title="O2 Capital" />
        </div>

        <div className="glass-glow grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="glass rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-semibold">Parâmetros</h2>
            <div className="space-y-2">
              <Label>Faturamento mensal</Label>
              <CurrencyInput value={monthlyRevenue} onValueChange={setMonthlyRevenue} />
              <p className="text-xs text-muted-foreground">
                Entra na proposta como referência de porte.
              </p>
            </div>
            <div className="space-y-2">
              <Label>Volume de crédito pretendido</Label>
              <CurrencyInput value={volume} onValueChange={setVolume} />
              <p className="text-xs text-muted-foreground">
                Só para simular o êxito de {CAPITAL_SUCCESS_FEE_PCT}%. Não entra na proposta.
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-muted-foreground">
              Preço fixo de tabela, sem desconto e sem estruturação.
            </div>
          </section>

          <aside className="glass glass-green rounded-2xl p-6">
            <p className="eyebrow text-[11px] text-primary">Investimento</p>
            {showPrices ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Row label="Mensalidade" value={formatBRL(CAPITAL_MONTHLY)} />
                <Row label="Prazo do contrato" value={`${CAPITAL_MONTHS} meses`} />
                <Row label="Estruturação" value="Não se aplica" />

                <div className="mt-5 rounded-xl bg-primary/15 border border-primary p-5">
                  <p className="text-xs uppercase tracking-wider text-primary">Mensalidade</p>
                  <p className="text-3xl md:text-4xl font-bold text-primary mt-1 tabular-nums">
                    {formatBRL(CAPITAL_MONTHLY)}
                    <span className="text-base font-medium text-muted-foreground">/mês</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {CAPITAL_MONTHS} meses · total de {formatBRL(total)}
                  </p>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-background/40 p-4">
                  <p className="eyebrow text-[11px] text-primary">
                    Success fee · {CAPITAL_SUCCESS_FEE_PCT}%
                  </p>
                  <p className="text-sm mt-1.5 leading-snug">{CAPITAL_SUCCESS_FEE_TEXT}.</p>
                  {volume > 0 && (
                    <p className="text-sm mt-2 text-muted-foreground">
                      Em {formatBRL(volume)} operados:{" "}
                      <b className="text-foreground tabular-nums">{formatBRL(fee)}</b>
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                    Inclui
                  </p>
                  <ul className="space-y-1.5">
                    {INCLUDES.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() =>
                    exportCalculatorPDF({
                      learning: learningLines("capital"),
                      service: "O2 Capital",
                      clientName: state.companyName,
                      monthlyRevenue,
                      rows: [
                        ["Mensalidade", formatBRL(CAPITAL_MONTHLY)],
                        ["Prazo do contrato", `${CAPITAL_MONTHS} meses`],
                        ["Total do contrato", formatBRL(total)],
                        ["Success fee", `${CAPITAL_SUCCESS_FEE_PCT}% sobre o volume bruto operado`],
                      ],
                      finalLabel: "Mensalidade",
                      finalValue: formatBRL(CAPITAL_MONTHLY),
                      scope: SERVICE_DETAILS.capital.deliverables,
                      scopeIntro: SERVICE_DETAILS.capital.what,
                      notIncluded: SERVICE_DETAILS.capital.notIncluded,
                      stages: SERVICE_DETAILS.capital.stages,
                      stagesTitle: `Detalhamento do escopo · O2 Capital (${CAPITAL_MONTHS} meses)`,
                    })
                  }
                  className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Download className="mr-2 h-4 w-4" /> Exportar PDF
                </Button>

                <ProposalActions
                  buildModel={buildProposalModel}
                  renderer={renderCapitalProposalHTML}
                  noClosing
                  description={`Documento em HTML com o design da O2, escopo da O2 Capital, ${CAPITAL_MONTHS} mensalidades de ${formatBRL(CAPITAL_MONTHLY)} e o success fee de ${CAPITAL_SUCCESS_FEE_PCT}%.`}
                />
              </div>
            ) : (
              <div className="mt-4">
                <Row label="Prazo do contrato" value={`${CAPITAL_MONTHS} meses`} />
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                    Inclui
                  </p>
                  <ul className="space-y-1.5">
                    {INCLUDES.map((i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Button
                  onClick={() => setShowPrices(true)}
                  className="w-full mt-5 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Ver investimento
                </Button>
              </div>
            )}
          </aside>
        </div>
      </div>

      <MobilePriceSummary
        label="Mensalidade"
        value={formatBRL(CAPITAL_MONTHLY)}
        visible={showPrices}
        onReveal={() => setShowPrices(true)}
      />
    </div>
  );
}
