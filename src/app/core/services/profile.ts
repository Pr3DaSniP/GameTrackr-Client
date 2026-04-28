import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { UserGame } from './games';

export interface ProfileStats {
  totalGames: number;
  playing: number;
  completed: number;
  onHold: number;
  dropped: number;
  planToPlay: number;
  totalHours: number;
  averageRating: number | null;
}

export interface Profile {
  userId: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  steamId: string | null;
  createdAt: string;
  stats: ProfileStats;
}

export interface UpdateProfileRequest {
  username?: string;
  avatarUrl?: string;
}

export interface UpdatePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly url = `${environment.apiUrl}/profile`;

  constructor(private http: HttpClient) {}

  getProfile() {
    return this.http.get<Profile>(this.url);
  }

  updateProfile(request: UpdateProfileRequest) {
    return this.http.put<Profile>(this.url, request);
  }

  updatePassword(request: UpdatePasswordRequest) {
    return this.http.put(`${this.url}/password`, request);
  }

  getFavorites() {
    return this.http.get<UserGame[]>(`${this.url}/favorites`);
  }

  getRecent() {
    return this.http.get<UserGame[]>(`${this.url}/recent`);
  }

  deleteAccount() {
    return this.http.delete(`${this.url}/me`);
  }
}