import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { CONTENT } from '../../data/content';
@Component({ selector: 'app-contact', standalone: true, imports: [UpperCasePipe], templateUrl: './contact.component.html', styleUrl: './contact.component.scss',
 })
export class ContactComponent { readonly content = CONTENT; }
