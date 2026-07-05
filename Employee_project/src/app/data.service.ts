import { Injectable } from '@angular/core';
import { producttype } from './dashboard/dashboard.component';
@Injectable({
  providedIn: 'root'
})
export class DataService {

getApiData()
{
  let data= fetch('')//url endpoint
  data=data.then((res)=>res.json())
  // .then((data)=>{console.log(data)})
  return data
}
addNewData(newdata:any)
{
  fetch('http://localhost:3000/users',
  {
  method:'POST',
  body:JSON.stringify(newdata)
  })
}
 async getselectedproduct(id:string|null)
{
let selectedProducts=await fetch('http://localhost:8080'+id)
return selectedProducts
}

updateData(id:number|string,updatedData:any)
{
  fetch('http://localhost:3000/users'+id,
  {
    method:'PATCH',
    body:JSON.stringify(updatedData)
  })
}
deleteData(id:number|string)
{
  fetch('http://localhost:3000/users'+id,
  {
    method:'DELETE',
  })
}
constructor() { }
}
