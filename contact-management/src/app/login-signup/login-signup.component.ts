import { Component, OnDestroy, OnInit, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators,ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { signup ,login} from '../contact-list/contactmodel';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login-signup',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './login-signup.component.html',
  styleUrl: './login-signup.component.css'
})
export class LoginSignupComponent implements OnInit{
constructor(private formbuilder:FormBuilder,private http:HttpClient,private router:Router){}
signupform!:FormGroup;
loginform!:FormGroup
ngOnInit(): void {
  this.signupform=this.formbuilder.group({
    name:['',Validators.required],
    email:['',Validators.required],
    password:['',Validators.required],
  })

  this.loginform=this.formbuilder.group({
      email:['',Validators.required],
      password:['',Validators.required],
    })
} 


isshow=false;
 signup()
{
  this.isshow=true;
}
login()
{
  this.isshow=false
}


submitsignup()
{
  this.http.post<signup>("http://localhost:3000/signup",this.signupform.value).subscribe(res=>
  {
    const user=res;
    if(res)
    {
    alert("User signup succesfully")
    }
    else{
      alert("Please try again")
    }
    this.signupform.reset();
  },err=>
  {
    this.loginform.reset()
    this.router.navigate(["/server-error"])
  }
)
}

loginuser()
{
this.http.get<login[]>("http://localhost:3000/signup").subscribe(res=>
{
  //matching email and password 
  const user=res.find((a:any)=>{
   return a.email===this.loginform.value.email && a.password===this.loginform.value.password;
  })
  //check condition for loin
  if(user)
  {
    alert("Successfully Logged in");
    this.loginform.reset()
    this.router.navigate(['/contactlist'])
    //data storing in local srorage
    localStorage.setItem('logindata',JSON.stringify(user))
  }
  else
  { 
    this.loginform.reset()
    alert("User not found!")
  }

  },err=>
   {
  //   //alert("Something went wrong try after sometime")
     this.loginform.reset()
     this.router.navigate(["/server-error"])
  }
)}



}
