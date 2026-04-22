import { Component, OnInit, signal } from '@angular/core';
import { GamesService, GameStatus, UserGame } from '../../core/services/games';
import { Navbar } from '../../shared/components/navbar/navbar';
import { StatsBar } from '../../shared/components/stats-bar/stats-bar';
import { GameCard } from '../../shared/components/game-card/game-card';
import { GameFormModal } from '../../shared/components/game-form-modal/game-form-modal';
import { computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideSearch, LucideX } from '@lucide/angular';
import { ToastService } from '../../core/services/toast';


type SortOption = 'recent' | 'title' | 'rating' | 'playtime';

@Component({
  selector: 'app-library',
  imports: [Navbar, StatsBar, GameCard, GameFormModal, FormsModule, LucideSearch, LucideX],
  templateUrl: './library.html'
})
export class Library implements OnInit {
  games = signal<UserGame[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);
  selectedGame = signal<UserGame | null>(null);

  // Filters
  searchQuery = signal<string>('');
  activeStatus = signal<GameStatus | 'All'>('All');
  activeSort = signal<SortOption>('recent');

  readonly statuses: { value: GameStatus | 'All'; label: string }[] = [
    { value: 'All',        label: 'All' },
    { value: 'Playing',    label: 'Playing' },
    { value: 'Completed',  label: 'Completed' },
    { value: 'PlanToPlay', label: 'Plan to play' },
    { value: 'OnHold',     label: 'On hold' },
    { value: 'Dropped',    label: 'Dropped' },
  ];

  readonly sorts: { value: SortOption; label: string }[] = [
    { value: 'recent',   label: 'Recent' },
    { value: 'title',    label: 'Title' },
    { value: 'rating',   label: 'Rating' },
    { value: 'playtime', label: 'Playtime' },
  ];

  filteredGames = computed(() => {
    let result = this.games();

    // Filter by status
    if (this.activeStatus() !== 'All') {
      result = result.filter(g => g.status === this.activeStatus());
    }

    // Filter by search query
    if (this.searchQuery().trim()) {
      const q = this.searchQuery().toLowerCase();
      result = result.filter(g => g.title.toLowerCase().includes(q));
    }

    // Sort
    switch (this.activeSort()) {
      case 'title':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'rating':
        result = [...result].sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
        break;
      case 'playtime':
        result = [...result].sort((a, b) => b.playtimeMinutes - a.playtimeMinutes);
        break;
      case 'recent':
      default:
        result = [...result].sort((a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
        break;
    }

    return result;
  });

  constructor(private gamesService: GamesService, private toastService: ToastService) {}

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

  setStatus(status: GameStatus | 'All') {
    this.activeStatus.set(status);
  }

  setSort(sort: SortOption) {
    this.activeSort.set(sort);
  }

  clearSearch() {
    this.searchQuery.set('');
  }

  openEditModal(game: UserGame) {
    this.selectedGame.set(game);
  }

  closeEditModal() {
    this.selectedGame.set(null);
  }

  onGameUpdated(updatedGame: UserGame) {
    this.games.update(games =>
      games.map(g => g.id === updatedGame.id ? updatedGame : g)
    );
    this.closeEditModal();
    this.toastService.success('Change saved!');
  }

  removeGame(id: string) {
    this.gamesService.removeGame(id).subscribe({
      next: () => {
        this.games.update(games => games.filter(g => g.id !== id));
        this.toastService.success('Game removed from your library!');
      },
      error: () => {
        this.toastService.error('Failed to remove the game.');
      }
    });
  }
}