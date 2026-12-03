// O2 Capital (área de crédito): projeto de 4 meses com mensalidade fixa, sem
// desconto e sem estruturação, mais success fee sobre o volume operado.

export const CAPITAL_MONTHLY = 2500;
export const CAPITAL_MONTHS = 4;
export const CAPITAL_SUCCESS_FEE_PCT = 2;

export const CAPITAL_SUCCESS_FEE_TEXT = `Success fee de ${CAPITAL_SUCCESS_FEE_PCT}% sobre o volume bruto operado, cobrado só quando a operação é liberada pelo banco ou fundo`;

export function capitalContractTotal(): number {
  return CAPITAL_MONTHLY * CAPITAL_MONTHS;
}

/** Success fee estimado para um volume de crédito (R$). Volume negativo conta como zero. */
export function capitalSuccessFee(volume: number): number {
  return Math.max(0, volume) * (CAPITAL_SUCCESS_FEE_PCT / 100);
}
