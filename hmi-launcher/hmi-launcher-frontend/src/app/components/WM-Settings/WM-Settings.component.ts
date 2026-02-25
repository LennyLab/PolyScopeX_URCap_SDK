import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

const WM_HMI_URL_KEY = 'wm_hmi_url';
const WM_HMI_URL_DEFAULT = 'http://192.168.1.10:1010';

@Component({
  selector: 'wm-hmi-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './WM-Settings.component.html',
  styleUrls: ['./WM-Settings.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WMSettingsComponent {
  url = WM_HMI_URL_DEFAULT;
  status = '';

  constructor() {
    const stored = (localStorage.getItem(WM_HMI_URL_KEY) || '').trim();
    this.url = stored || WM_HMI_URL_DEFAULT;
  }

  save(): void {
    const u = (this.url || '').trim();
    if (!this.isHttpUrl(u)) {
      this.status = 'Invalid URL. Use http:// or https://';
      return;
    }
    localStorage.setItem(WM_HMI_URL_KEY, u);
    this.status = 'Saved.';
  }

  resetDefault(): void {
    this.url = WM_HMI_URL_DEFAULT;
    localStorage.setItem(WM_HMI_URL_KEY, WM_HMI_URL_DEFAULT);
    this.status = 'Reset to default.';
  }

  private isHttpUrl(s: string): boolean {
    try {
      const u = new URL(s);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  }
}