import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { useDiagnostic } from "@/context/DiagnosticContext";
import { LEARNING_TITLE, SERVICE_LEARNING } from "@/lib/learning";
import { getRecommendation, type Recommendation } from "@/lib/results-logic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/servicos")({
  component: ServicosPage,
});

type CalcRoute =
  | "/calculadora/bpo"
  | "/calculadora/cfo"
  | "/calculadora/oxy"
  | "/calculadora/assessoria"
  | "/calculadora/coordenador"
  | "/calculadora/tributario"
  | "/calculadora/turnaround"
  | "/calculadora/estrategico"
  | "/calculadora/valuation"
  | "/calculadora/capital";

interface ServiceCard {
  /** Nome exato usado pela recomendação do diagnóstico. */
  name: string;
  promise: string;
  detail: string;
  who: string;
  chips: string[];
  to: CalcRoute;
  featured?: boolean;
}

interface Moment {
  tag: string;
  title: [string, string];
  quote: string;
  services: ServiceCard[];
}

const PROOF = [
  { value: "+2.000", label: "empresas atendidas" },
  { value: "10", label: "escritórios no Brasil" },
  { value: "52", label: "parceiros financeiros para crédito" },
  { value: "G4", label: "parceria em gestão financeira" },
];

const METHOD = [
  {
    title: "Sair do escuro",
    text: "A gente confere a origem dos seus números e mostra quanto a empresa realmente ganha e onde perde.",
    tag: "Estruturação financeira",
  },
  {
    title: "Rotina que roda",
    text: "Execução, processo ou decisão: cada serviço assume a parte que hoje depende só de você.",
    tag: "Serviço recorrente",
  },
  {
    title: "Resultado no caixa",
    text: "Margem, dívida, preço, crédito. É aqui que a análise vira dinheiro, cobrada mês a mês.",
    tag: "Comitê e plano de ação",
  },
];

const MOMENTS: Moment[] = [
  {
    tag: "Momento 01",
    title: ["A rotina", "não roda"],
    quote: "Conta paga atrasada, conciliação acumulada e tudo depende de uma pessoa.",
    services: [
      {
        name: "BPO Financeiro",
        promise: "O financeiro feito por nós, todo dia",
        detail: "Pagar, receber, conciliar e fechar o mês sem você contratar ninguém.",
        who: "Para quem quer tirar a operação de dentro de casa. Nenhum pagamento sai sem a sua aprovação.",
        chips: ["Execução diária", "Fechamento até dia 10", "Implantação em 30 dias"],
        to: "/calculadora/bpo",
      },
      {
        name: "Coordenador as a Service",
        promise: "Seu time executa. A gente garante que execute certo",
        detail: "Processo padronizado, dono para cada tarefa e uma nota de maturidade todo mês.",
        who: "Para quem já tem time financeiro, mas a rotina para quando alguém falta.",
        chips: ["Ritual semanal", "Maturidade 0 a 100%"],
        to: "/calculadora/coordenador",
      },
    ],
  },
  {
    tag: "Momento 02",
    title: ["Tenho número,", "não sei decidir"],
    quote: "Faturo bem, mas não sei se tenho lucro, e decido sozinho, no feeling.",
    services: [
      {
        name: "CFO as a Service",
        promise: "Um diretor financeiro sênior na sua rotina",
        detail: "Decisão toda semana, com DRE, caixa projetado e ponto de equilíbrio na mesa.",
        who: "Para quem cresceu rápido e precisa de alguém experiente para decidir junto.",
        chips: ["Reunião semanal", "Resposta no mesmo dia", "Comitê mensal"],
        to: "/calculadora/cfo",
        featured: true,
      },
      {
        name: "Assessoria Estratégica",
        promise: "Cabeça de CFO, no ritmo quinzenal",
        detail:
          "As mesmas três frentes do CFO: condução, clareza nos números e resultado no caixa.",
        who: "Para quem precisa de direção estratégica, mas não de alguém toda semana.",
        chips: ["Reunião quinzenal", "Resposta em 24h úteis"],
        to: "/calculadora/assessoria",
      },
      {
        name: "Oxy + Gênio",
        promise: "Todo o financeiro num painel, com IA de olho",
        detail: "Seus dados do ERP em tempo real e um agente que avisa quando algo sai do normal.",
        who: "Para quem tem o dado espalhado em planilha e quer ver tudo num lugar.",
        chips: ["Conecta ao seu ERP", "Alertas de anomalia"],
        to: "/calculadora/oxy",
      },
    ],
  },
  {
    tag: "Momento 03",
    title: ["Preciso de uma", "resposta específica"],
    quote:
      "Quero saber onde a empresa trava, quanto ela vale, quanto a reforma vai me custar ou qual crédito é o certo.",
    services: [
      {
        name: "Diagnóstico Estratégico",
        promise: "Onde a empresa trava e quanto isso custa",
        detail:
          "10 áreas avaliadas, do financeiro às pessoas, com plano de ação e simulação de resultado.",
        who: "Para quem precisa decidir o próximo passo com base num retrato completo.",
        chips: ["10 áreas", "Plano priorizado"],
        to: "/calculadora/estrategico",
      },
      {
        name: "Diagnóstico Tributário",
        promise: "Quanto a Reforma leva da sua margem",
        detail:
          "Impacto de CBS/IBS e do split payment simulado antes de acontecer, com plano de transição.",
        who: "Para quem quer ajustar preço, cadastro e contrato antes da virada.",
        chips: ["Simulação de margem", "Split payment"],
        to: "/calculadora/tributario",
      },
      {
        name: "Valuation",
        promise: "Quanto vale a sua empresa, em laudo técnico",
        detail: "DCF e múltiplos para vender, captar, receber um sócio ou planejar a sucessão.",
        who: "Para quem vai negociar a empresa e não quer chegar com um número no chute.",
        chips: ["DCF + múltiplos", "Até 60 dias"],
        to: "/calculadora/valuation",
      },
      {
        name: "O2 Capital",
        promise: "Crédito certo, no banco certo",
        detail:
          "A operação vai a mais de um banco ou fundo e vence a melhor proposta, não a primeira.",
        who: "Para quem precisa de capital de giro, antecipação ou financiamento e não quer aceitar a taxa do gerente.",
        chips: ["52 bancos e fundos", "Até a liberação", "4 meses"],
        to: "/calculadora/capital",
      },
    ],
  },
  {
    tag: "Momento 04",
    title: ["A empresa está", "no limite"],
    quote: "A dívida cresce mais rápido que o caixa, e o banco já não ajuda.",
    services: [
      {
        name: "Turnaround",
        promise: "Dívida do tamanho que o caixa aguenta",
        detail: "Renegociação de passivos, crédito certo e controladoria para recompor o caixa.",
        who: "Para quem precisa recuperar o equilíbrio com uma equipe sênior dedicada.",
        chips: ["Partner + CFO + analista", "12 meses"],
        to: "/calculadora/turnaround",
      },
    ],
  },
];

