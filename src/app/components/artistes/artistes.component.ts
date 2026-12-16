import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONTENT } from '../../data/content';

@Component({ selector: 'app-artistes', standalone: true, imports: [NgOptimizedImage], templateUrl: './artistes.component.html', styleUrl: './artistes.component.scss' })
export class ArtistesComponent { readonly content = CONTENT; }
