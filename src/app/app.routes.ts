import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { BlankLayout } from './layouts/blank-layout/blank-layout';
import { Product } from './components/components/product/product';
import { Login } from './components/components/login/login';
import { Register } from './components/components/register/register';
import { Home } from './components/components/home/home';
import { Categories } from './components/components/categories/categories';
import { Brands } from './components/components/brands/brands';
import { Cart } from './components/components/cart/cart';
import { Notfound } from './components/components/notfound/notfound';
import { authGuard } from './core/guards/auth-guard';
import { logedGuard } from './core/guards/loged-guard';
import { Details } from './components/details/details';
import { Forgetpassword } from './components/forgetpassword/forgetpassword';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayout,canActivate: [logedGuard],
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: Login },
      { path: 'register', component: Register },
      { path: 'forget', component: Forgetpassword },
    ],
  },
  {
    path: '',
    component: BlankLayout, canActivate: [authGuard],
    children: [
      { path: 'home', component: Home },
      { path: 'products', component: Product },
      { path: 'categories', component: Categories },
      { path: 'brands', component: Brands },
      { path: 'cart', component: Cart },
      { path: 'details/:id', component: Details },
    ],
  },
  { path: '**', component: Notfound },
];
