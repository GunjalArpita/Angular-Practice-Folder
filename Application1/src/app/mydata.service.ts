import { STRING_TYPE } from '@angular/compiler';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class MydataService {
name:string="john";
sendData():string
{
  return this.name;
}

//api data 
getApidata()
{
  fetch ("http://localhost:4200/")  ///link of api from internet   ///use url after run
  .then((res)=>res.json())
  .then((data)=>console.log(data))
}
  constructor() {}
   
}
//in  service.ts
//1.import service in other .ts
//2.take empty atring to store data
//3.create function to send data
//in .ts
//4.function to get data.
//5.initialize the constructor.
//in landing.html 
//6.call the function and get name by using interpolation.