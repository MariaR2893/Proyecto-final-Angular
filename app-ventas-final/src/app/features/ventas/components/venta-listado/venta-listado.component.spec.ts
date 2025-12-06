import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VentaListadoComponent } from './venta-listado.component';

describe('VentaListadoComponent', () => {
  let component: VentaListadoComponent;
  let fixture: ComponentFixture<VentaListadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VentaListadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VentaListadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
