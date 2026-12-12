import { Component } from '@angular/core';
import { AppInfo } from '../../shared/models/appInfo';

@Component({
  selector: 'auto-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  public footerConfig: AppInfo = {
    title: 'АвтоСвіт SPA',
    year: new Date().getFullYear(),
  };
}
