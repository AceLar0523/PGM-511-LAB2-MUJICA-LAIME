import { Component } from '@angular/core';

@Component({
  selector: 'app-login-form-encapsulado',
  standalone: true,
  template: `
    <div class="glass-card">
      <h2>Iniciar Sesión</h2>
      <div class="input-group">
        <input type="text" placeholder="Usuario" readonly>
      </div>
      <div class="input-group">
        <input type="password" placeholder="Contraseña" readonly>
      </div>
      <button class="login-btn">Ingresar</button>
      <p class="footer-text">Laboratorio Angular & Three.js</p>
    </div>
  `,
  styles: [`
    .glass-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(15px);
      -webkit-backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      padding: 3rem;
      width: 320px;
      text-align: center;
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
      color: white;
    }
    h2 { margin-bottom: 2rem; font-family: sans-serif; font-weight: 300; }
    .input-group { margin-bottom: 1.5rem; }
    input {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      outline: none;
    }
    input::placeholder { color: rgba(103, 77, 77, 0.7); }
    .login-btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      background: #4facfe;
      color: white;
      font-weight: bold;
      cursor: pointer;
      transition: 0.3s;
    }
    .login-btn:hover { background: #00f2fe; }
    .footer-text { margin-top: 1.5rem; font-size: 0.8rem; opacity: 0.6; }
  `]
})
export class LoginFormEncapsuladoComponent {}