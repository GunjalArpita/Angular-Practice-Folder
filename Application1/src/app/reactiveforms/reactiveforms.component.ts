import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule,FormBuilder,Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveforms',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reactiveforms.component.html',
  styleUrl: './reactiveforms.component.css'
})
export class ReactiveformsComponent {

  //method 2.use of form builder as -fb shortform & it is allowed
constructor(private fb:FormBuilder){}

myForm:FormGroup=this.fb.group(
{
firstname:['',Validators.required],          //initialize and add validators.
middlename:[''],
lastname:[''],
email:['',Validators.email],
gender:[''],
address:this.fb.group(               //just for referernce-nested
{
  city:[''],
  zip:[''],
  state:['']
}
),
} )

// method 1.basic reactive form

// myForm:FormGroup=new FormGroup(
//   {
//     firstname:new FormControl(''),
//     middlename:new FormControl(''),
//     lastname:new FormControl(''),
//     email:new FormControl(''),
//     gender:new FormControl(''),
 
//   }
// )
onSubmit(form:FormGroup)
{
  if(form.status=='INVALID')
    {
      console.log("please enter required or valid values");
      //throw new Error('invalid values')           
      
    }
  else
  {
  console.log(form.value);
  console.log(form.status)
  console.log('firstname:'+form.value.firstname)
  console.log('middlename:'+form.value.middlename)
  console.log('lasttname:'+form.value.lastname)
  console.log('email:'+form.value.email)
  console.log('gender:'+form.value.gender)
  }
}

}
