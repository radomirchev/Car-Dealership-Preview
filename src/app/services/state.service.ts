import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  public currentTheme = 'light';
  public currentLocale = 'en';
}
