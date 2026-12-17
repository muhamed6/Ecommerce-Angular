import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';

export interface AuthResponse {
  message?: string;
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly _HttpClient = inject(HttpClient);
  private readonly _Router = inject(Router);

  userData: any = null;

  setRegisterForm(data: object): Observable<AuthResponse> {
    return this._HttpClient.post<AuthResponse>(
      `${environment.baseUrl}/auth/signup`,
      data,
    );
  }

  setLoginForm(data: object): Observable<AuthResponse> {
    return this._HttpClient.post<AuthResponse>(
      `${environment.baseUrl}/auth/signin`,
      data,
    );
  }

  setEmailVerify(data: object): Observable<AuthResponse> {
    return this._HttpClient.post<AuthResponse>(
      `${environment.baseUrl}/auth/forgotPasswords`,
      data,
    );
  }

  setCodeVerify(data: object): Observable<AuthResponse> {
    return this._HttpClient.post<AuthResponse>(
      `${environment.baseUrl}/auth/verifyResetCode`,
      data,
    );
  }

  setResetPass(data: object): Observable<AuthResponse> {
    return this._HttpClient.put<AuthResponse>(
      `${environment.baseUrl}/auth/resetPassword`,
      data,
    );
  }

  saveUserData(): void {
    if (localStorage.getItem('userToken') != null) {
      this.userData = jwtDecode(localStorage.getItem('userToken') ?? '');
    }
  }

  logout(): void {
    localStorage.removeItem('userToken');
    this.userData = null;
    this._Router.navigate(['/login']);
  }
}
