import { Component, signal, inject, input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { UserConfig, UserConfigStatus, UpsertUserConfigCommand } from '../../../core/models/user-config.model';

@Component({
  selector: 'app-user-config-form',
  imports: [FormsModule],
  templateUrl: './user-config-form.html'
})
export class UserConfigForm implements OnInit {
  private readonly api = inject(ApiService);
  private readonly router = inject(Router);

  protected readonly identifier = input<string>();

  protected readonly isEdit = signal(false);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);

  protected model: UserConfig = this.emptyModel();

  protected readonly statuses: UserConfigStatus[] = ['Active', 'Inactive', 'Deleted'];

  ngOnInit(): void {
    const id = this.identifier();
    if (id) {
      this.isEdit.set(true);
      this.loadConfig(id);
    }
  }

  private emptyModel(): UserConfig {
    return {
      identifier: '',
      name: '',
      status: 'Active',
      userPreferences: {
        language: '',
        notificationType: { email: false, sms: false },
        userNotifications: { newsLetter: false, billings: false },
      },
      userSettings: [],
    };
  }

  private loadConfig(identifier: string): void {
    this.loading.set(true);
    this.api.getUserConfig({
      identifier,
      options: { returnPreferences: true, returnSettings: true }
    }).subscribe({
      next: result => {
        const config = result.response;
        this.model = {
          identifier: config.identifier,
          name: config.name,
          status: config.status,
          userPreferences: config.userPreferences ?? {
            language: '',
            notificationType: { email: false, sms: false },
            userNotifications: { newsLetter: false, billings: false },
          },
          userSettings: config.userSettings ?? [],
        };
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err.message || 'Failed to load user config');
        this.loading.set(false);
      }
    });
  }

  save(): void {
    if (!this.model.identifier.trim() || !this.model.name.trim()) return;

    this.saving.set(true);
    this.error.set(null);

    const command: UpsertUserConfigCommand = {
      identifier: this.model.identifier,
      name: this.model.name,
      status: this.model.status,
      userPreferences: this.model.userPreferences,
      userSettings: this.model.userSettings,
      options: {
        upsertPreferences: true,
        upsertSettings: true,
        returnPreferences: true,
        returnSettings: true,
      }
    };

    this.api.upsertUserConfig(command).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/user-configs/search']);
      },
      error: err => {
        this.error.set(err.message || 'Failed to save user config');
        this.saving.set(false);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/user-configs/search']);
  }
}
