import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GDPRPrivacyPolicyComponent } from './gdpr-privacy-policy.component';

describe('GDPRPrivacyPolicyComponent', () => {
  let component: GDPRPrivacyPolicyComponent;
  let fixture: ComponentFixture<GDPRPrivacyPolicyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GDPRPrivacyPolicyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GDPRPrivacyPolicyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
