import { Component, OnInit } from '@angular/core';
import { SearchItemBase, SearchItemDate, SearchItemTextBox, SearchItemDropdown } from '../../../models/search-item.model';
import { Router } from '@angular/router';
import { SapIntQuery } from '../../../models/sap-int-query.model';
import { InterfaceDirectionUtils } from '../../../enums/interface-direction.enum';
import * as fromSearch from '@search/state';
import * as searcFormActions from '../../../state/actions/search-form.actions';
import * as searchToolbarActions from '../../../state/actions/search-toolbar.actions';

import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';


@Component({
  selector: 'search-sap-int-search-form',
  templateUrl: './sap-int-search-form.component.html',
  styleUrls: ['./sap-int-search-form.component.scss']
})
export class SapIntSearchFormComponent  {
  formValue$: Observable<SapIntQuery>;

  constructor(
    private store:  Store<fromSearch.State> ,
    private router: Router) { }

  ngOnInit() {
    this.formValue$ = this.store.select(fromSearch.getSearchFormResultQuery);
  }


  searchItems: SearchItemBase<any>[] = this.getSearchItems();

  formCancel() {
    this.store.dispatch(new searchToolbarActions.CloseSearchMenu());
  }

  formSubmit(resultQuery: SapIntQuery) {
    console.debug(resultQuery);
    this.store.dispatch(new searcFormActions.SetResultQuery({resultQuery}));
    this.store.dispatch(new searchToolbarActions.CloseSearchMenu());
    this.router.navigate(['sapint']);
  }

  getSearchItems(): SearchItemBase<any>[] {
    return [
      new SearchItemTextBox({
        key: 'interfaceGroup',
        label: 'קבוצת ממשקים',
        type: 'text',
        order: 1
      }),
      new SearchItemTextBox({
        key: 'interfaceResponsible',
        label: 'אחראי ממשק',
        type: 'text',
        order: 2
      }),
      new SearchItemTextBox({
        key: 'categoryResponsible',
        label: 'קבוצת ממשקים',
        type: 'text',
        order: 3
      }),
      new SearchItemTextBox({
        key: 'top',
        label: 'מספר רשומות',
        type: 'number',
        order: 4
      }),
      new SearchItemDropdown({
        key: 'interfaceDirection',
        label: 'כיוון הממשק',
        options: InterfaceDirectionUtils.getSelectOptions(),
        order: 5
      }),


    ];
  }
}

