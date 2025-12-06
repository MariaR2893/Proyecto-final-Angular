import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VentaHomeComponent } from './venta-home.component';

describe('VentaHomeComponent', () => {
  let component: VentaHomeComponent;
  let fixture: ComponentFixture<VentaHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VentaHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VentaHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
