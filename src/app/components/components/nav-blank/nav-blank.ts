import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-blank',
  styleUrl: './nav-blank.scss',
  templateUrl: './nav-blank.html',
})
export class NavBlank {
  private readonly _Router = inject(Router);
    private readonly _AuthService = inject(Auth);

  signOut(): void {
    this._AuthService.logout();
  }
}
