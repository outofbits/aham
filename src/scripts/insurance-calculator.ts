/**
 * insurance-calculator.ts — Live calculation for out-of-network reimbursement.
 */

export function initInsuranceCalculator(): void {
  const feeInput = document.getElementById("calc-session-fee") as HTMLInputElement | null;
  const coverageInput = document.getElementById("calc-coverage-rate") as HTMLInputElement | null;
  const badge = document.getElementById("coverage-percentage-badge") as HTMLSpanElement | null;
  const netCostEl = document.getElementById("net-cost-val") as HTMLSpanElement | null;
  const reimbursedEl = document.getElementById("reimbursed-amount-val") as HTMLElement | null;
  const monthlyEl = document.getElementById("monthly-net-val") as HTMLElement | null;

  if (!feeInput || !coverageInput || !badge || !netCostEl || !reimbursedEl || !monthlyEl) {
    return;
  }

  const recalculate = () => {
    const fee = Math.max(0, parseFloat(feeInput.value) || 0);
    const coveragePercent = parseInt(coverageInput.value, 10) || 60;

    badge.textContent = `${coveragePercent}%`;

    const coverageRate = coveragePercent / 100;
    const reimbursed = Math.round(fee * coverageRate);
    const netPerSession = Math.max(0, Math.round(fee - reimbursed));
    const monthlyNet = netPerSession * 4;

    netCostEl.textContent = `${netPerSession}`;
    reimbursedEl.textContent = `$${reimbursed}`;
    monthlyEl.textContent = `$${monthlyNet}`;
  };

  feeInput.addEventListener("input", recalculate);
  coverageInput.addEventListener("input", recalculate);

  const printBtn = document.getElementById("calc-print-checklist-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      // Ensure details are open when printing
      const details = printBtn.closest("details");
      if (details) details.open = true;
      window.print();
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInsuranceCalculator);
  } else {
    initInsuranceCalculator();
  }
}
