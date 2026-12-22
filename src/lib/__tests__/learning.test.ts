import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SCOPE_HTML_KEYS } from "@/components/ScopeFrame";
import { LEARNING_TITLE, learningLines, SERVICE_LEARNING } from "@/lib/learning";
import {
  proposalService,
  renderCapitalProposalHTML,
  renderCFOProposalHTML,
  renderEstrategicoProposalHTML,
  renderProposalHTML,
  renderTributarioProposalHTML,
  TRIBUTARIO_DIAGNOSTICO_KEY,
  type ProposalModel,
} from "@/lib/proposal";

const model = (...keys: string[]): ProposalModel => ({
  client: { name: "Acme" },
  services: keys.map((k) => proposalService(k, k, 5000)),
});

describe("conteúdo educacional", () => {
  it.each([...SCOPE_HTML_KEYS])("%s tem três itens e aparece no escopo publicado", (key) => {
    const learning = SERVICE_LEARNING[key];
    expect(learning.items).toHaveLength(3);
    const path = `public/escopos/${key}.html`;
    expect(existsSync(path)).toBe(true);
    const html = readFileSync(path, "utf-8");
    expect(html).toContain(LEARNING_TITLE);
    for (const item of learning.items) {
      expect(html.replaceAll("&#x27;", "'")).toContain(item.text);
    }
    // Depois do que a O2 faz, antes dos próximos passos.
    expect(html.indexOf(LEARNING_TITLE)).toBeLessThan(html.indexOf('<section id="passos"'));
  });

  it.each([...SCOPE_HTML_KEYS])("%s não tem a seção O que muda e numera de 01 a 03", (key) => {
    const html = readFileSync(`public/escopos/${key}.html`, "utf-8");
    expect(html).not.toContain('id="muda"');
    expect(html).not.toContain("<div>Hoje</div>");
    const numbers = (re: RegExp) => [...html.matchAll(re)].map((m) => m[1]);
    expect(numbers(/<div class="kick mono"><span class="n">(\d\d)</g)).toEqual(["01", "02", "03"]);
    expect(numbers(/<a href="#\w+">(\d\d) /g)).toEqual(["01", "02", "03"]);
  });

  it("não usa travessão", () => {
    expect(JSON.stringify(SERVICE_LEARNING)).not.toMatch(/[—–]/);
  });

  it.each([
    ["cfo", renderCFOProposalHTML],
    ["capital", renderCapitalProposalHTML],
    ["estrategico", renderEstrategicoProposalHTML],
    ["tributario", renderTributarioProposalHTML],
    ["bpo", renderProposalHTML],
    ["assessoria", renderProposalHTML],
    ["coordenador", renderProposalHTML],
    ["turnaround", renderProposalHTML],
  ] as const)("entra uma vez na proposta de %s", (key, render) => {
    const html = render(model(key));
    expect(html.split(LEARNING_TITLE)).toHaveLength(2);
    expect(html).toContain(SERVICE_LEARNING[key].items[0].title);
  });

  it("mostra o bloco de cada serviço num combo", () => {
    const html = renderProposalHTML(model("cfo", "coordenador"));
    expect(html.split(LEARNING_TITLE)).toHaveLength(3);
  });

  it("não promete workshop em quem contrata só o diagnóstico tributário", () => {
    expect(renderTributarioProposalHTML(model("tributario"))).toContain("Workshop com a equipe");
    expect(renderTributarioProposalHTML(model(TRIBUTARIO_DIAGNOSTICO_KEY))).not.toContain(
      "Workshop",
    );
    expect(learningLines(TRIBUTARIO_DIAGNOSTICO_KEY).join(" ")).not.toContain("Workshop");
  });
});
