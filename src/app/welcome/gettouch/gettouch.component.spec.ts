import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GettouchComponent } from './gettouch.component';

describe('GettouchComponent', () => {
  let component: GettouchComponent;
  let fixture: ComponentFixture<GettouchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GettouchComponent]
    });
    fixture = TestBed.createComponent(GettouchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
