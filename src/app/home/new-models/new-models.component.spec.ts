import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { IgxButtonDirective, IGX_CAROUSEL_DIRECTIVES } from '@infragistics/igniteui-angular';
import { NewModelsComponent } from './new-models.component';

describe('NewModelsComponent', () => {
  let component: NewModelsComponent;
  let fixture: ComponentFixture<NewModelsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewModelsComponent, NoopAnimationsModule, FormsModule, ReactiveFormsModule, IgxButtonDirective, IGX_CAROUSEL_DIRECTIVES]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewModelsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
