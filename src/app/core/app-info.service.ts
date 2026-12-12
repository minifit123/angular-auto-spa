import { Injectable } from '@angular/core';
import { AppInfo } from '../shared/models/appInfo';

@Injectable({
  providedIn: 'root',
})
export class AppInfoService {
  getAppInfo(): AppInfo {
    return {
      title: 'АвтоСвіт SPA',
      year: new Date().getFullYear(),
    };
  }
}
