import { Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-childcomp',
  standalone: true,
  imports: [],
  templateUrl: './childcomp.component.html',
  styleUrl: './childcomp.component.css'
})
export class ChildcompComponent {
  //parent to child.
public count:number=0;
@Input('parentData') public name!:string;
@Input('lastname') public lname!:string;
//@Input('NumberData')public num:number;

//using event emitter data pass from child to parent using event.

@Output()public childEvent=new EventEmitter();
sendData()
{
  this.childEvent.emit('Hello parent,from child');
}

// increment()
// {
//   this.count++;
// }
// decrement()
// {
//   this.count--;
// }
}
