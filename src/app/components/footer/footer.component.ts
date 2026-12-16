import { NgOptimizedImage, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { CONTENT } from '../../data/content';
@Component({ selector: 'app-footer', standalone: true, imports: [NgOptimizedImage, UpperCasePipe], templateUrl: './footer.component.html', styleUrl: './footer.component.scss' })
export class FooterComponent {
  readonly content = CONTENT;
  scrollToTop(event: Event): void {
    event.preventDefault();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    history.pushState(null, '', '#accueil');
  }
}