const COMPARE: { label: string; values: [string, string, string] }[] = [
  {
    label: "O que resolve",
    values: ["A rotina que não roda", "A direção estratégica", "A decisão do dia a dia"],
  },
  { label: "Quem executa", values: ["A O2", "O seu time", "O seu time, com analista O2"] },
  { label: "Ritmo de decisão", values: ["Ritual semanal da rotina", "Quinzenal", "Semanal"] },
  { label: "Resposta", values: ["Rotina diária", "Até 24h úteis", "No mesmo dia"] },
  {
    label: "Combina com",
    values: ["CFO ou Assessoria", "BPO ou Coordenador", "BPO ou Coordenador"],
  },
];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow flex items-center gap-4 text-primary">
      <span className="h-[1.5px] w-[30px] bg-primary" />
      {children}
    </div>
  );
}

function Title({
  lines,
  className,
  as: Tag = "h2",
}: {
  lines: [string, string];
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    // line-height inline: o tailwind-merge descarta leading-* quando vem um text-[tamanho] depois
    <Tag
      className={cn("font-display font-extrabold uppercase text-balance", className)}
      style={{ lineHeight: 0.92 }}
    >
      {lines[0]}
      <br />
      <span className="text-primary">{lines[1]}</span>
    </Tag>
  );
}

