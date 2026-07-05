import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PswvalidationComponent } from './pswvalidation.component';

describe('PswvalidationComponent', () => {
  let component: PswvalidationComponent;
  let fixture: ComponentFixture<PswvalidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PswvalidationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PswvalidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
