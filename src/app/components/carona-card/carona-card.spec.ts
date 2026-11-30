import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CaronaCard } from './carona-card';

describe('CaronaCard', () => {
  let component: CaronaCard;
  let fixture: ComponentFixture<CaronaCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaronaCard],
    }).compileComponents();

    fixture = TestBed.createComponent(CaronaCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
