import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private auth = inject(Auth);
  private router = inject(Router);
  errorMsg = signal('');
  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: (res) => {
        this.auth.saveSession(res);

        const role = this.auth.getRole();
        const destino =
          role === 'Administrador' ? '/admin'
            : role === 'Tecnico' ? '/tecnico'
              : '/comercial';

        this.router.navigate([destino]);
      },
      error: (err) => {
        const texto = err.error?.message ?? 'No se puede conectar con el servidor.';
        this.errorMsg.set(texto);
      }
    });

  }
}