import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppInfo } from '../../shared/models/appInfo';
import { AuthService } from '../services/auth';

@Component({
  selector: 'auto-header',
  imports: [AsyncPipe, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private authService = inject(AuthService);

  public headerConfig: AppInfo = {
    title: 'АвтоСвіт SPA',
    year: new Date().getFullYear(),
  };

  public readonly isLoggedIn$ = this.authService.isAuth$;

  public onLogout(): void {
    this.authService.logout();
  }
}