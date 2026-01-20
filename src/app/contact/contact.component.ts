import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxCheckboxComponent, IgxIconComponent } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-contact',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxCheckboxComponent, IgxButtonDirective, IgxAvatarComponent, IgxIconComponent, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  public contactDetailsListSelectedItem?: string;
  public value?: string;
  public value1?: string;
  public value2?: string;
  public checked = false;
}
