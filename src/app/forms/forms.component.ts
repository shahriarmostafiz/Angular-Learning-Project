import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './forms.component.html',
  styleUrl: './forms.component.css',
})
export class FormsComponent {
  name = new FormControl('');
  username = new FormControl('');
  email = new FormControl('');
  password = new FormControl('');
  getFormData() {
    let data = {
      name: this.name.value,
      email: this.email.value,
      username: this.username.value,
      password: this.password.value,
    };
    console.log(data);
  }
}
