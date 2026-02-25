import { DoBootstrap, Injector, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WMComponent } from './components/WM/WM.component';
import { WMSettingsComponent } from './components/WM-Settings/WM-Settings.component';

import { UIAngularComponentsModule } from '@universal-robots/ui-angular-components';
import { BrowserModule } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { HttpBackend, HttpClientModule } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import {MultiTranslateHttpLoader} from 'ngx-translate-multi-http-loader';
import { PATH } from '../generated/contribution-constants';
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";

import './app/wm.behavior';

export const httpLoaderFactory = (http: HttpBackend) =>
    new MultiTranslateHttpLoader(http, [
      { prefix: PATH + '/assets/i18n/', suffix: '.json' },
      { prefix: './ui/assets/i18n/', suffix: '.json' },
    ]);

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,

    // tes modules UR + i18n si tu les utilises
    UIAngularComponentsModule,
    HttpClientModule,
    TranslateModule.forRoot({
      loader: { provide: TranslateLoader, useFactory: httpLoaderFactory, deps: [HttpBackend] },
      useDefaultLang: false,
    }),

    // IMPORTANT: composants standalone ici
    WMComponent,
    WMSettingsComponent
  ],
})
export class AppModule implements DoBootstrap {
  constructor(private injector: Injector) {}

  ngDoBootstrap() {
    const openEl = createCustomElement(WMComponent, { injector: this.injector });
    if (!customElements.get('willemin-macodel-open-hmi')) {
      customElements.define('willemin-macodel-open-hmi', openEl);
    }

    const settingsEl = createCustomElement(WMSettingsComponent, { injector: this.injector });
    if (!customElements.get('willemin-macodel-hmi-settings')) {
      customElements.define('willemin-macodel-hmi-settings', settingsEl);
    }
  }
}