import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export type GameStatus = 'PlanToPlay' | 'Playing' | 'OnHold' | 'Completed' | 'Dropped';

export interface UserGame {
  id: string;
  gameId: string;
  title: string;
  coverUrl: string | null;
  status: GameStatus;
  rating: number | null;
  playtimeMinutes: number;
  notes: string | null;
  startedAt: string | null;
  completedAt: string | null;
  updatedAt: string;
  steamAppId: number | null;
  igdbId: number | null;
}

export interface AddUserGameRequest {
  igdbId: number | null;
  steamAppId: number | null;
  title: string;
  coverUrl: string | null;
  releasedAt: string | null;
  status: GameStatus;
  rating: number | null;
  playtimeMinutes: number;
  notes: string | null;
  startedAt: string | null;
  completedAt: string | null;
}

export interface UpdateUserGameRequest {
  status: GameStatus;
  rating: number | null;
  playtimeMinutes: number;
  notes: string | null;
  startedAt: string | null;
  completedAt: string | null;
}

@Injectable({ providedIn: 'root' })
export class GamesService {
  private readonly url = `${environment.apiUrl}/usergames`;

  constructor(private http: HttpClient) {}

  getLibrary() {
    return this.http.get<UserGame[]>(this.url);
  }

  addGame(request: AddUserGameRequest) {
    return this.http.post<UserGame>(this.url, request);
  }

  updateGame(id: string, request: UpdateUserGameRequest) {
    return this.http.put<UserGame>(`${this.url}/${id}`, request);
  }

  removeGame(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }
}