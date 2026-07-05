////custom directives-
import { AfterViewInit, Directive,ElementRef } from "@angular/core";
@Directive({
        selector:'[SetBackground]'
})
        export class setBackground {
            constructor(htmlelement:ElementRef)
            {
              htmlelement.nativeElement.style.backgroungcolor="yellow";
              htmlelement.nativeElement.style.color="blue";
            
            }
              
            }
        