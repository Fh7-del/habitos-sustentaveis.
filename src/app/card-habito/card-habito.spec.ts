import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardHabito } from './card-habito';

describe('CardHabito', () => {
  let component: CardHabito;
  let fixture: ComponentFixture<CardHabito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardHabito],
    }).compileComponents();

    fixture = TestBed.createComponent(CardHabito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
