import { ChangeDetectionStrategy, Component } from '@angular/core';

const WM_HMI_URL_KEY = 'wm_hmi_url';
const WM_HMI_URL_DEFAULT = 'http://192.168.1.10:1010';

@Component({
  selector: 'wm-open-hmi',
  templateUrl: './WM.component.html',
  styleUrls: ['./WM.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WMComponent {
  url = WM_HMI_URL_DEFAULT;
  status = 'Opening…';

  constructor() {
    const stored = (localStorage.getItem(WM_HMI_URL_KEY) || '').trim();
    this.url = stored || WM_HMI_URL_DEFAULT;

    // Redirection immédiate dès que l’écran sidebar est affiché
    setTimeout(() => this.redirect(), 0);
  }

  redirect(): void {
    this.status = `Redirecting to ${this.url}`;

    try {
      window.location.assign(this.url);
      return;
    } catch {
      // fallback
    }

    try {
      window.open(this.url, '_self');
      return;
    } catch {
      // fallback
    }

    this.status = 'Redirect blocked by runtime policy.';
  }

  // Optionnel: recharger depuis storage si tu reviens sur la sidebar
  reloadUrl(): void {
    const stored = (localStorage.getItem(WM_HMI_URL_KEY) || '').trim();
    this.url = stored || WM_HMI_URL_DEFAULT;
    this.status = `Loaded: ${this.url}`;
  }
}