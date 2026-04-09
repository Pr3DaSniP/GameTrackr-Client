import { Component, Input, Output, EventEmitter } from '@angular/core';
import { UserGame } from '../../../core/services/games';

const STATUS_STYLES: Record<string, string> = {
  Playing:    'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  Completed:  'bg-green-500/20 text-green-300 border-green-500/30',
  PlanToPlay: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
  OnHold:     'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  Dropped:    'bg-red-500/20 text-red-300 border-red-500/30',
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
  templateUrl: './game-card.html'
})
export class GameCard {
  @Input({ required: true }) game!: UserGame;
  @Output() edit = new EventEmitter<UserGame>();
  @Output() remove = new EventEmitter<string>();

  get statusStyle() { return STATUS_STYLES[this.game.status] ?? ''; }
  get statusLabel() { return STATUS_LABELS[this.game.status] ?? this.game.status; }
  get hours() { return Math.round(this.game.playtimeMinutes / 60); }
  get stars() { return this.game.rating ? '★'.repeat(this.game.rating / 2) : null; }

  onEdit() { this.edit.emit(this.game); }
  onRemove() { this.remove.emit(this.game.id); }
}