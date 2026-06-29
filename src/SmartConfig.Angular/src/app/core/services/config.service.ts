import { Injectable } from '@angular/core';

declare global {
  interface Window {
    __env?: { apiUrl: string };
  }
}

@Injectable({ providedIn: 'root' })
export class ConfigService {
  readonly apiUrl: string;

  constructor() {
    this.apiUrl = window.__env?.apiUrl || 'https://localhost:5111';
  }
}
