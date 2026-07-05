import { Component, NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";   //for ngModel
import { CommonModule } from '@angular/common';   //for ngIf
import { ParentcompComponent } from './parentcomp/parentcomp.component';
import { ReversestringPipe} from './reversestring.pipe';
import { TemplatedrivenformsComponent} from './templatedrivenforms/templatedrivenforms.component';
import { ReactiveformsComponent } from './reactiveforms/reactiveforms.component';
import { setBackground } from '../customdirectives/color.directive';
import {MydataService } from './mydata.service';
import { LoginComponent } from './login/login.component';
import { CarouselComponent } from './carousel/carousel.component';

@Component({
  selector: 'app-root',
  standalone: true,  
  imports: [RouterOutlet,FormsModule,CommonModule,ReversestringPipe,ParentcompComponent,TemplatedrivenformsComponent,ReactiveformsComponent,
    CarouselComponent,LoginComponent],  //add parentcomp here.
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Application1';
  
  //1.interpolation
  title1:string='interpolation'
  name='Arpita';
  class:string='TYBCS'

   //2.PB-enable or disable button
   title2='property binding'
  isDisabled:boolean=false;

//3.EB
title3='event binding'
count:number=0;
count1:number=10;
incrementcount()   //method that increment count by 1
{
  this.count++;
}
decrementcount()
{
  this.count1--;
}
//4. TWB
title4='two way binding'
names:string=''   // to store input

 //ng-templete and reference variable.
 showmsg:boolean=false;
 togglemsg()
 {
  this.showmsg=!this.showmsg;
 }

//ngIf
title5='ngIf';
condition=true;
togglecondition()
{
  this.condition =! this.condition;
}

//ngFor
title6='ngFor';
items=['i1','i2','i3'];
items1=[
  {name:'Arpita',age:20},
  {name:'Vaishnavi',age:20},
  {name:'sneha',age:20},
  {name:'Shreya',age:20},
  {name:'Harshada',age:20},
  {name:'Teju',age:20},
  ];
  trackByItems(index:number,item1:any):number{
    return item1.id;
  }
  //ngswitch
  day:string='monday';

  ///style 
  //1.ngstyle-ngstyle{ css prop: condn?'stat1':'stat2',}
  title7:string='NGSTYLE';
myStyles={
  'background-color':this.name==='Arpita'?'red':'blue',
  'font-size':this.title7?'24px':'10px'
}
//ngclass-based on condn assign class.
isspecial:boolean=true;
ismodified:boolean=true;
issaved:boolean=false;
textspecialed:boolean=true;
myClass={
  special:this.isspecial,
  modified:this.ismodified,
  saved:this.issaved,
  textspecial:this.textspecialed    
}


  //pipe
  pipename:string='vaishnavi';
  pipename1:string='Vaishnavi';
  pipenum:number=22.56;
  //ng service in landingpage.ts
}
 