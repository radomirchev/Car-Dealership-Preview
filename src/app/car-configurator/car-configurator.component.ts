import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_STEPPER_DIRECTIVES, IgxButtonDirective, IgxCheckboxComponent, IgxRadioComponent, IgxRadioGroupDirective } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-car-configurator',
  imports: [IGX_STEPPER_DIRECTIVES, IgxRadioGroupDirective, IgxRadioComponent, IgxButtonDirective, IgxCheckboxComponent, FormsModule],
  templateUrl: './car-configurator.component.html',
  styleUrls: ['./car-configurator.component.scss']
})
export class CarConfiguratorComponent {
  public value = 'Explorer';
  public value1 = 'Base';
  public value2 = 'Electric';
  public value3 = 'White';
  public checked = false;
  public checked1 = false;
  public checked2 = false;
  public checked3 = false;
  public value4 = 'Cash';
}
