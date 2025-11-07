import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-info-card',
  standalone: true,
  imports: [CommonModule], // Remove LucideAngularModule
  templateUrl: './info-card.html',
  styleUrls: ['./info-card.scss']
})
export class InfoCardComponent {
  @Input() icon!: string; // Volta a ser string para emojis
  @Input() title!: string;
  @Input() value?: string;
  @Input() theme: 'default' | 'primary' | 'secondary' = 'default';
}