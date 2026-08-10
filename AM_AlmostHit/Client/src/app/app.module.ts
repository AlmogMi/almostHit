import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, LOCALE_ID, ErrorHandler } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import localeHe from '@angular/common/locales/he';

import { PrimengSharedModule } from './primeng-shared.module';
import { AppRoutingModule } from './app-routing.module';
import { CoreModule } from './core/core.module';
import { SharedModule } from './shared/shared.module';
import { ExamplesModule } from './examples/examples.module';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';

/* --- NgRx & State Related --- */
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { StoreRouterConnectingModule, RouterStateSerializer, DefaultRouterStateSerializer } from '@ngrx/router-store';
import { reducers, metaReducers, effects } from './state';
import { CustomSerializer } from './state/utils/custom-router-state-serializer';
import * as fromRouter from './state/reducers/router.reducer';

import { environment } from '../environments/environment';
import { APP_INITIALIZER } from '@angular/core';
import { UsageService, insertUsage } from './core/services/usage.service';
import { TilesModule } from '@tiles/tiles.module';
import { EffectsModule } from '@ngrx/effects';
import { GlobalErrorInterceptor } from '@core/interceptores/global-error.interceptor';
import { MainModule } from './main/main.module';

registerLocaleData(localeHe);

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent
  ],
  imports: [
    MainModule,
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule,
    PrimengSharedModule,
    AppRoutingModule,
    CoreModule,
    SharedModule,
    ExamplesModule,
    StoreModule.forRoot(reducers, { metaReducers, runtimeChecks: { strictStateImmutability: true, strictActionImmutability: true } }),
    EffectsModule.forRoot(effects),
    !environment.production ? StoreDevtoolsModule.instrument({ name: 'IAI', maxAge: 30 }) : [],
    StoreRouterConnectingModule.forRoot({ serializer: DefaultRouterStateSerializer, stateKey: 'router' })
  ],
  providers: [
    { provide: RouterStateSerializer, useClass: CustomSerializer },
    { provide: LOCALE_ID, useValue: 'he' },
    {
      provide: APP_INITIALIZER,
      useFactory: insertUsage,
      deps: [UsageService],
      multi: true
    },
    { provide: ErrorHandler, useClass: GlobalErrorInterceptor}
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
