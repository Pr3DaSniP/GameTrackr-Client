import { Component, Input } from '@angular/core';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { LucideEye, LucideEyeOff } from '@lucide/angular';

@Component({
  selector: 'app-form-field',
  imports: [ReactiveFormsModule, LucideEye, LucideEyeOff],
  templateUrl: './form-field.html',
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