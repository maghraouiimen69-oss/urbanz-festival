import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONTENT, Activity } from '../../data/content';

@Component({ selector: 'app-activites', standalone: true, imports: [NgOptimizedImage], templateUrl: './activites.component.html', styleUrl: './activites.component.scss' })
export class ActivitesComponent {
  readonly content = CONTENT;
  currentSlide = 0;
  get slides() { return this.content.activites.items.find((a) => a.gallery && a.gallery.length > 0)?.gallery ?? []; }
  prevSlide(): void { if (!this.slides.length) return; this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length; }
  nextSlide(): void { if (!this.slides.length) return; this.currentSlide = (this.currentSlide + 1) % this.slides.length; }
  goToSlide(index: number): void { this.currentSlide = index; }
}
