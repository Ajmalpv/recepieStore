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
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private api: ApiService,private router:Router) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z]*')]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern('[a-zA-z0-9]*')]],
    });
  }

  register() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value.name);
      console.log(this.registerForm.value.email);
      console.log(this.registerForm.value.password);

      const name = this.registerForm.value.name;
      const email = this.registerForm.value.email;
      const password = this.registerForm.value.password;

      this.api.registerApi({ name, email, password }).subscribe({
        next: (res: any) => {
          console.log(res);
          alert(`Welcome ${res.name}... plsease login to expolre our site  `)
          this.router.navigateByUrl('/login')
        },
        error: (reason: any) => {
          console.log(reason);
          alert(reason.error)
        },
      });
    } else {
      alert('enter the field compltely');
    }
  }
}
