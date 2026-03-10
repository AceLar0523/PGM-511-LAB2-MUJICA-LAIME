import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FondoComponent } from './components/fondo/fondo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FondoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('laboratiologin');
}