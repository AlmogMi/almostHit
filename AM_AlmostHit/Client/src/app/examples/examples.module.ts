import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PrimengSharedModule } from '../primeng-shared.module';

import { ExamplesRoutingModule } from './examples-routing.module';
import { SharedModule } from '@shared/shared.module';
import { RouterModule } from '@angular/router';


import { DirectionApprovalComponent } from './components/direction-approval/direction-approval.component';
import { SearchResultsComponent } from './components/search-results/search-results.component';
import { SearchResultTableComponent } from './components/search-results/table/search-result-table.component';
import { SapIntTableComponent } from './components/sap-int/table/sap-int-table.component';
import { SapIntFormCreateComponent } from './components/sap-int/form-create/sap-int-form-create.component';
import { SapIntFormUpdateComponent } from './components/sap-int/form-update/sap-int-form-update.component';
import { SapIntFormDeleteComponent } from './components/sap-int/form-delete/sap-int-form-delete.component';
import { ExampleFormsComponent } from './components/forms/example-forms.component';
import { FormValidationComponent } from './components/forms/form-validation/form-validation.component';
import { FormTwoPartsComponent } from './components/forms/form-two-parts/form-two-parts.component';
import { SearchModule } from '../search/search.module';
import { MessagesComponent } from './components/messages/messages.component';

import { TieredMenuModule } from 'primeng/tieredmenu';
import { ToastModule } from 'primeng/toast';
import { FilesComponent } from './components/files/files.component';
import { FileUploadComponent } from './components/files/file-upload/file-upload.component';
import { FileDownloadComponent } from './components/files/file-download/file-download.component';
import { OrgUnitsComponent } from './components/org-units/org-units.component';

const primengModules = [
  TieredMenuModule,
  ToastModule
];

@NgModule({
  declarations: [
    DirectionApprovalComponent,
    SearchResultsComponent,
    SearchResultTableComponent,
    SapIntTableComponent,
    SapIntFormCreateComponent,
    SapIntFormDeleteComponent,
    SapIntFormUpdateComponent,
    ExampleFormsComponent,
    FormValidationComponent,
    FormTwoPartsComponent,
    MessagesComponent,
    FilesComponent,
    FileUploadComponent,
    FileDownloadComponent,
    OrgUnitsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PrimengSharedModule,
    ...primengModules,
    RouterModule,
    ExamplesRoutingModule,
    SharedModule,
    SearchModule
  ],
  exports: [
    SearchResultsComponent,
    SearchResultTableComponent,
    SapIntTableComponent,
    DirectionApprovalComponent,
    ExampleFormsComponent
  ]
})
export class ExamplesModule { }


