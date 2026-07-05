import { Component, ElementRef, ViewChild } from '@angular/core';
import { ChildcompComponent } from '../childcomp/childcomp.component';
import { setBackground } from '../../customdirectives/color.directive';
//import{colordirective}from'customedirectives'
@Component({
  selector: 'app-parentcomp',
  standalone: true,
  imports: [ChildcompComponent],
  templateUrl: './parentcomp.component.html',
  styleUrl: './parentcomp.component.css'
})
export class ParentcompComponent {


public name:string='shreya';
public lname:string='varpe';
//public num:number=111;

public count:number=0;

public message!:string;


//view child-for single element
//view children for many elements
// @ViewChild('h1')h1!:ElementRef;
// @ViewChild('childComp')childComp!:ElementRef;
// inc()
// {
// this.count++;
// }
// dec()
// {
// this.count--;
// }
}
