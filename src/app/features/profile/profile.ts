import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { ProfileService, Profile as UserProfile } from '../../core/services/profile';
import { UserGame } from '../../core/services/games';
import { ToastService } from '../../core/services/toast';
import { AuthService } from '../../core/services/auth';
import { Navbar } from '../../shared/components/navbar/navbar';
import { LucideStar } from '@lucide/angular';
import { DecimalPipe, DatePipe } from '@angular/common';

function passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('newPassword')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, Navbar, DecimalPipe, DatePipe, LucideStar],
  templateUrl: './profile.html'
})
export class Profile implements OnInit {
  profile = signal<UserProfile | null>(null);
  favorites = signal<UserGame[]>([]);
  recent = signal<UserGame[]>([]);
  isLoading = signal(true);
  activeTab = signal<'profile' | 'password'>('profile');

  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  isProfileLoading = signal(false);
  isPasswordLoading = signal(false);

  constructor(
    private profileService: ProfileService,
    private authService: AuthService,
    private toastService: ToastService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.loadProfile();

    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern('(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{8,}')
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: passwordMatchValidator });
  }

  loadProfile() {
    this.isLoading.set(true);

    this.profileService.getProfile().subscribe({
      next: (profile) => {
        this.profile.set(profile);
        this.profileForm = this.fb.group({
          username: [profile.username, [
            Validators.minLength(3),
            Validators.maxLength(30),
            Validators.pattern('^[a-zA-Z0-9_-]+$')
          ]],
          avatarUrl: [profile.avatarUrl ?? '']
        });
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });

    this.profileService.getFavorites().subscribe({
      next: (games) => this.favorites.set(games)
    });

    this.profileService.getRecent().subscribe({
      next: (games) => this.recent.set(games)
    });
  }

  onUpdateProfile() {
    if (this.profileForm.invalid) return;
    this.isProfileLoading.set(true);

    this.profileService.updateProfile(this.profileForm.value).subscribe({
      next: (profile) => {
        this.profile.set(profile);
        this.isProfileLoading.set(false);
        this.toastService.success('Profile updated!');
        this.authService.updateCurrentUser({ username: profile.username });

        // Update the auth user signal so navbar updates immediately
        const currentUser = this.authService.currentUser();
        if (currentUser) {
          const updated = { ...currentUser, username: profile.username };
          this.authService.currentUser.set(updated);
          localStorage.setItem('auth_user', JSON.stringify(updated));
        }
      },
      error: (err) => {
        this.isProfileLoading.set(false);
        this.toastService.error(err.error ?? 'Failed to update profile.');
      }
    });
  }

  onUpdatePassword() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    this.isPasswordLoading.set(true);

    const { currentPassword, newPassword } = this.passwordForm.value;
    this.profileService.updatePassword({ currentPassword, newPassword }).subscribe({
      next: () => {
        this.isPasswordLoading.set(false);
        this.passwordForm.reset();
        this.toastService.success('Password updated!');
      },
      error: (err) => {
        this.isPasswordLoading.set(false);
        this.toastService.error(err.error ?? 'Failed to update password.');
      }
    });
  }

  get memberSince(): string {
    const date = this.profile()?.createdAt;
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  get avatarInitial(): string {
    return this.profile()?.username?.[0]?.toUpperCase() ?? '?';
  }

  get currentPassword() { return this.passwordForm.get('currentPassword')!; }
  get newPassword() { return this.passwordForm.get('newPassword')!; }
  get confirmPassword() { return this.passwordForm.get('confirmPassword')!; }
}