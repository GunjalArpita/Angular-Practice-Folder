import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContactListComponent } from './contact-list/contact-list.component';
import { AddContactComponent } from './add-contact/add-contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClientModule,} from '@angular/common/http';
import {CommonModule } from '@angular/common';
import { FormsModule,FormGroup } from '@angular/forms';
import { ServerErrorComponent } from './server-error/server-error.component';
import { FilterPipe } from './filter.pipe';
import { AdminloginSignupComponent } from './adminlogin-signup/adminlogin-signup.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,ContactListComponent,AddContactComponent,ReactiveFormsModule,HttpClientModule,CommonModule,FormsModule,
    FilterPipe,AdminloginSignupComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'contact-management';
}
