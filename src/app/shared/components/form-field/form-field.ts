import { Component, Input } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="mb-4">
      <label [for]="id" class="block text-sm font-medium text-gray-300 mb-1.5">
        {{ label }}
      </label>
      <input
        [id]="id"
        [type]="type"
        [formControl]="$any(control)"
        [autocomplete]="autocomplete"
        [placeholder]="placeholder"
        class="w-full bg-gray-800 border rounded-lg px-4 py-2.5 text-white placeholder-gray-500 text-sm
               focus:outline-none focus:ring-2 focus:ring-indigo-500 transition
               {{ control.invalid && control.touched ? 'border-red-500' : 'border-gray-700' }}"
      />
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
}