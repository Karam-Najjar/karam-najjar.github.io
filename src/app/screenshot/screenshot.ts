import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';

/** One picture of an app. A caption is optional; the alt text is not. */
@Component({
  selector: 'app-screenshot',
  imports: [NgOptimizedImage],
  template: `
    <figure>
      <img [ngSrc]="source()" [width]="width()" [height]="height()" [alt]="alt()" [priority]="priority()" />
      @if (caption(); as text) {
        <figcaption>{{ text }}</figcaption>
      }
    </figure>
  `,
  styles: `
    figure { margin: 0; }
    img { display: block; width: 100%; height: auto; border-radius: 10px; box-shadow: 0 0 0 1px rgb(16 32 56 / 12%); }
    figcaption { margin-top: 0.75rem; font-size: 1rem; line-height: 1.5; color: var(--quiet); }
  `,
})
export class Screenshot {
  readonly name = input.required<string>();
  readonly alt = input.required<string>();
  readonly width = input.required<number>();
  readonly height = input.required<number>();
  readonly caption = input<string>();
  readonly priority = input(false);

  protected readonly source = computed(() => `shots/${this.name()}.webp`);
}
