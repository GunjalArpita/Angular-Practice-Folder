import { Component, NgModule } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-templatedrivenforms',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './templatedrivenforms.component.html',
  styleUrl: './templatedrivenforms.component.css'
})
export class TemplatedrivenformsComponent {
onSubmit(loginForm:any)
{
  console.log(loginForm.value);
}
}
