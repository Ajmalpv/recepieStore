import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [HeaderComponent, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})

export class ContactComponent {
  testimonyForm: FormGroup;

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.testimonyForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('[a-zA-Z]*')]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.pattern('[a-zA-Z0-9]*')]],
    });
  }
  addFeedBack() {
    if (this.testimonyForm.valid) {
      // api call
      console.log(this.testimonyForm.value.name);
      console.log(this.testimonyForm.value.email);
      console.log(this.testimonyForm.value.message);

      const name = this.testimonyForm.value.name;
      const email = this.testimonyForm.value.email;
      const message = this.testimonyForm.value.message;

      this.api
        .addTestimonyAPI({ name, email, message })
        .subscribe((res: any) => {
          alert('Thank You for your valuable FeedBack.....');
          this.testimonyForm.reset();
        });
    } else {
      alert('enter the field completely');
    }
  }
}
