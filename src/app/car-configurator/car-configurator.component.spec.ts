import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IGX_STEPPER_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IgxButtonDirective, IgxCheckboxComponent } from '@infragistics/igniteui-angular';
import { CarConfiguratorComponent } from './car-configurator.component';

describe('CarConfiguratorComponent', () => {
  let component: CarConfiguratorComponent;
  let fixture: ComponentFixture<CarConfiguratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarConfiguratorComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IGX_STEPPER_DIRECTIVES, IgxRadioComponent, IgxRadioGroupDirective, IgxButtonDirective, IgxCheckboxComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarConfiguratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
