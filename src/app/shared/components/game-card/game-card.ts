import { Component, Input, Output, EventEmitter } from '@angular/core';
import { UserGame } from '../../../core/services/games';
import { LucidePencil, LucideX, LucideStar } from '@lucide/angular';

const STATUS_STYLES: Record<string, string> = {
  Playing:    'bg-indigo-500/50 text-indigo-100 border-indigo-400/70',
  Completed:  'bg-green-500/50 text-green-100 border-green-400/70',
  PlanToPlay: 'bg-gray-500/50 text-gray-100 border-gray-400/70',
  OnHold:     'bg-yellow-500/50 text-yellow-100 border-yellow-400/70',
  Dropped:    'bg-red-500/50 text-red-100 border-red-400/70',
};

const STATUS_LABELS: Record<string, string> = {
  Playing:    'Playing',
  Completed:  'Completed',
  PlanToPlay: 'Plan to play',
  OnHold:     'On hold',
  Dropped:    'Dropped',
};

@Component({
  selector: 'app-game-card',
  templateUrl: './game-card.html',
  imports: [LucidePencil, LucideX, LucideStar]
})
export class GameCard {
  @Input({ required: true }) game!: UserGame;
  @Output() edit = new EventEmitter<UserGame>();
  @Output() remove = new EventEmitter<string>();

  get statusStyle() { return STATUS_STYLES[this.game.status] ?? ''; }
  get statusLabel() { return STATUS_LABELS[this.game.status] ?? this.game.status; }
  get hours() { return Math.round(this.game.playtimeMinutes / 60); }
  
  get fullStars(): number[] {
    if (this.game.rating === null) return [];
    return Array(Math.round(this.game.rating / 2)).fill(0);
  }

  get emptyStars(): number[] {
    if (this.game.rating === null) return [];
    return Array(5 - Math.round(this.game.rating / 2)).fill(0);
  }

  get isRated(): boolean {
    return this.game.rating !== null;
  }

  onEdit() { this.edit.emit(this.game); }
  onRemove() { this.remove.emit(this.game.id); }
}