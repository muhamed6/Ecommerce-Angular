import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../components/components/footer/footer';
import { NavAuth } from '../../components/components/nav-auth/nav-auth';

@Component({
  imports: [RouterOutlet, Footer, NavAuth],
  selector: 'app-auth-layout',
  styleUrl: './auth-layout.scss',
  templateUrl: './auth-layout.html',
})
export class AuthLayout {}
