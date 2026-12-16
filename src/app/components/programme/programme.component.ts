import { Component } from '@angular/core';
import { CONTENT } from '../../data/content';

@Component({ selector: 'app-programme', standalone: true, imports: [], templateUrl: './programme.component.html', styleUrl: './programme.component.scss' })
export class ProgrammeComponent {
  readonly content = CONTENT;
  activeDayIndex = 0;
  setActiveDay(index: number): void { this.activeDayIndex = index; }
}
