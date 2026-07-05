import { Component, OnInit } from '@angular/core';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
ngOnInit(): void {
this.getproduct();
}

constructor(private ds:DataService)
{

}
productlist:any
getproduct()
{
  this.productlist=this.ds.getApiData().then((res)=>res.json()).then((data)=>{this.productlist=data})
  console.log(this.productlist)
}



}
export interface producttype{
  id:number,
  name:string,
  age:number,
  city:string
}