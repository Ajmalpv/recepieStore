import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminAuthGuard: CanActivateFn = () => {
  const router=inject(Router)
  let role=JSON.parse(sessionStorage.getItem('user')||'null')
  if(role=='Admin'&& sessionStorage.getItem('token')){
    return true

  }
  else{
    alert('unauthorized access plsease Login')
    
    router.navigateByUrl('/login')
    return false
  }
};
