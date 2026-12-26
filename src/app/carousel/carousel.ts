import { Component, DestroyRef, computed, inject, input, signal } from '@angular/core';

export interface CarouselImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-carousel',
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
})
export class Carousel {
  readonly images = input.required<readonly CarouselImage[]>();
  readonly intervalMs = input(4500);

  private readonly destroyRef = inject(DestroyRef);

  protected readonly index = signal(0);
  protected readonly count = computed(() => this.images().length);

  private timer: ReturnType<typeof setInterval> | null = null;
  private paused = false;

  constructor() {
    this.destroyRef.onDestroy(() => this.stop());
  }

  ngOnInit(): void {
    this.start();
  }

  protected next(): void {
    const count = this.count();
    if (count > 0) {
      this.index.update((i) => (i + 1) % count);
    }
  }

  protected previous(): void {
    const count = this.count();
    if (count > 0) {
      this.index.update((i) => (i - 1 + count) % count);
    }
  }

  protected goTo(i: number): void {
    this.index.set(i);
  }

  protected pause(): void {
    this.paused = true;
    this.stop();
  }

  protected resume(): void {
    this.paused = false;
    this.start();
  }

  private start(): void {
    if (this.timer !== null || this.paused) {
      return;
    }
    if (
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    this.timer = setInterval(() => this.next(), this.intervalMs());
  }

  private stop(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
