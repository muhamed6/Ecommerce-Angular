import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';
import { jwtDecode } from 'jwt-decode';

export interface AuthResponse {
  message?: string;
  token?: string;
}

@Injectable({ providedIn: 'root' })
export class Auth {
  private readonly _HttpClient = inject(HttpClient);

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

  saveUserData(): void {
    if (localStorage.getItem('userToken')!= null) {

     this.userData = jwtDecode(localStorage.getItem('userToken') ?? '');
    }
  }
}
