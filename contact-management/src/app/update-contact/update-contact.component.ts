import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule ,Params, Router} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { contact } from '../contact-list/contactmodel';
@Component({
  selector: 'app-update-contact',
  standalone: true,
  imports: [RouterModule,FormsModule],
  templateUrl: './update-contact.component.html',
  styleUrl: './update-contact.component.css'
})
export class UpdateContactComponent implements OnInit{

  public contactid!:number;
  public contactdata:contact={} as contact;

constructor(private api:ApiService,private activatedrouter:ActivatedRoute,private route:Router){}
ngOnInit(): void {
  this.activatedrouter.params.subscribe((param:Params)=>
  {
     this.contactid=param['id']
  })
  this.api.fetdata(this.contactid).subscribe((data:contact)=>
  {
   this.contactdata=data;
   console.log(data)
  })
}
update()
{
  this.api.updatecontact(this.contactdata,this.contactid).subscribe((res:contact)=>
  {
    alert("Data Updated!!!")
    this.route.navigate(['/contactlist'])
  })
}
}
