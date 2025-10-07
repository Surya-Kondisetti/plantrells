import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GallerysComponent } from './gallerys.component';

describe('GallerysComponent', () => {
  let component: GallerysComponent;
  let fixture: ComponentFixture<GallerysComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GallerysComponent]
    });
    fixture = TestBed.createComponent(GallerysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
