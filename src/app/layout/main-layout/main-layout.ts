import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './main-layout.html'
})
export class MainLayout implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    // no token means not logged in
    if (!sessionStorage.getItem('token')) {
      this.router.navigate(['/user']);
    }
  }

  logout(): void {
    sessionStorage.clear();            // remove token (localStorage name stays)
    this.router.navigate(['/user']);
  }
}