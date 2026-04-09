import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GamesService, GameStatus, AddUserGameRequest } from '../../../core/services/games';
import { IgdbGame } from '../../../core/services/igdb';
import { DecimalPipe, SlicePipe } from '@angular/common';


@Component({
  selector: 'app-add-game-modal',
  imports: [ReactiveFormsModule, SlicePipe, DecimalPipe],
  templateUrl: './add-game-modal.html'
})
export class AddGameModal {
  @Input({ required: true }) game!: IgdbGame;
  @Output() close = new EventEmitter<void>();
  @Output() added = new EventEmitter<void>();

  form: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  readonly statuses: { value: GameStatus; label: string }[] = [
    { value: 'PlanToPlay', label: 'Plan to play' },
    { value: 'Playing',    label: 'Playing' },
    { value: 'OnHold',     label: 'On hold' },
    { value: 'Completed',  label: 'Completed' },
    { value: 'Dropped',    label: 'Dropped' },
  ];

  constructor(private fb: FormBuilder, private gamesService: GamesService) {
    this.form = this.fb.group({
      status:          ['Playing', Validators.required],
      rating:          [-1],
      playtimeMinutes: [0, [Validators.required, Validators.min(0)]],
      notes:           [''],
      startedAt:       [null],
      completedAt:     [null]
    });
  }

  get rating() { return this.form.get('rating')!; }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const request: AddUserGameRequest = {
      igdbId:          this.game.igdbId,
      title:           this.game.title,
      coverUrl:        this.game.coverUrl,
      releasedAt:      this.game.releasedAt,
      status:          this.form.value.status,
      rating:          this.form.value.rating === -1 ? null : this.form.value.rating,
      playtimeMinutes: this.form.value.playtimeMinutes,
      notes:           this.form.value.notes || null,
      startedAt:       this.form.value.startedAt || null,
      completedAt:     this.form.value.completedAt || null
    };

    this.gamesService.addGame(request).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.added.emit();
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(
          err.status === 409
            ? 'This game is already in your library.'
            : 'Something went wrong. Please try again.'
        );
      }
    });
  }

  onClose() {
    this.close.emit();
  }
}