import { Component, Input, computed, signal } from '@angular/core';
import { UserGame, GameStatus } from '../../../core/services/games';

@Component({
  selector: 'app-stats-bar',
  templateUrl: './stats-bar.html'
})
export class StatsBar {
  @Input({ required: true }) games: UserGame[] = [];

  get total() { return this.games.length; }
  get playing() { return this.games.filter(g => g.status === 'Playing').length; }
  get completed() { return this.games.filter(g => g.status === 'Completed').length; }
  get planToPlay() { return this.games.filter(g => g.status === 'PlanToPlay').length; }
  get totalHours() { return Math.round(this.games.reduce((acc, g) => acc + g.playtimeMinutes, 0) / 60); }
}