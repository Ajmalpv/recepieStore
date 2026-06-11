import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  isLoggedIn: boolean = false;
  username: string = '';
  constructor(private router: Router) {}
  ngOnInit() {
    if (sessionStorage.getItem('user') && sessionStorage.getItem('token')) {
      this.isLoggedIn = true;
      this.username = JSON.parse(sessionStorage.getItem('user') || '').name;
    } else {
      this.isLoggedIn = false;
      this.username = '';
    }
  }

  logout() {
    sessionStorage.clear();
    this.username = '';
    this.isLoggedIn = false;
    this.router.navigateByUrl('/');
  }
}
