import { Injectable } from '@angular/core';
import { AppInfo } from '../shared/models/appInfo';

@Injectable({
  providedIn: 'root',
})
export class AppInfoService {
  getAppInfo(): AppInfo {
    return {
      title: 'АвтоСвіт SPA',
      subtitle: 'Каталог та огляд автомобілів (Варіант №7)',
    };
  }
}
