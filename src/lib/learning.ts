// Conteúdo educacional incluído em cada serviço. O texto vive em learning.json
// porque scripts/build-escopos-v2.py lê o mesmo arquivo para montar os escopos.
//
// Só entra aqui o que já faz parte da entrega do serviço (escopo ou Manual do
// Cliente do CFO as a Service). Não prometer curso, aula ou material novo.

import data from "./learning.json";

export interface LearningItem {
  when: string;
  title: string;
  text: string;
}

export interface ServiceLearning {
  /** Uma linha, para o card da página de serviços. */
  card: string;
  items: LearningItem[];
}

export const LEARNING_TITLE = data.title;
export const LEARNING_TAG = data.tag;
export const SERVICE_LEARNING: Record<string, ServiceLearning> = data.services;

/** Linhas do PDF: "Todo mês: Um tema a fundo no comitê". */
export function learningLines(key: string): string[] {
  return (SERVICE_LEARNING[key]?.items ?? []).map((i) => `${i.when}: ${i.title}`);
}
