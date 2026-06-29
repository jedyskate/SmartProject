import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-hello-world',
  imports: [FormsModule],
  templateUrl: './hello-world.html'
})
export class HelloWorld {
  protected name = '';
  protected readonly response = signal<string | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly loading = signal(false);

  constructor(private readonly api: ApiService) {}

  sayHello(): void {
    if (!this.name.trim()) return;

    this.loading.set(true);
    this.error.set(null);
    this.response.set(null);

    this.api.helloWorld(this.name).subscribe({
      next: result => {
        this.response.set(result.response);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err.message || 'Failed to say hello');
        this.loading.set(false);
      }
    });
  }
}
