import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Auth } from '../../../core/services/auth';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const rePassword = control.get('rePassword')?.value;

  if (!password || !rePassword) {
    return null;
  }

  return password === rePassword ? null : { passwordMismatch: true };
}

@Component({
  imports: [ReactiveFormsModule, NgClass],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class Register {
  private readonly _AuthService = inject(Auth);
    private readonly _FormBuilder = inject(FormBuilder);

    private readonly _Router = inject(Router);
  isLoading = false;
  successMessage = '';
  errorMessage = '';
msgSuccess: boolean = false;

  registerForm: FormGroup = this._FormBuilder.group({
    name: [null,  [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
      ]],
    email: [null, [Validators.required, Validators.email]],
    password: [null, [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
      ]],
    rePassword: [null, [Validators.required]],
    phone: [null, [
        Validators.required,
        Validators.pattern(/^01[0125][0-9]{8}$/),
      ]],
  }, { validators: passwordMatchValidator });

  // registerForm: FormGroup = new FormGroup(
  //   {
  //     name: new FormControl(null, [
  //       Validators.required,
  //       Validators.minLength(3),
  //       Validators.maxLength(30),
  //     ]),
  //     email: new FormControl(null, [Validators.required, Validators.email]),
  //     password: new FormControl(null, [
  //       Validators.required,
  //       Validators.minLength(8),
  //       Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
  //     ]),
  //     rePassword: new FormControl(null, [Validators.required]),
  //     phone: new FormControl(null, [
  //       Validators.required,
  //       Validators.pattern(/^01[0125][0-9]{8}$/),
  //     ]),
  //   },
  //   { validators: passwordMatchValidator },
  // );

  registerSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this._AuthService.setRegisterForm(this.registerForm.value).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = response.message || 'Registration successful!';
        if(response.message === 'success'){   
          setTimeout(() => {
            this.msgSuccess = true;
            this._Router.navigate(['/login']);
          }, 1000);
        }else{
          this.registerForm.reset();
        }
      },
      error: (error: HttpErrorResponse) => {
        this.isLoading = false;
        this.errorMessage =
          error.error?.message || 'Registration failed. Please try again.';
      },
    });
  }
}
