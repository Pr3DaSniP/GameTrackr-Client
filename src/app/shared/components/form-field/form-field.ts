import { Component, Input } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <div class="mb-4">
      <label [for]="id" class="block text-sm font-medium text-gray-300 mb-1.5">
        {{ label }}
      </label>

      <div class="relative">
        <input
          [id]="id"
          [type]="currentType"
          [formControl]="$any(control)"
          [autocomplete]="autocomplete"
          [placeholder]="placeholder"
          class="w-full bg-gray-800 border rounded-lg px-4 py-2.5 text-white placeholder-gray-500 text-sm
                 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition
                 {{ type === 'password' ? 'pr-10' : '' }}
                 {{ control.invalid && control.touched ? 'border-red-500' : 'border-gray-700' }}"
        />

        @if (type === 'password') {
          <button
            type="button"
            (click)="toggleVisibility()"
            class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition">
            @if (isVisible) {
              <!-- Eye off -->
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
              </svg>
            } @else {
              <!-- Eye -->
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            }
          </button>
        }
      </div>

      @if (control.invalid && control.touched) {
        <p class="mt-1.5 text-xs text-red-400">
          <ng-content />
        </p>
      }
    </div>
  `
})
export class FormField {
  @Input({ required: true }) id!: string;
  @Input({ required: true }) label!: string;
  @Input({ required: true }) control!: AbstractControl;
  @Input() type = 'text';
  @Input() autocomplete = 'off';
  @Input() placeholder = '';

  isVisible = false;

  get currentType(): string {
    return this.type === 'password' && this.isVisible ? 'text' : this.type;
  }

  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }
}