import { Component, OnInit } from '@angular/core';
import { FormGroup, Validators } from '@angular/forms';
import { FormBuilder,FormControl,FormsModule ,ReactiveFormsModule} from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import { contact } from '../contact-list/contactmodel';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-add-contact',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule,RouterModule],
  templateUrl: './add-contact.component.html',
  styleUrl: './add-contact.component.css'
})
export class AddContactComponent implements OnInit {
  contactform:FormGroup|any
  constructor(private formbuilder:FormBuilder,private router:Router,private api:ApiService){}
ngOnInit(): void {
  this.contactform=this.formbuilder.group(
    {
      firstname:['',Validators.required],
      lastname:['',Validators.required],
      phonenumber:['',Validators.required],
      city:['',Validators.required]
    })
}

submitcontact(data:contact)
{
 // console.log(this.contactform.value)
 this.api.addcontact(data).subscribe((res=>
  {
  this.contactform.reset()
  this.router.navigate(["/contactlist"])
  }
 ))
  // this.contactform.reset()
  // this.router.navigate(["/contactlist"])
}
}
