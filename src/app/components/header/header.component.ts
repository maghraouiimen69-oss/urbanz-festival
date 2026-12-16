import { Component, HostListener, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONTENT } from '../../data/content';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit {
  readonly content = CONTENT;
  menuOpen = false;
  activeSection = 'accueil';
  scrolled = false;
  private readonly sectionIds = CONTENT.nav.map((n) => n.anchor);

  ngOnInit(): void { this.onScroll(); }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 20;
    this.updateActiveSection();
  }

  @HostListener('window:resize')
  onResize(): void { if (window.innerWidth > 980 && this.menuOpen) this.menuOpen = false; }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.menuOpen = false; }

  toggleMenu(): void { this.menuOpen = !this.menuOpen; }
  closeMenu(): void { this.menuOpen = false; }

  scrollTo(event: Event, anchor: string): void {
    event.preventDefault();
    const el = document.getElementById(anchor);
    if (!el) return;
    const headerOffset = 88;
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(top, 0), behavior: prefersReduced ? 'auto' : 'smooth' });
    this.activeSection = anchor;
    this.closeMenu();
    history.pushState(null, '', '#' + anchor);
  }

  private updateActiveSection(): void {
    const offset = 140;
    let current = this.sectionIds[0];
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) { current = id; break; }
      }
    }
    this.activeSection = current;
  }
}
