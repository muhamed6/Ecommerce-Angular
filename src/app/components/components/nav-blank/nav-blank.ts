import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-blank',
  styleUrl: './nav-blank.scss',
  templateUrl: './nav-blank.html',
})
export class NavBlank {
  private readonly router = inject(Router);

  signOut(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
