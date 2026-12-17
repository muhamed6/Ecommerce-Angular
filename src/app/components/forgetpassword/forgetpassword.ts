import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth';

type ForgotPasswordStep = 'email' | 'code' | 'password';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-forgetpassword',
  styleUrl: './forgetpassword.scss',
  templateUrl: './forgetpassword.html',
})
export class Forgetpassword {
  private readonly _AuthService = inject(Auth);
  private readonly _Router = inject(Router);

  loadingStep = signal<ForgotPasswordStep | null>(null);
  successMessage = signal('');
  errorMessage = signal('');

  verifyEmail: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
  });

  verifyCode: FormGroup = new FormGroup({
    resetCode: new FormControl(null, [
      Validators.required,
      Validators.pattern(/^[0-9]{6}$/),
    ]),
  });

  resetPassword: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    newPassword: new FormControl(null, [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
    ]),
  });

  verifyEmailSubmit(): void {
    if (this.verifyEmail.invalid) {
      this.verifyEmail.markAllAsTouched();
      return;
    }

    this.beginRequest('email');

    this._AuthService.setEmailVerify(this.verifyEmail.value).subscribe({
      next: (response) => {
        this.loadingStep.set(null);
        this.successMessage.set(
          response.message ||
            'Verification email sent successfully. Please check your email for the reset code.',
        );
      },
      error: (error: HttpErrorResponse) => this.handleError(error),
    });
  }

  verifyCodeSubmit(): void {
    if (this.verifyCode.invalid) {
      this.verifyCode.markAllAsTouched();
      return;
    }

    this.beginRequest('code');

    this._AuthService.setCodeVerify(this.verifyCode.value).subscribe({
      next: (response) => {
        this.loadingStep.set(null);
        this.successMessage.set(
          response.message ||
            'Code verified successfully. You can set a new password now.',
        );
        this.resetPassword.patchValue({
          email: this.verifyEmail.value.email,
        });
      },
      error: (error: HttpErrorResponse) => this.handleError(error),
    });
  }

  resetPasswordSubmit(): void {
    if (this.resetPassword.invalid) {
      this.resetPassword.markAllAsTouched();
      return;
    }

    this.beginRequest('password');

    this._AuthService.setResetPass(this.resetPassword.value).subscribe({
      next: (response) => {
        this.loadingStep.set(null);
        localStorage.setItem('userToken', response.token!);
        this.successMessage.set(
          response.message ||
            'Password reset successfully. Redirecting to login...',
        );
        this.resetPassword.reset();

        this._AuthService.saveUserData();
        setTimeout(() => {
          this._Router.navigate(['/login']);
        }, 1500);
      },
      error: (error: HttpErrorResponse) => this.handleError(error),
    });
  }

  private beginRequest(step: ForgotPasswordStep): void {
    this.loadingStep.set(step);
    this.successMessage.set('');
    this.errorMessage.set('');
  }

  private handleError(error: HttpErrorResponse): void {
    this.loadingStep.set(null);
    this.errorMessage.set(
      error.error?.message || 'Something went wrong. Please try again.',
    );
  }
}
