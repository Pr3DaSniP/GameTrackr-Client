import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditGameModal } from './edit-game-modal';

describe('EditGameModal', () => {
  let component: EditGameModal;
  let fixture: ComponentFixture<EditGameModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditGameModal],
    }).compileComponents();

    fixture = TestBed.createComponent(EditGameModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
