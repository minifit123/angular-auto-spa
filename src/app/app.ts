import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppInfoService } from './core/app-info.service';
import { AppInfo } from './shared/models/appInfo';
import { CarList } from './features/car-list/car-list';

@Component({
  selector: 'auto-root',
  imports: [RouterOutlet, CarList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly appInfoService = inject(AppInfoService);
  protected readonly appInfo: AppInfo = this.appInfoService.getAppInfo();
}
