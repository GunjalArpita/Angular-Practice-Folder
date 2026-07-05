import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';
import { DataService } from '../data.service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent 
// implements OnInit
 {

id:string|null='';
selectedProducts:any;
constructor(private route:ActivatedRoute,private ds:DataService)
{

}
ngOnIt():void{
  this.id=this.route.snapshot.paramMap.get('id')
  console.log(this.id)
  this.ds.getselectedproduct(this.id)
  .then((res)=>res.json())
  .then((data)=>this.selectedProducts=data)
}
}
