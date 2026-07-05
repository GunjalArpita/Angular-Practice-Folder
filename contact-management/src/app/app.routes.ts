import { Routes } from '@angular/router';
import { ContactListComponent } from './contact-list/contact-list.component';
import { AddContactComponent } from './add-contact/add-contact.component';
import { UpdateContactComponent } from './update-contact/update-contact.component';
import { LoginSignupComponent } from './login-signup/login-signup.component';
import { authGuard } from './shared/auth.guard';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { ServerErrorComponent } from './server-error/server-error.component';
import { AdminloginSignupComponent } from './adminlogin-signup/adminlogin-signup.component';

export const routes: Routes = [
    {path:'contactlist',component:ContactListComponent,canActivate:[authGuard]},
    {path:'addcontact',component:AddContactComponent,canActivate:[authGuard]},
    {path:'updatecontact/:id',component:UpdateContactComponent,canActivate:[authGuard]},
    {path:'server-error',component:ServerErrorComponent},
    {path:'login-signup',component:LoginSignupComponent},
    {path:'',redirectTo:'login-signup',pathMatch:'full'},      //blank path
    {path:'**',component:PagenotfoundComponent},
    {path:'adminlogin-signup',component:AdminloginSignupComponent}
   

];
