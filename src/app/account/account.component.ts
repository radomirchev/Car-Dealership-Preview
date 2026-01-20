import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_ACCORDION_DIRECTIVES, IGX_EXPANSION_PANEL_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxAvatarComponent, IgxButtonDirective, IgxIconComponent, IgxSwitchComponent } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-account',
  imports: [IGX_EXPANSION_PANEL_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IGX_ACCORDION_DIRECTIVES, IGX_LIST_DIRECTIVES, IgxButtonDirective, IgxSwitchComponent, IgxAvatarComponent, IgxIconComponent, FormsModule],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss']
})
export class AccountComponent {
  public activeSessionsListSelectedItem?: string;
  public value?: string;
  public value1?: string;
  public value2?: string;
  public value3?: string;
  public value4?: string;
  public value5?: string;
  public value6?: string;
  public value7?: string;
  public value8?: string;
  public value9?: string;
  public value10?: string;
  public value11?: string;
  public value12?: string;
  public value13?: string;
}
