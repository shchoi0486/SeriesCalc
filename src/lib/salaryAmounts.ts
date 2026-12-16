const wholeWon = /^-?(?:\d+|\d{1,3}(?:,\d{3})+)$/;
const manWon = /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,4})?$/;
const maxAmount = 999_999_999_999;

export function parseWon(value: string, signed = false): number | null {
  const input = value.trim();
  if (!wholeWon.test(input)) return null;
  const amount = Number(input.replace(/,/g, ''));
  return Math.abs(amount) <= maxAmount && (signed || amount >= 0) ? amount : null;
}

export function convertGrossSalary(value: string, mode: 'annual' | 'monthly') {
  const input = value.trim();
  if (!manWon.test(input)) return null;
  const won = Math.round(Number(input.replace(/,/g, '')) * 10_000);
  if (won > maxAmount) return null;
  return mode === 'annual'
    ? { annual: won, monthly: Math.round(won / 12) }
    : { annual: won * 12, monthly: won };
}

export function reconcilePayslip(gross: number, amounts: readonly number[], reportedNet: number | null) {
  const totalDeductions = amounts.reduce((total, amount) => total + amount, 0);
  const calculatedNet = gross - totalDeductions;
  return {
    totalDeductions,
    calculatedNet,
    difference: reportedNet === null ? null : reportedNet - calculatedNet,
  };
}
