import { NgModule } from '@angular/core';

import { CardModule } from 'primeng/card';
import { SidebarModule } from 'primeng/sidebar';
import { TooltipModule } from 'primeng/tooltip';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { DropdownModule } from 'primeng/dropdown';
import { CalendarModule } from 'primeng/calendar';
import { TableModule } from 'primeng/table';
import { TreeModule } from 'primeng/tree';
import { DialogModule } from 'primeng/dialog';
import { ChartModule } from 'primeng/chart';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';
import { RadioButtonModule } from 'primeng/radiobutton';
import { CheckboxModule } from 'primeng/checkbox';
import {AutoCompleteModule } from 'primeng/autocomplete'
import {FileUploadModule } from 'primeng/fileupload'

const primengModules = [
  CardModule,
  SidebarModule,
  TooltipModule,
  OverlayPanelModule,
  DropdownModule,
  CalendarModule,
  TableModule,
  TreeModule,
  DialogModule,
  ChartModule,
  InputTextModule,
  MultiSelectModule,
  RadioButtonModule,
  CheckboxModule,
  AutoCompleteModule,
  FileUploadModule
]

@NgModule({
  declarations: [],
  imports: [...primengModules],
  exports: [...primengModules]
})
export class PrimengSharedModule { }
