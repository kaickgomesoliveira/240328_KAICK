import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly chaveUsuario = 'usuarioLogado';

  salvarUsuario(email: string): void {
    sessionStorage.setItem(this.chaveUsuario, JSON.stringify({ email }));
  }

  obterUsuario(): { email: string } | null {
    const usuario = sessionStorage.getItem(this.chaveUsuario);
    return usuario ? JSON.parse(usuario) : null;
  }

  removerUsuario(): void {
    sessionStorage.removeItem(this.chaveUsuario);
  }

  usuarioLogado(email: string): boolean {
    const usuario = this.obterUsuario();
    return !!usuario && usuario.email === email;
  }
}