import { Component, OnInit, signal } from '@angular/core';
import { GamesService, UserGame } from '../../core/services/games';
import { Navbar } from '../../shared/components/navbar/navbar';
import { StatsBar } from '../../shared/components/stats-bar/stats-bar';
import { GameCard } from '../../shared/components/game-card/game-card';

@Component({
  selector: 'app-library',
  imports: [Navbar, StatsBar, GameCard],
  templateUrl: './library.html'
})
export class Library implements OnInit {
  games = signal<UserGame[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  constructor(private gamesService: GamesService) {}

  ngOnInit() {
    this.gamesService.getLibrary().subscribe({
      next: (games) => {
        this.games.set(games);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to load your library.');
        this.isLoading.set(false);
      }
    });
  }

  removeGame(id: string) {
    this.gamesService.removeGame(id).subscribe({
      next: () => this.games.update(games => games.filter(g => g.id !== id))
    });
  }
}