import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { StorageService } from '../../services/storage';

@Component({
  selector: 'app-perfil',
  imports: [CommonModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class PerfilComponent implements OnInit {
  email: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private storageService: StorageService
  ) {}

  ngOnInit(): void {
    const emailRota = this.route.snapshot.paramMap.get('email');

    if (!emailRota || !this.storageService.usuarioLogado(emailRota)) {
      this.router.navigate(['/login']);
      return;
    }

    this.email = emailRota;
  }

  sair(): void {
    this.storageService.removerUsuario();
    this.router.navigate(['/login']);
  }
}