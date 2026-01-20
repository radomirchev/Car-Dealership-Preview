import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { CarConfiguratorComponent } from './car-configurator/car-configurator.component';
import { OffersComponent } from './offers/offers.component';
import { ContactComponent } from './contact/contact.component';
import { AccountComponent } from './account/account.component';
import { GDPRPrivacyPolicyComponent } from './gdpr-privacy-policy/gdpr-privacy-policy.component';
import { CookieConsentBannerComponent } from './cookie-consent-banner/cookie-consent-banner.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'home', loadChildren: () => import('./home/home.routes').then(m => m.routes), data: { text: 'Home' } },
  { path: 'login', component: LoginComponent, data: { text: 'Login' } },
  { path: 'register', component: RegisterComponent, data: { text: 'Register' } },
  { path: 'car-configurator', component: CarConfiguratorComponent, data: { text: 'Car-Configurator' } },
  { path: 'offers', component: OffersComponent, data: { text: 'Offers' } },
  { path: 'contact', component: ContactComponent, data: { text: 'Contact' } },
  { path: 'account', component: AccountComponent, data: { text: 'Account' } },
  { path: 'gdpr-privacy-policy', component: GDPRPrivacyPolicyComponent, data: { text: 'Gdprprivacy-Policy' } },
  { path: 'cookie-consent-banner', component: CookieConsentBannerComponent, data: { text: 'Cookie-Consent-Banner' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
