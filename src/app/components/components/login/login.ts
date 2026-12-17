import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly _AuthService= inject(Auth);
  private readonly _FormBuilder = inject(FormBuilder);
  private readonly _Router = inject(Router);

  isLoading = false;
  successMessage = '';
  errorMessage = '';
  msgSuccess = false;

  loginForm: FormGroup = this._FormBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    password: [
      null,
      [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
      ],
    ],
  });

  loginSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.msgSuccess = false;

    this._AuthService
    .setLoginForm(this.loginForm.value).subscribe({
      next: (response) => {
        this.isLoading = false;

        if (response.message === 'success') {
          this.msgSuccess = true;
          this.successMessage = 'Login successful. Redirecting to home...';
          localStorage.setItem('userToken', response.token ?? '');
          this._AuthService.saveUserData();
          this.loginForm.reset();

          setTimeout(() => {
            this._Router.navigate(['/home']);
          }, 1000);

        } else {
          this.successMessage = response.message || 'Login successful!';
        }
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Login failed. Please try again.';
      },
    });
  }
}
