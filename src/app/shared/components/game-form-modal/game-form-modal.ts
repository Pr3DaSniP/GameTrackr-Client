import { Component, Input, Output, EventEmitter, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { GamesService, GameStatus, AddUserGameRequest, UpdateUserGameRequest, UserGame } from '../../../core/services/games';
import { IgdbGame } from '../../../core/services/igdb';
import { DecimalPipe, SlicePipe, DatePipe } from '@angular/common';
import { ToastService } from '../../../core/services/toast';
import { SteamAchievement, SteamService } from '../../../core/services/steam.js';
import { AchievedCountPipe } from '../../pipes/achieved-count-pipe.js';
import { LucideTrophy } from '@lucide/angular';

@Component({
  selector: 'app-game-form-modal',
  imports: [ReactiveFormsModule, SlicePipe, DecimalPipe, DatePipe, LucideTrophy, AchievedCountPipe],
  templateUrl: './game-form-modal.html'
})
export class GameFormModal implements OnInit {
  // Add mode
  @Input() igdbGame: IgdbGame | null = null;
  // Edit mode
  @Input() userGame: UserGame | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() added = new EventEmitter<void>();
  @Output() updated = new EventEmitter<UserGame>();

  form!: FormGroup;
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  achievements = signal<SteamAchievement[]>([]);
  isLoadingAchievements = signal(false);
  activeTab = signal<'details' | 'achievements'>('details');

  readonly statuses: { value: GameStatus; label: string }[] = [
    { value: 'PlanToPlay', label: 'Plan to play' },
    { value: 'Playing',    label: 'Playing' },
    { value: 'OnHold',     label: 'On hold' },
    { value: 'Completed',  label: 'Completed' },
    { value: 'Dropped',    label: 'Dropped' },
  ];

  // Computed properties for the header
  get title(): string {
    return this.igdbGame?.title ?? this.userGame?.title ?? '';
  }

  get coverUrl(): string | null {
    return this.igdbGame?.coverUrl ?? this.userGame?.coverUrl ?? null;
  }

  get releaseYear(): string | null {
    const date = this.igdbGame?.releasedAt ?? this.userGame?.completedAt;
    return date ? date.slice(0, 4) : null;
  }

  get isEditMode(): boolean {
    return this.userGame !== null;
  }

  constructor(
    private fb: FormBuilder, 
    private gamesService: GamesService, 
    private toastService: ToastService, 
    private steamService: SteamService) {}

  ngOnInit() {
    this.form = this.fb.group({
      status:          [this.userGame?.status ?? 'Playing', Validators.required],
      rating:          [this.userGame?.rating ?? -1],
      playtimeMinutes: [this.userGame?.playtimeMinutes ?? 0, [Validators.required, Validators.min(0)]],
      notes:           [this.userGame?.notes ?? ''],
      startedAt:       [this.formatDate(this.userGame?.startedAt ?? null)],
      completedAt:     [this.formatDate(this.userGame?.completedAt ?? null)]
    });
  }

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

    const rating = this.form.value.rating === -1 ? null : this.form.value.rating;
    const notes = this.form.value.notes || null;
    const startedAt = this.form.value.startedAt || null;
    const completedAt = this.form.value.completedAt || null;

    if (this.isEditMode) {
      const request: UpdateUserGameRequest = {
        status:          this.form.value.status,
        rating,
        playtimeMinutes: this.form.value.playtimeMinutes,
        notes,
        startedAt,
        completedAt
      };

      this.gamesService.updateGame(this.userGame!.id, request).subscribe({
        next: (updatedGame) => {
          this.isLoading.set(false);
          this.toastService.success('Changes saved!');
          this.updated.emit(updatedGame);
        },
        error: () => {
          this.isLoading.set(false);
          this.errorMessage.set('Something went wrong. Please try again.');
        }
      });
    } else {
      const request: AddUserGameRequest = {
        igdbId:          this.igdbGame!.igdbId,
        steamAppId:      this.igdbGame!.steamAppId ?? null,
        title:           this.igdbGame!.title,
        coverUrl:        this.igdbGame!.coverUrl,
        releasedAt:      this.igdbGame!.releasedAt,
        status:          this.form.value.status,
        rating,
        playtimeMinutes: this.form.value.playtimeMinutes,
        notes,
        startedAt,
        completedAt
      };

      this.gamesService.addGame(request).subscribe({
        next: () => {
          this.isLoading.set(false);
          this.toastService.success('Game added to your library!');
          this.added.emit();
        },
          error: (err) => {
          this.isLoading.set(false);
          const message = err.status === 409
            ? 'This game is already in your library.'
            : 'Something went wrong. Please try again.';
          this.toastService.error(message);
          this.errorMessage.set(message);
        }
      });
    }
  }

  onClose() {
    this.close.emit();
  }

  get hasSteamAchievements(): boolean {
    return (this.userGame?.steamAppId ?? 0) > 0;
  }

  loadAchievements() {
    const appId = this.userGame?.steamAppId;
    if (!appId) return;

    this.isLoadingAchievements.set(true);
    this.steamService.getAchievements(appId).subscribe({
      next: (achievements) => {
        this.achievements.set(achievements);
        this.isLoadingAchievements.set(false);
      },
      error: () => {
        this.isLoadingAchievements.set(false);
        this.toastService.error('Failed to load achievements.');
      }
    });
  }

  refreshAchievements() {
    const appId = this.userGame?.steamAppId;
    if (!appId) return;

    this.steamService.refreshAchievements(appId).subscribe({
      next: () => {
        this.achievements.set([]);
        this.loadAchievements();
      }
    });
  }

  switchTab(tab: 'details' | 'achievements') {
    this.activeTab.set(tab);
    if (tab === 'achievements' && this.achievements().length === 0) {
      this.loadAchievements();
    }
  }
}