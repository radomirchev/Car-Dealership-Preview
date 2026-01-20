import { Routes } from '@angular/router';

import { HomeComponent } from './home.component';
import { UsedCarsComponent } from './used-cars/used-cars.component';
import { NewModelsComponent } from './new-models/new-models.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, children: [
      { path: '', redirectTo: 'used-cars', pathMatch: 'full' },
      { path: 'used-cars', component: UsedCarsComponent, data: { text: 'Used-Cars' } },
      { path: 'new-models', component: NewModelsComponent, data: { text: 'New-Models' } },
    ]
  },
];
