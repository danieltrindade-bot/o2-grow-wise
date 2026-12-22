// Proposta da O2 Capital em HTML autocontido, no layout da proposta do CFO.
// Projeto de 4 meses: mensalidade fixa sem desconto, sem estruturação e com
// success fee sobre o volume operado. Sem âncora CLT.

import { SERVICE_DETAILS } from "@/lib/service-scopes";
import {
  CAPITAL_MONTHLY,
  CAPITAL_MONTHS,
  CAPITAL_SUCCESS_FEE_PCT,
  CAPITAL_SUCCESS_FEE_TEXT,
  capitalContractTotal,
} from "@/lib/capital-pricing";
import { deriveProposal, type ProposalComputed, type ProposalModel } from "./model";
import type { RenderOptions } from "./html";
import {
  brl,
  compact,
  esc,
  learningBlock,
  monthYear,
  nextStepsSection,
  REVEAL_SCRIPT,
  STYLES,
} from "./cfo-html";

function heroSection(m: ProposalModel, c: ProposalComputed, opts: RenderOptions): string {
  const name = esc(m.client.name);
  const o2 = opts.logoO2DataUrl
    ? `<img class="logo-o2" src="${opts.logoO2DataUrl}" alt="O2 Inc">`
    : `<span class="o2-text">O2</span>`;
  const cli = m.client.logoDataUrl
    ? `<img class="logo-cli" src="${m.client.logoDataUrl}" alt="${name}">`
    : `<span class="client">${name}</span>`;
  const sub =
    m.subheadline ??
    `A O2 Capital organiza a ${name} para o crédito, leva cada operação a mais de um banco ou fundo e acompanha até o recurso cair na conta. Vence a melhor proposta, não a primeira.`;

  return `<section class="hero">
    <div class="brandline">${o2}<span class="x">×</span>${cli}</div>
    <div class="eyebrow">Proposta · O2 Capital</div>
    <h1>Crédito certo.<span class="accent">No banco certo.</span></h1>
    <p class="hero-sub">${sub}</p>
    <div class="chips">
      <div class="chip">Preparado para <strong>${name}</strong></div>
      <div class="chip">Por <strong>O2 Inc</strong></div>
      <div class="chip">${monthYear(c.date)}</div>
      <div class="chip">Confidencial</div>
    </div>
  </section>`;
}

function startSection(m: ProposalModel): string {
  const revenue = m.client.monthlyRevenue ?? 0;
  const pains = m.pains ?? [];
  if (revenue <= 0 && pains.length === 0) return "";

  const kpis =
    revenue > 0
      ? `<div class="kpis">
      <div class="kpi"><div class="k">Faturamento</div><div class="v money">${compact(revenue)}<small>/mês</small></div><div class="s">referência informada para a proposta</div></div>
      <div class="kpi"><div class="k">Faturamento anual</div><div class="v money">${compact(revenue * 12)}</div><div class="s">porte que o banco usa para dimensionar o limite</div></div>
      <div class="kpi"><div class="k">Parceiros</div><div class="v">52</div><div class="s">bancos e fundos consultados pela O2</div></div>
    </div>`
      : "";

  const painCards = pains.length
    ? `<div class="grid-2">${pains
        .map(
          (p) => `<div class="pain">
        <span class="tag">${esc(p.title)}</span>
        <p>${esc(p.description)}</p>
        ${p.quote ? `<p><q>${esc(p.quote)}</q></p>` : ""}
      </div>`,
        )
        .join("")}</div>`
    : "";

  return `<section class="rv">
    <div class="eyebrow">O ponto de partida</div>
    <h2>Cada ponto de taxa é dinheiro de verdade</h2>
    <p class="lead">Quem aceita a primeira linha que o gerente oferece paga a diferença todo mês, até o fim do contrato. Comparar antes de assinar é a forma mais barata de proteger o caixa.</p>
    ${kpis}
    ${painCards}
  </section>`;
}

