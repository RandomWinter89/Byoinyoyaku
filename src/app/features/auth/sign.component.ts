import { Component, inject, NgZone, ChangeDetectorRef  } from '@angular/core';
import { CommonModule }      from '@angular/common';
import { FormsModule }        from '@angular/forms';
import { Router }             from '@angular/router';
import { AuthService }        from '@core/services/auth.service'; // adjust path as needed

export type AuthMode = 'signin' | 'signup';

interface AuthForm {
  firstName: string;
  lastName:  string;
  email:     string;
  password:  string;
  remember:  boolean;
}

@Component({
  selector:    'app-sign',
  standalone:  true,
  imports:     [CommonModule, FormsModule],
  templateUrl: './sign.component.html',
  styleUrls:   ['./sign.component.scss'],
})
export class SignComponent {
  private router = inject(Router);
  private ngZone = inject(NgZone);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  mode: AuthMode = 'signin';
  showPassword   = false;
  loading        = false;
  errorMessage   = '';

  form: AuthForm = {
    firstName: '',
    lastName:  '',
    email:     '',
    password:  '',
    remember:  false,
  };

  setMode(mode: AuthMode): void {
    this.mode         = mode;
    this.errorMessage = '';
  }

  async onSubmit(): Promise<void> {
    this.errorMessage = '';

    if (!this.form.email || !this.form.password) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    if (this.mode === 'signup' && (!this.form.firstName || !this.form.lastName)) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    this.loading = true;

    try {
      if (this.mode === 'signup') {
        await new Promise<void>((resolve, reject) => {
          this.authService.register({
            firstName: this.form.firstName,
            lastName:  this.form.lastName,
            phone:     "0010001001",
            email:     this.form.email,
            password:  this.form.password,
          }).subscribe({ next: () => resolve(), error: reject });
        });

        this.ngZone.run(() => {
          this.setMode('signin');
          this.form = { firstName: '', lastName: '', email: '', password: '', remember: false };
          this.loading = false;          // ← stop spinner here
          this.cdr.detectChanges();
        });

      }  else {
        await new Promise<void>((resolve, reject) => {
          this.authService.login({
            email:    this.form.email,
            password: this.form.password,
          }).subscribe({ next: () => resolve(), error: reject });
        });

        console.log('[login] success, token:', localStorage.getItem('token'));
        console.log('[login] navigating to /home...');

        const navigated = await this.router.navigate(['/home']);
        console.log('[login] navigation result:', navigated);

        this.loading = false;
        this.cdr.detectChanges();
      }

    } catch (err: any) {
      this.ngZone.run(() => {            // ← errors also escape the zone
        this.errorMessage = err?.error?.message ?? err?.message ?? 'Something went wrong. Please try again.';
        this.loading = false;
        this.cdr.detectChanges();
      });
    }
  }
}
