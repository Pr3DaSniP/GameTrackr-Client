import { Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-white tracking-tight">
        Game<span class="text-indigo-500">Trackr</span>
      </h1>
      <p class="text-gray-400 mt-2 text-sm">Track your gaming journey</p>
    </div>
  `
})
export class Logo {}