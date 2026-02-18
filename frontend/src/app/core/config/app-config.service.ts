import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  config = signal<any>(null);

  constructor(private http: HttpClient) {}

  async load(): Promise<void> {
  try {
    const cfg = await firstValueFrom(
      this.http.get<any>('assets/config/app-config.json')
    );
    this.config.set(cfg);
  } catch (e) {
    console.error('Config load failed, using defaults', e);
    this.config.set({}); // fallback
  }
}


}
