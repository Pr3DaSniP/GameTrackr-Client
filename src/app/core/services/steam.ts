import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface SteamGame {
  appId: number;
  name: string;
  playtimeForever: number;
}

export interface SteamAchievement {
  apiName: string;
  name: string;
  description: string;
  achieved: boolean;
  unlockTime: string | null;
}

export interface SteamImportResult {
  imported: number;
  skipped: number;
  failed: number;
}

@Injectable({ providedIn: 'root' })
export class SteamService {
  private readonly url = `${environment.apiUrl}/steam`;

  constructor(private http: HttpClient) {}

  connect(steamId: string) {
    return this.http.post<{ steamId: string }>(`${this.url}/connect`, { steamId });
  }

  disconnect() {
    return this.http.delete(`${this.url}/disconnect`);
  }

  getGames() {
    return this.http.get<SteamGame[]>(`${this.url}/games`);
  }

  importGames() {
    return this.http.post<SteamImportResult>(`${this.url}/import`, {});
  }

  getAchievements(appId: number) {
    return this.http.get<SteamAchievement[]>(`${this.url}/achievements/${appId}`);
  }

  refreshAchievements(appId: number) {
    return this.http.delete(`${this.url}/achievements/${appId}/cache`);
  }
}