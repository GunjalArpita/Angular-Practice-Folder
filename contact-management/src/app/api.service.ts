import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { contact, contactus } from './contact-list/contactmodel';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }
  //post
  addcontact(data:contact)
  {
    return this.http.post<contact>("http://localhost:3000/users",data)
  }

  //get
  getcontact()
  {
   return this.http.get<contact[]>("http://localhost:3000/users")

  }
  //delete contact
  deletecontact(id:number)
  {
    return this.http.delete<contact>("http://localhost:3000/users/"+id)
  }
//fetching data on edit

fetdata(id:number)
{
return this.http.get<contact>("http://localhost:3000/users/"+id)
}

//update
updatecontact(data:contact,id:number)
{
  return this.http.put<contact>("http://localhost:3000/users/"+id,data)
}

//contact us

contactus(data:contactus)
{
return this.http.post<contactus>("http://localhost:3000/contactus",data)
}
}
