import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private api: ApiService,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('[a-zA-z0-9]*')]],
    });
  }

  login() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      this.api.loginApi({ email, password }).subscribe({
        next: (res: any) => {
          console.log(res);

          sessionStorage.setItem('user', JSON.stringify(res.user));
          sessionStorage.setItem('token', res.token);

          if (res.user.role == 'User') {
            this.router.navigateByUrl('/');
          } else {
            // admin pannel
            this.router.navigateByUrl('/admin');
            this.api.getChartData()
          }
        },
        error: (reason: any) => {
          console.log(reason);
          alert(reason.error);
        },
      });
    } else {
      alert('enter the field compltely');
    }
  }
}
