import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    // Check if we have token, user data, and user_id
    const token = localStorage.getItem('khair_token');
    const userData = localStorage.getItem('khair_user');
    const userId = localStorage.getItem('khair_user_id');
    
    console.log('AuthGuard - Token exists:', !!token);
    console.log('AuthGuard - User data exists:', !!userData);
    console.log('AuthGuard - User ID exists:', !!userId);
    
    if (token && userData && userId) {
      // For invoice print routes, validate user ID matches
      if (route.params['userid']) {
        if (route.params['userid'] === userId) {
          console.log('AuthGuard - Invoice print access GRANTED for user:', userId);
          return true;
        } else {
          console.log('AuthGuard - User ID mismatch. Route user:', route.params['userid'], 'Stored user:', userId);
          this.router.navigate(['/login']);
          return false;
        }
      }
      
      console.log('AuthGuard - Access GRANTED');
      return true;
    }
    
    console.log('AuthGuard - Access DENIED, redirecting to login');
    this.router.navigate(['/login']);
    return false;
  }
}