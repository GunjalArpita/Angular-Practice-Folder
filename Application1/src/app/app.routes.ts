import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ContactusComponent } from './contactus/contactus.component';
import { LoginComponent } from './login/login.component';
import { ErrorpageComponent } from './errorpage/errorpage.component';
import { LandingpageComponent } from './landingpage/landingpage.component';

export const routes: Routes = [
    {path :'abc',redirectTo:"LoginComponent",pathMatch:'full'},//redirect routing
    {path:'home',component : HomeComponent},   //named routing
    {path:'contactus',component : ContactusComponent},
    {path:'login',component : LoginComponent},
    {path:'',component:LandingpageComponent,},  //default routing
    {path:'**',component:ErrorpageComponent},//error ,wildcard

];