function ServiceCardView({ s, badge }: { s: ServiceCard; badge?: "primary" | "complementary" }) {
  const highlighted = s.featured || badge === "primary";
  const learning = SERVICE_LEARNING[s.to.replace("/calculadora/", "")];
  return (
    <Link
      to={s.to}
      className={cn(
        "glass group flex min-h-[286px] flex-col rounded-2xl p-[26px] pb-[22px] transition-[transform,border-color] duration-200 hover:-translate-y-[3px]",
        highlighted ? "glass-green" : "hover:border-primary/50",
      )}
    >
      {badge === "primary" ? (
        <span className="eyebrow mb-3 inline-flex items-center gap-1.5 self-start rounded-full bg-primary px-2.5 py-1 text-[10.5px] tracking-[0.2em] text-primary-foreground">
          <Sparkles className="h-3 w-3" /> Recomendado para você
        </span>
      ) : badge === "complementary" ? (
        <span className="eyebrow mb-3 self-start rounded-full border border-primary/40 px-2.5 py-1 text-[10.5px] tracking-[0.2em] text-primary">
          Complementar
        </span>
      ) : s.featured ? (
        <span className="eyebrow mb-3 self-start rounded-full bg-primary px-2.5 py-1 text-[10.5px] tracking-[0.2em] text-primary-foreground">
          Mais contratado
        </span>
      ) : null}
      <span className="eyebrow text-[12px] text-primary">{s.name}</span>
      <h4 className="mt-2.5 font-display text-[30px] font-bold uppercase leading-none">
        {s.promise}
      </h4>
      <p className="mt-3 text-[17px] font-semibold leading-[1.38]">{s.detail}</p>
      <p className="mt-2.5 text-[14.5px] leading-[1.45] text-muted-foreground">{s.who}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {s.chips.map((c) => (
          <span
            key={c}
            className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#cfcfcf]"
          >
            {c}
          </span>
        ))}
      </div>
      {learning && (
        <p className="mt-4 flex items-start gap-2 text-[13.5px] leading-[1.4] text-foreground">
          <GraduationCap className="mt-px h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span>
            <b className="font-semibold text-primary">Conhecimento incluído: </b>
            {learning.card}
          </span>
        </p>
      )}
      <div className="flex-1" />
      <div className="mt-[18px] flex items-center justify-between border-t border-white/10 pt-[18px] text-sm font-semibold">
        Ver escopo
        <ArrowRight className="h-[18px] w-[18px] text-primary transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

function ServicosPage() {
  const { state } = useDiagnostic();
  const hasDiagnostic =
    state.companyName.trim().length > 0 && Object.keys(state.answers).length > 0;
  const rec: Recommendation | null = hasDiagnostic
    ? getRecommendation(state.overallScore, state.answers)
    : null;

  const badgeFor = (s: ServiceCard): "primary" | "complementary" | undefined =>
    rec?.service === s.name
      ? "primary"
      : rec?.complementary?.service === s.name
        ? "complementary"
        : undefined;

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <section className="glass-glow px-4 pb-14 pt-16 md:pt-20">
        <div className="mx-auto max-w-[1240px] md:px-6">
          <Kicker>Serviços</Kicker>
          <Title
            as="h1"
            lines={["Onde o seu financeiro", "precisa de ajuda?"]}
            className="mt-5 text-[clamp(44px,7.4vw,92px)] leading-[0.9]"
          />
          <p className="mt-6 max-w-[760px] text-[clamp(17px,2vw,21px)] leading-[1.5] text-muted-foreground">
            Cada empresa chega num momento diferente. Escolha pelo{" "}
            <b className="font-semibold text-foreground">problema que você quer resolver</b>. A
            gente mostra o que entra, quem faz e o que você passa a ter.
          </p>
          {hasDiagnostic && rec && (
            <p className="mt-4 text-sm text-primary">
              Pelo diagnóstico de {state.companyName}, o ponto de partida é {rec.service}.
            </p>
          )}
          <div className="glass mt-11 grid grid-cols-2 overflow-hidden rounded-2xl md:grid-cols-4">
            {PROOF.map((p, i) => (
              <div
                key={p.label}
                className={cn(
                  "px-6 py-[22px]",
                  i % 2 === 0 && "border-r border-white/10",
                  i < 2 && "border-b border-white/10 md:border-b-0",
                  i === 1 && "md:border-r",
                )}
              >
                <b className="block font-display text-[42px] font-bold leading-none">{p.value}</b>
                <span className="mt-1.5 block text-sm text-muted-foreground">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 px-4 py-14">
        <div className="mx-auto max-w-[1240px] md:px-6">
          <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-10">
            <div>
              <Kicker>Como a O2 trabalha</Kicker>
              <Title
                lines={["Qualquer serviço", "começa pelo dado certo"]}
                className="mt-3.5 text-[clamp(38px,5vw,58px)]"
              />
            </div>
            <p className="max-w-[430px] text-[17px] leading-[1.5] text-muted-foreground">
              Sem número confiável, toda decisão vira palpite. Por isso todo projeto segue o mesmo
              caminho.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {METHOD.map((m, i) => (
              <div
                key={m.title}
                className="relative rounded-2xl border border-white/5 bg-card p-7 pt-8"
              >
                <span className="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-primary" />
                <span className="eyebrow text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2.5 font-display text-[32px] font-bold uppercase leading-none">
                  {m.title}
                </h3>
                <p className="mt-2.5 text-base leading-[1.5] text-muted-foreground">{m.text}</p>
                <em className="mt-4 inline-block rounded-full border border-primary/30 px-2.5 py-1 text-xs not-italic text-primary">
                  {m.tag}
                </em>
              </div>
            ))}
          </div>
          <div className="glass glass-green mt-5 flex flex-col gap-4 rounded-2xl p-7 md:flex-row md:items-center md:gap-7">
            <GraduationCap className="h-9 w-9 shrink-0 text-primary" aria-hidden />
            <h3 className="font-display text-[32px] font-bold uppercase leading-none md:max-w-[330px]">
              {LEARNING_TITLE}
            </h3>
            <p className="text-base leading-[1.5] text-muted-foreground">
              Em todo serviço, a O2 resolve e explica.{" "}
              <b className="font-semibold text-foreground">
                Treinamento, material ou leitura guiada dos seus números
              </b>{" "}
              já fazem parte do escopo, para você decidir melhor e depender menos de uma pessoa só.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/5 px-4 py-14">
        <div className="mx-auto max-w-[1240px] md:px-6">
          <div className="mb-4 flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-10">
            <div>
              <Kicker>Escolha pelo momento</Kicker>
              <Title
                lines={["Qual dessas frases", "é a sua empresa hoje?"]}
                className="mt-3.5 text-[clamp(38px,5vw,58px)]"
              />
            </div>
            <p className="max-w-[430px] text-[17px] leading-[1.5] text-muted-foreground">
              Os serviços se combinam. O mais comum é começar pela rotina ou pela decisão, e
              evoluir.
            </p>
          </div>

          {MOMENTS.map((m, idx) => (
            <div
              key={m.tag}
              className={cn(
                "glass-glow grid grid-cols-1 gap-9 py-9 lg:grid-cols-[300px_1fr]",
                idx > 0 && "border-t border-white/5",
                idx % 2 === 1 && "[&::before]:left-auto [&::before]:right-[-200px]",
              )}
            >
              <div>
                <span className="eyebrow text-[11px] text-[#777]">{m.tag}</span>
                <Title as="h3" lines={m.title} className="mt-2.5 text-[38px] leading-[0.95]" />
                <p className="mt-3.5 text-[15.5px] italic leading-[1.5] text-foreground">
                  “{m.quote}”
                </p>
              </div>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-4">
                {m.services.map((s) => (
                  <ServiceCardView key={s.name} s={s} badge={badgeFor(s)} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/5 px-4 py-14">
        <div className="mx-auto max-w-[1240px] md:px-6">
          <div className="mb-9 flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-10">
            <div>
              <Kicker>CFO, Assessoria ou BPO?</Kicker>
              <Title
                lines={["A dúvida mais comum,", "em uma tabela"]}
                className="mt-3.5 text-[clamp(38px,5vw,58px)]"
              />
            </div>
            <p className="max-w-[430px] text-[17px] leading-[1.5] text-muted-foreground">
              A diferença está em quem executa e com que frequência a decisão acontece.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[640px] border-separate border-spacing-0">
              <thead>
                <tr>
                  {["", "BPO Financeiro", "Assessoria Estratégica", "CFO as a Service"].map((h) => (
                    <th
                      key={h}
                      className={cn(
                        "eyebrow border-b border-white/5 bg-[#0e0e0e] px-5 py-4 text-left text-[11px] font-medium tracking-[0.24em] text-muted-foreground",
                        h === "CFO as a Service" && "text-primary",
                      )}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) => (
                  <tr key={row.label}>
                    <td
                      className={cn(
                        "px-5 py-4 text-[15px] text-muted-foreground",
                        i < COMPARE.length - 1 && "border-b border-white/5",
                      )}
                    >
                      {row.label}
                    </td>
                    {row.values.map((v, j) => (
                      <td
                        key={j}
                        className={cn(
                          "px-5 py-4 text-[15px]",
                          i < COMPARE.length - 1 && "border-b border-white/5",
                          j === 2 && "bg-primary/[0.05] font-semibold",
                        )}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
