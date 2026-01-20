import { Component } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxButtonDirective } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-offers',
  imports: [IGX_CARD_DIRECTIVES, IgxButtonDirective],
  templateUrl: './offers.component.html',
  styleUrls: ['./offers.component.scss']
})
export class OffersComponent {}
