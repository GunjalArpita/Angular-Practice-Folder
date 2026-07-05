import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import { contact, contactus } from './contactmodel';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FilterPipe } from '../filter.pipe';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule,RouterModule,FormsModule,FilterPipe,ReactiveFormsModule],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.css'
})
export class ContactListComponent implements OnInit{
data:undefined|contact[];
searchtext:any;
constructor(private api:ApiService,router:Router,private formBuilder:FormBuilder){}                                                //private router:Router
contactusform!:FormGroup;
// add_contact()
// {
//   this.router.navigate(["/addcontact"])
// }
ngOnInit(): void {
  this.getcontact();

  this.contactusform=this.formBuilder.group({
    name:['',Validators.required],
    email:['',Validators.required],
    message:['',Validators.required]
  })
}
getcontact()
 {
  this.api.getcontact().subscribe(res=>
  {
    this.data=res;
  })

}
//delete
delete(id:number)
{ 
this.api.deletecontact(id).subscribe(res=>
{
alert("CONTACT DELETETED!!!!")
this.getcontact()
}
)
}
// delete(id:number)
// {
//   if(id!==undefined)
//     {
//       this.api.deletecontact(id).subscribe(res=>
//          {
//          alert("CONTACT DELETETED!!!!")
//           this.getcontact()
//           })
//    }
//   else
//   {
//        console.log("invalid ID")
//   }
// }
logout()
{
  localStorage.removeItem("logindata")  //delete data after logout
}
contactussubmit(data:contactus)
{
  this.api.contactus(data).subscribe((res=>
  {alert("data submitted successfully")
    this.contactusform.reset();
  }
  ))
}
}

