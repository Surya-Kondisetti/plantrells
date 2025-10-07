import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlantShopComponent } from './plant-shop.component';

describe('PlantShopComponent', () => {
  let component: PlantShopComponent;
  let fixture: ComponentFixture<PlantShopComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PlantShopComponent]
    });
    fixture = TestBed.createComponent(PlantShopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
