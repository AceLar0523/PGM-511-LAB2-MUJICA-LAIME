import { Component } from '@angular/core';
import { LoginFormEncapsuladoComponent } from './login-form-encapsulado.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [LoginFormEncapsuladoComponent],
  template: `
    <div class="login-overlay">
      <app-login-form-encapsulado></app-login-form-encapsulado>
    </div>
  `,
  styles: [`
    .login-overlay {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100vw;
      height: 100vh;
      position: relative;
      z-index: 10; /* Asegura que esté delante del componente fondo */
    }
  `]
})
export class LoginComponent {}