//created for color.directive.ts

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { setBackground } from '../../customdirectives/color.directive';



@NgModule({
  declarations: [setBackground],
  imports: [
    CommonModule
  ]
})
export class AppModule { }
