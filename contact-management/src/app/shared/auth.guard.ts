import { CanActivateFn, Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot,RouterStateSnapshot,UrlTree,CanActivate } from '@angular/router';
import { Observable } from 'rxjs';
import { routes } from '../app.routes';
import { state } from '@angular/animations';
@Injectable({
  providedIn:'root'
})

export class authGuard implements CanActivate{
  constructor(private router:Router){}
  canActivate(
  route:ActivatedRouteSnapshot,
  state:RouterStateSnapshot):Observable<boolean|UrlTree> |Promise<boolean|UrlTree> |boolean|UrlTree{
  
  if(localStorage.getItem('logindata'))
  {
    return true;
  }
  else{
   this.router.navigate(['/'])
   alert("You can't access this page without login")
   return false
  
  }
  }

};
