import { Component } from '@angular/core';
import { IGX_CAROUSEL_DIRECTIVES, IgxButtonDirective } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-new-models',
  imports: [IGX_CAROUSEL_DIRECTIVES, IgxButtonDirective],
  templateUrl: './new-models.component.html',
  styleUrls: ['./new-models.component.scss']
})
export class NewModelsComponent {}
