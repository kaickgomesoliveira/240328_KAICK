import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StorageService } from '../../services/storage';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email: string = '';
  senha: string = '';
  mensagemErro: string = '';

  constructor(
    private router: Router,
    private storageService: StorageService
  ) {}

  entrar(): void {
    this.mensagemErro = '';

    if (!this.email || !this.senha) {
      this.mensagemErro = 'Preencha todos os campos.';
      return;
    }

    if (this.email === 'admin@exemplo.com' && this.senha === '1234') {
      this.storageService.salvarUsuario(this.email);
      this.router.navigate(['/perfil', this.email]);
    } else {
      this.mensagemErro = 'E-mail ou senha inválidos.';
    }
  }
}