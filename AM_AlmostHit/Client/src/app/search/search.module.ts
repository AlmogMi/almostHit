import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { StoreModule } from '@ngrx/store';
import * as fromSearch from './state';
import * as fromSearchForm from './state/reducers/search-form.reducer';
import * as fromSearchToolbar from './state/reducers/search-toolbar.reducer';
import { State } from './state/index';

import { SearchToolbarComponent } from './components/toolbar/search-toolbar.component';
import { PrimengSharedModule } from '../primeng-shared.module';
import { SearchFormComponent } from './components/search-form/search-form.component';
import { SearchFormItemComponent } from './components/search-form/item/search-form-item.component';
import { MgntApprovalSearchFormComponent } from './components/forms/mgnt-approval/mgnt-approval-search-form.component';
import { Print1SearchFormComponent } from './components/forms/print1/print1-search-form.component';
import { HomeSearchFormComponent } from './components/forms/home/home-search-form.component';
import { SapIntSearchFormComponent } from './components/forms/sap-int/sap-int-search-form.component';
import { SearchTriggerButtonComponent } from '@search/components/toolbar/trigger-button/search-trigger-button.component';



@NgModule({
  declarations: [
    SearchFormComponent,
    SearchFormItemComponent,
    SearchToolbarComponent,
    SearchTriggerButtonComponent,
    Print1SearchFormComponent,
    MgntApprovalSearchFormComponent,
    HomeSearchFormComponent,
    SapIntSearchFormComponent],
  imports: [
    CommonModule,
    SharedModule,
    PrimengSharedModule,
     StoreModule.forFeature('search', fromSearch.reducers, { metaReducers: fromSearch.metaReducers }),
     //StoreModule.forFeature('searchForm', fromSearchForm.reducer),
     //StoreModule.forFeature('searchToolbar', fromSearchToolbar.reducer)
  ],
  exports: [
    SearchToolbarComponent,
    SearchTriggerButtonComponent
  ]
})
export class SearchModule { }
