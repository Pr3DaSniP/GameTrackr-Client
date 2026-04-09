import { Component, OnInit, signal } from '@angular/core';
import { GamesService, UserGame } from '../../core/services/games';
import { Navbar } from '../../shared/components/navbar/navbar';
import { StatsBar } from '../../shared/components/stats-bar/stats-bar';
import { GameCard } from '../../shared/components/game-card/game-card';
import { EditGameModal } from '../../shared/components/edit-game-modal/edit-game-modal';

@Component({
  selector: 'app-library',
  imports: [Navbar, StatsBar, GameCard, EditGameModal],
  templateUrl: './library.html'
})
export class Library implements OnInit {
  games = signal<UserGame[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);
  selectedGame = signal<UserGame | null>(null);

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

  openEditModal(game: UserGame) {
    this.selectedGame.set(game);
  }

  closeEditModal() {
    this.selectedGame.set(null);
  }

  onGameUpdated(updatedGame: UserGame) {
    // Replace the game in the list without reloading from API
    this.games.update(games =>
      games.map(g => g.id === updatedGame.id ? updatedGame : g)
    );
    this.closeEditModal();
  }

  removeGame(id: string) {
    this.gamesService.removeGame(id).subscribe({
      next: () => this.games.update(games => games.filter(g => g.id !== id))
    });
  }
}