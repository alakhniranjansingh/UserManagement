import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-registraion',
  imports: [ReactiveFormsModule],
  templateUrl: './registraion.html',
  styleUrl: './registraion.css',
})
export class Registraion {
  form: FormGroup;

  constructor(public formBuilder: FormBuilder) {
    this.form = this.formBuilder.group({
      fullName: [''],
      email: [''],
      password: [''],
      confirmPassword: ['']
    });
  }
  onSubmit(){
    console.log(this.form.value);
     this.form = this.formBuilder.group({
      fullName: [''],
      email: [''],
      password: [''],
      confirmPassword: ['']
    });
  }
}
