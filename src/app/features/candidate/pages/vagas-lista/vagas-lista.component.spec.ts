import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VagasListaComponent } from './vagas-lista.component';

describe('VagasListaComponent', () => {
  let component: VagasListaComponent;
  let fixture: ComponentFixture<VagasListaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VagasListaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VagasListaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
