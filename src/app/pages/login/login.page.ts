import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage implements OnInit {
  isLoading = false;
  isAuthenticated$ = this.authService.isAuthenticated$;

  constructor(private authService: AuthService) {}

  ngOnInit() {
  }

  login() {
    this.isLoading = true;
    this.authService.login().subscribe({
      next: () => {
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Login error:', error);
        this.isLoading = false;
      }
    });
  }
}
