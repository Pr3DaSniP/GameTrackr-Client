import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgdbService, IgdbGame } from '../../core/services/igdb';
import { Navbar } from '../../shared/components/navbar/navbar';
import { debounceTime, distinctUntilChanged, Subject, switchMap, catchError, of } from 'rxjs';
import { DecimalPipe, SlicePipe } from '@angular/common';
import { GameFormModal } from '../../shared/components/game-form-modal/game-form-modal';


@Component({
  selector: 'app-search',
  imports: [FormsModule, Navbar, GameFormModal, SlicePipe, DecimalPipe],
  templateUrl: './search.html'
})
export class Search {
  query = '';
  results = signal<IgdbGame[]>([]);
  isLoading = signal(false);
  selectedGame = signal<IgdbGame | null>(null);
  addedGames = signal<Set<number>>(new Set());

  private search$ = new Subject<string>();

  constructor(private igdbService: IgdbService) {
    // Debounce — wait 400ms after typing stops before calling the API
    this.search$.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(query => {
        if (!query.trim()) {
          this.results.set([]);
          return of([]);
        }
        this.isLoading.set(true);
        return this.igdbService.search(query).pipe(
          catchError(() => of([]))
        );
      })
    ).subscribe(results => {
      this.results.set(results);
      this.isLoading.set(false);
    });
  }

  onQueryChange() {
    this.search$.next(this.query);
  }

  openModal(game: IgdbGame) {
    this.selectedGame.set(game);
  }

  closeModal() {
    this.selectedGame.set(null);
  }

  onGameAdded() {
    const game = this.selectedGame();
    if (game) {
      this.addedGames.update(set => new Set([...set, game.igdbId]));
    }
    this.closeModal();
  }

  isAdded(igdbId: number): boolean {
    return this.addedGames().has(igdbId);
  }
}