function thesisSection(): string {
  const note = SERVICE_DETAILS.capital.notes?.[0]?.text ?? "";
  return `<section class="rv">
    <div class="eyebrow">A tese</div>
    <h2>Crédito não se aceita. Se compara.</h2>
    <div class="thesis-words">
      <div class="word"><span>01</span>Organizar.</div>
      <div class="word"><span>02</span>Comparar.</div>
      <div class="word"><span>03</span>Acompanhar.</div>
    </div>
    <div class="thesis-note">Primeiro <strong>organizar</strong>: documentos, endividamento e a leitura de crédito da empresa, para o banco ver um caso pronto. Depois <strong>comparar</strong>: a operação vai a mais de um banco ou fundo, com prioridade para a que se paga pela própria fonte. E então <strong>acompanhar</strong> prazos e documentos até o recurso cair na conta.</div>
    ${note ? `<div class="thesis-note">${esc(note)}</div>` : ""}
  </section>`;
}

function scopeSection(m: ProposalModel, c: ProposalComputed): string {
  const pillars = (SERVICE_DETAILS.capital.pillars ?? [])
    .map(
      (p, i) => `<div class="pillar">
          <span class="pn">${String(i + 1).padStart(2, "0")}</span>
          <h4>${esc(p.title)}</h4>
          <div class="ps">${esc(p.subtitle)}</div>
          <ul>${p.items.map((it) => `<li>${esc(it.label)}<span>${esc(it.detail)}</span></li>`).join("")}</ul>
        </div>`,
    )
    .join("");

  const total = capitalContractTotal();
  const card = `<div class="phase-card featured">
      <div class="ph-head">
        <div>
          <div class="ph-kicker">Projeto de ${CAPITAL_MONTHS} meses · head de crédito</div>
          <div class="ph-title">O2 Capital</div>
          <p class="ph-desc">Da organização do caso à liberação do recurso, com o mercado consultado em cada operação e uma recomendação por escrito.</p>
        </div>
        <div class="ph-price">
          <span class="label">Investimento</span>
          <span class="val money">${brl(CAPITAL_MONTHLY)}</span><span class="per">/mês</span>
          <span class="cond">${CAPITAL_MONTHS} mensalidades, total de <strong>${brl(total)}</strong> pelo projeto. Sem estruturação cobrada à parte.</span>
          <span class="cond"><strong>+ ${CAPITAL_SUCCESS_FEE_PCT}% de êxito</strong> sobre o volume bruto operado, cobrado só quando a operação sai.</span>
        </div>
      </div>
      <div class="pillars">${pillars}</div>
      ${learningBlock("capital")}
    </div>`;

  return `<section class="rv">
    <div class="eyebrow">O escopo e o investimento</div>
    <h2>Do pedido ao dinheiro na conta</h2>
    <p class="lead">Uma parte fixa que remunera a entrega de todo mês, com ou sem operação fechada, e uma parte variável que só existe quando o crédito é liberado para a ${esc(m.client.name)}.</p>
    ${card}
    <p class="inv-foot">Proposta válida por <strong>${c.validityDays} dias</strong> a partir da emissão. ${CAPITAL_SUCCESS_FEE_TEXT}. A aprovação do crédito, os contratos e as garantias são do banco ou fundo.</p>
  </section>`;
}

export function renderCapitalProposalHTML(model: ProposalModel, opts: RenderOptions = {}): string {
  const c = deriveProposal(model);
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(model.client.name)} × O2 · O2 Capital</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>${STYLES}</style>
</head>
<body>
<div class="wrap">
  ${heroSection(model, c, opts)}
  ${startSection(model)}
  ${thesisSection()}
  ${scopeSection(model, c)}
  ${nextStepsSection("capital")}
  <footer>
    <div class="sig">O2 Inc · Compreender pessoas, oxigenar negócios.</div>
    <div class="row">
      <span>Documento preparado para ${esc(model.client.name)}</span>
      <span>52 bancos e fundos parceiros</span>
      <span>Matriz em Porto Alegre · Operação em conformidade com a LGPD</span>
    </div>
  </footer>
</div>
<script>${REVEAL_SCRIPT}</script>
</body>
</html>`;
}
