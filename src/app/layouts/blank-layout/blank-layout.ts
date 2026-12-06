import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBlank } from '../../components/components/nav-blank/nav-blank';
import { Footer } from '../../components/components/footer/footer';

@Component({
  imports: [NavBlank, RouterOutlet, Footer],
  selector: 'app-blank-layout',
  styleUrl: './blank-layout.scss',
  templateUrl: './blank-layout.html',
})
export class BlankLayout {}
