import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONTENT } from '../../data/content';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly content = CONTENT;
  scrollTo(event: Event, anchor: string): void {
    event.preventDefault();
    const el = document.getElementById(anchor);
    if (!el) return;
    const headerOffset = 88;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' });
    history.pushState(null, '', '#' + anchor);
  }
}
