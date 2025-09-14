import { InterfaceMivoyage } from './interface-mivoyage/interface-mivoyage';
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InterfaceMivoyage],
  templateUrl:'./app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('mon_projet');
}
