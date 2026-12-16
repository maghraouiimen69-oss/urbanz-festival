import { Component } from '@angular/core';
import { CONTENT } from '../../data/content';
@Component({ selector: 'app-infos', standalone: true, imports: [], templateUrl: './infos.component.html', styleUrl: './infos.component.scss' })
export class InfosComponent { readonly content = CONTENT; }
