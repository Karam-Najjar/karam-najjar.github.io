/** Stock bought at one price, on a day with one exchange rate. */
export interface Batch {
  readonly quantity: number;
  readonly unitCostUsd: number;
  readonly rateWhenBought: number;
}

export interface Profit {
  /** Pounds received minus the pounds paid back then: what a paper notebook shows. */
  readonly notebookSyp: number;
  /** What the sale really earned, counted in dollars and shown at today's rate. */
  readonly realSyp: number;
  readonly realUsd: number;
}

/** Takes the oldest stock first (FIFO), so every bottle keeps the cost it was bought at. */
export function takeOldestFirst(batches: readonly Batch[], quantity: number): Batch[] {
  const taken: Batch[] = [];
  let missing = quantity;
  for (const batch of batches) {
    const used = Math.min(batch.quantity, missing);
    if (used > 0) taken.push({ ...batch, quantity: used });
    missing -= used;
  }
  if (missing > 0) throw new Error('Not enough stock.');
  return taken;
}

export function profitOf(batches: readonly Batch[], quantity: number, unitPriceUsd: number, rateToday: number): Profit {
  const used = takeOldestFirst(batches, quantity);
  const costUsd = used.reduce((sum, b) => sum + b.quantity * b.unitCostUsd, 0);
  const paidSyp = used.reduce((sum, b) => sum + b.quantity * b.unitCostUsd * b.rateWhenBought, 0);
  const salesUsd = quantity * unitPriceUsd;
  const realUsd = salesUsd - costUsd;
  return { notebookSyp: salesUsd * rateToday - paidSyp, realSyp: realUsd * rateToday, realUsd };
}
