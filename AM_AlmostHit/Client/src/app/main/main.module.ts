import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PrimengSharedModule } from 'app/primeng-shared.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from '@core/interceptores/auth.interceptor';
import { SharedModule } from '@shared/shared.module';
import { SearchModule } from '@search/search.module';
import { TilesModule } from '@tiles/tiles.module';
import { RouterModule } from '@angular/router';
import { PanelModule } from 'primeng/panel';
import { NewSafetyIncidentComponent } from './components/new-safety-incident/new-safety-incident.component';
import { SafetyManagerComponent } from './components/safety-manager/safety-manager.component';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { CalendarModule } from 'primeng/calendar';
import { SelectButtonModule } from 'primeng/selectbutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { SafetyMainComponent } from './components/safety-main/safety-main.component';
import { SafetyResponsibleComponent } from './components/safety-responsible/safety-responsible.component';
import { FixActionComponent } from './components/fix-action/fix-action.component';
import { TableOfIncidentsComponent } from './components/table-of-incidents/table-of-incidents.component';
import { EnumDescPipe } from './pipes/enum-desc.pipe';




@NgModule({
  declarations: [
    NewSafetyIncidentComponent,
    SafetyManagerComponent,
    SafetyMainComponent,
    SafetyResponsibleComponent,
    FixActionComponent,
    TableOfIncidentsComponent,
    EnumDescPipe
    
  ],
  imports: [
    CommonModule,
    PrimengSharedModule,
    SharedModule,
    TilesModule,
    SearchModule,
    RouterModule,
    PanelModule,
    CheckboxModule,
    InputTextareaModule,
    CalendarModule,
    SelectButtonModule,
    InputNumberModule,
  ],
  exports: [],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    EnumDescPipe
  ]
})
export class MainModule { }
