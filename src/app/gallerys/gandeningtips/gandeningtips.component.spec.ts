import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GandeningtipsComponent } from './gandeningtips.component';

describe('GandeningtipsComponent', () => {
  let component: GandeningtipsComponent;
  let fixture: ComponentFixture<GandeningtipsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GandeningtipsComponent]
    });
    fixture = TestBed.createComponent(GandeningtipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
