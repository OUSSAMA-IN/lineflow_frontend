import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanelComercial } from './panel-comercial';

describe('PanelComercial', () => {
  let component: PanelComercial;
  let fixture: ComponentFixture<PanelComercial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanelComercial],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelComercial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
