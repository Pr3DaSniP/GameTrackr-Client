import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GameFormModal } from './game-form-modal';

describe('GameFormModal', () => {
  let component: GameFormModal;
  let fixture: ComponentFixture<GameFormModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GameFormModal],
    }).compileComponents();

    fixture = TestBed.createComponent(GameFormModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
