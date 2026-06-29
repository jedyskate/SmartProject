import { Component, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { UserConfig, UserConfigStatus } from '../../../core/models/user-config.model';

@Component({
  selector: 'app-user-config-search',
  imports: [FormsModule, RouterLink, DatePipe],
  templateUrl: './user-config-search.html'
})
export class UserConfigSearch implements OnInit {
  protected searchName = '';
  protected searchIdentifier = '';
  protected searchStatus: UserConfigStatus | '' = '';

  protected readonly configs = signal<UserConfig[]>([]);
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  private readonly statusOptions: UserConfigStatus[] = ['Active', 'Inactive', 'Deleted'];

  constructor(private readonly api: ApiService) {}

  ngOnInit(): void {
    this.search();
  }

  search(): void {
    this.loading.set(true);
    this.error.set(null);

    const query: any = {
      pagination: { page: 1, pageSize: 50 }
    };
    if (this.searchIdentifier.trim()) query.identifier = this.searchIdentifier.trim();
    if (this.searchName.trim()) query.name = this.searchName.trim();
    if (this.searchStatus) query.status = this.searchStatus;

    this.api.searchUserConfigs(query).subscribe({
      next: result => {
        this.configs.set(result.response?.results || []);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err.message || 'Failed to load user configs');
        this.loading.set(false);
      }
    });
  }

  protected getStatusClass(status: string): string {
    switch (status) {
      case 'Active': return 'badge badge-success';
      case 'Inactive': return 'badge badge-secondary';
      case 'Deleted': return 'badge badge-danger';
      default: return 'badge';
    }
  }
}
