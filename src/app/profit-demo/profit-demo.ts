import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Batch, profitOf, takeOldestFirst } from './profit';

const STOCK: readonly Batch[] = [
  { quantity: 4, unitCostUsd: 5.6, rateWhenBought: 118 },
  { quantity: 6, unitCostUsd: 6.1, rateWhenBought: 127 },
];
const PRICE_USD = 7.5;

@Component({
  selector: 'app-profit-demo',
  imports: [DecimalPipe],
  templateUrl: './profit-demo.html',
  styleUrl: './profit-demo.scss',
})
export class ProfitDemo {
  protected readonly stock = STOCK;
  protected readonly price = PRICE_USD;
  protected readonly rate = signal(150);
  protected readonly quantity = signal(6);

  protected readonly profit = computed(() => profitOf(STOCK, this.quantity(), PRICE_USD, this.rate()));
  protected readonly taken = computed(() => takeOldestFirst(STOCK, this.quantity()));
  protected readonly difference = computed(() => Math.round(this.profit().notebookSyp) - Math.round(this.profit().realSyp));
  /** Both bars share one scale, so their lengths can be compared. */
  protected readonly scale = computed(() => Math.max(this.profit().notebookSyp, this.profit().realSyp, 1));

  protected barWidth(value: number): number {
    return Math.max(0, (value / this.scale()) * 100);
  }

  protected numberFrom(event: Event): number {
    return (event.target as HTMLInputElement).valueAsNumber;
  }
}
