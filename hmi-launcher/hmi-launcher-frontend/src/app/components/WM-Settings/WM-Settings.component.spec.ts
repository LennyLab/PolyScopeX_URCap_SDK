import {ComponentFixture, TestBed} from '@angular/core/testing';
import { WmSettingsComponent} from "./WmSettings.component";
import {TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {Observable, of} from "rxjs";

describe('WmSettingsComponent', () => {
  let fixture: ComponentFixture<WmSettingsComponent>;
  let component: WmSettingsComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WmSettingsComponent],
      imports: [TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader, useValue: {
            getTranslation(): Observable<Record<string, string>> {
              return of({});
            }
          }
        }
      })],
    }).compileComponents();

    fixture = TestBed.createComponent(WmSettingsComponent);
    component = fixture.componentInstance;
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
