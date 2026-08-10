import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { SearchItemBase, SearchItemDate, SearchItemTextBox, SearchItemDropdown } from '../../../models/search-item.model';
import { HomeQuery } from '../../../models/home-query.model';
import { Router } from '@angular/router';

import { Store } from '@ngrx/store';
import * as fromSearch from '@search/state';
import * as searcFormActions from '../../../state/actions/search-form.actions';
import * as searchToolbarActions from '../../../state/actions/search-toolbar.actions';

@Component({
  selector: 'search-home-search-form',
  templateUrl: './home-search-form.component.html',
  styleUrls: ['./home-search-form.component.scss']
})
export class HomeSearchFormComponent implements OnInit {

  formValue$: Observable<HomeQuery>;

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

  formSubmit(resultQuery: HomeQuery) {
    console.debug(resultQuery);
    this.store.dispatch(new searcFormActions.SetResultQuery({resultQuery}));
    this.store.dispatch(new searchToolbarActions.CloseSearchMenu());
    this.router.navigate(['home']);
  }

  getSearchItems(): SearchItemBase<any>[] {
    return [

      new SearchItemDate({
        key: 'DateFrom',
        label: 'מתאריך',
        order: 1,
        selectionMode: 'single'
      }),
      // new SearchItemDate({
      //   key: 'DateTo',
      //   label: 'עד תאריך',
      //   order: 2,
      //   selectionMode: 'multiple'
      // }),
      new SearchItemTextBox({
        key: 'top',
        label: 'אלמנטים לתצוגה',
        type: 'number',
        order: 3
      })
      ,
      new SearchItemTextBox({
        key: 'DisplayText',
        label: 'תיאור',
        type: 'text',
        order: 4
      }),
      new SearchItemDropdown({
        key: 'ParentId',
        label: 'הורה',
        options: [
          { label: '11', value: 11 },
          { label: '5', value: 5 }
        ],
        order: 5
      }),
      new SearchItemDropdown({
        key: 'orderby',
        label: 'סדר לפי',
        options: [
          { label: 'הורה', value: 'ParentId' },
          { label: 'תיאור', value: 'DisplayText' },
          { label: 'Id', value: 'Id' }
        ],
        order: 6
      }
      )

    ];
  }
}
