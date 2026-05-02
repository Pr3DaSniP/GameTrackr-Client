import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideGamepad2, LucideBarChart2, LucideStar,
         LucideSearch, LucideList } from '@lucide/angular';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, LucideGamepad2, LucideBarChart2, LucideStar,
            LucideSearch, LucideList],
  templateUrl: './landing.html'
})
export class Landing {
  features = [
    {
      icon: 'gamepad',
      title: 'Track your games',
      description: 'Keep track of every game you play — in progress, completed, dropped or planned.'
    },
    {
      icon: 'search',
      title: 'Search IGDB',
      description: 'Search from a database of thousands of games powered by IGDB.'
    },
    {
      icon: 'steam',
      title: 'Steam import',
      description: 'Connect your Steam account and import your entire library in one click.'
    },
    {
      icon: 'star',
      title: 'Rate & review',
      description: 'Give your personal rating and notes to every game you play.'
    },
    {
      icon: 'chart',
      title: 'Stats & insights',
      description: 'See your gaming stats — total hours, completion rate, favorite genres.'
    },
    {
      icon: 'list',
      title: 'Achievements',
      description: 'Track your Steam achievements progress directly in your library.'
    },
  ];

  exampleGames = [
            { title: 'Elden Ring', status: 'Completed', color: 'bg-green-500/20 text-green-300 border-green-500/30',
              cover: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg' },
            { title: 'Baldur\'s Gate 3', status: 'Playing', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
              cover: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co670h.webp' },
            { title: 'Hades', status: 'Completed', color: 'bg-green-500/20 text-green-300 border-green-500/30',
              cover: 'https://images.igdb.com/igdb/image/upload/t_cover_big/cob9kr.webp' },
            { title: 'Cyberpunk 2077', status: 'On hold', color: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
              cover: 'https://images.igdb.com/igdb/image/upload/t_cover_big/coaih8.webp' }
          ]; 
}