import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export interface IgdbGame {
  igdbId: number;
  steamAppId: number | null;
  title: string;
  coverUrl: string | null;
  releasedAt: string | null;
  rating: number | null;
}

@Injectable({ providedIn: 'root' })
export class IgdbService {
  private readonly url = `${environment.apiUrl}/igdb`;

  constructor(private http: HttpClient) {}

  search(query: string) {
    return this.http.get<IgdbGame[]>(`${this.url}/search`, {
      params: { query }
    });
  }
}