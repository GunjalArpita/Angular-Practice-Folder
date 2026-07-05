import { Component } from '@angular/core';
import { MydataService } from '../mydata.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
name:string='';
  getdata()
  {
this.name=this.mydataservice.sendData()
  }
 constructor(private mydataservice:MydataService){

 }
}
