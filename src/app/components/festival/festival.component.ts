import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONTENT } from '../../data/content';

@Component({ selector: 'app-festival', standalone: true, imports: [NgOptimizedImage], templateUrl: './festival.component.html', styleUrl: './festival.component.scss' })
export class FestivalComponent { readonly content = CONTENT; }
