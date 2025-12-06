import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriaHomeComponent } from './categoria-home.component';

describe('CategoriaHomeComponent', () => {
  let component: CategoriaHomeComponent;
  let fixture: ComponentFixture<CategoriaHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriaHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriaHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
