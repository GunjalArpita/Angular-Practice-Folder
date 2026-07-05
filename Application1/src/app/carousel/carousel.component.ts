import { Component, importProvidersFrom } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent {
image=[
  {name:'assets/images/watch1.jpg'},
  {name:'assets/images/watch2.jpg'},
  {name:'assets/images/watch3.jpg'},
  {name:'assets/images/watch1.jpg'}
];
// cnt:number=0;
// increment()
// {
//  this.cnt++;
// }
//   decrement()
//   {
//     this.cnt--;
//   }
  

}
