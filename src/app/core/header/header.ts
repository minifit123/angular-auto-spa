import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo';

@Component({
  selector: 'auto-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  public headerConfig: AppInfo = {
    title: 'АвтоСвіт SPA',
    year: new Date().getFullYear(),
  };
}
