import { Component } from '@angular/core';
import { ToastService } from '../../../core/services/toast';
import { LucideCheck, LucideX, LucideInfo } from '@lucide/angular';

@Component({
  selector: 'app-toast',
  imports: [LucideCheck, LucideX, LucideInfo],
  templateUrl: './toast.html'
})
export class ToastComponent {
  constructor(public toastService: ToastService) {}
}