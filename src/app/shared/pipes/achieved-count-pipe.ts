import { Pipe, PipeTransform } from '@angular/core';
import { SteamAchievement } from '../../core/services/steam';

@Pipe({ name: 'achievedCount' })
export class AchievedCountPipe implements PipeTransform {
  transform(achievements: SteamAchievement[]): number {
    return achievements.filter(a => a.achieved).length;
  }
}