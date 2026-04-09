import { Component, Input, Output, EventEmitter, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GamesService, GameStatus, UpdateUserGameRequest, UserGame } from '../../../core/services/games';

@Component({
  selector: 'app-edit-game-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-game-modal.html'
})
export class EditGameModal implements OnInit {
  @Input({ required: true }) game!: UserGame;
  @Output() close = new EventEmitter<void>();
  @Output() updated = new EventEmitter<UserGame>();

  form!: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  readonly statuses: { value: GameStatus; label: string }[] = [
    { value: 'PlanToPlay', label: 'Plan to play' },
    { value: 'Playing',    label: 'Playing' },
    { value: 'OnHold',     label: 'On hold' },
    { value: 'Completed',  label: 'Completed' },
    { value: 'Dropped',    label: 'Dropped' },
  ];

  constructor(
    private fb: FormBuilder,
    private gamesService: GamesService
  ) {}

  ngOnInit() {
    // Pre-fill the form with the current game values
    this.form = this.fb.group({
      status:          [this.game.status, Validators.required],
      rating:          [this.game.rating ?? -1],
      playtimeMinutes: [this.game.playtimeMinutes, [Validators.required, Validators.min(0)]],
      notes:           [this.game.notes ?? ''],
      startedAt:       [this.formatDate(this.game.startedAt)],
      completedAt:     [this.formatDate(this.game.completedAt)]
    });
  }

  // Format ISO date to yyyy-MM-dd for the date input
  private formatDate(date: string | null): string | null {
    if (!date) return null;
    return date.split('T')[0];
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const request: UpdateUserGameRequest = {
      status:          this.form.value.status,
      rating:          this.form.value.rating === -1 ? null : this.form.value.rating,
      playtimeMinutes: this.form.value.playtimeMinutes,
      notes:           this.form.value.notes || null,
      startedAt:       this.form.value.startedAt || null,
      completedAt:     this.form.value.completedAt || null
    };

    this.gamesService.updateGame(this.game.id, request).subscribe({
      next: (updatedGame) => {
        this.isLoading.set(false);
        this.updated.emit(updatedGame);
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMessage.set('Something went wrong. Please try again.');
      }
    });
  }

  onClose() {
    this.close.emit();
  }
}