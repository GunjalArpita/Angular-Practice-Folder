import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reversestring',
  standalone: true
})
export class ReversestringPipe implements PipeTransform {
revstring:string='';   //1.
  transform(value: string, ...args: unknown[]): unknown {
    //here write logic
   this.revstring=value.split('').reverse().join('') //2.
    return this.revstring;
  }

}
