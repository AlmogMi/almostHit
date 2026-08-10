import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store, select } from '@ngrx/store';

import * as fromSearch from '../../state';
import * as fromRouter from '../../../state/reducers/router.reducer';
import * as searchToolbarActions from '../../state/actions/search-toolbar.actions';
import * as searchFormActions from '../../state/actions/search-form.actions';


import { Observable, Subscription } from 'rxjs';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'iai-search-toolbar',
  templateUrl: './search-toolbar.component.html',
  styleUrls: ['./search-toolbar.component.scss']
})
export class SearchToolbarComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];

  hasBeenOpened$ :  Observable<boolean>;
  opened$: Observable<boolean>;

  selectedSearchOption$: Observable<string>;

  searchFormDirty$: Observable<boolean>;

  constructor(private store: Store<fromSearch.State>,
    private routerStore: Store<fromRouter.State>,) { }

  ngOnInit() {
    this.opened$ = this.store.pipe(select(fromSearch.getSearchToolbarOpened));
    this.hasBeenOpened$ = this.store.pipe(select(fromSearch.getSearchToolbarHasBeenOpened));
    this.selectedSearchOption$ = this.store.pipe(select(fromSearch.getSearchToolbarSelectedSearchOption));
    this.searchFormDirty$ = this.store.pipe(select(fromSearch.getSearchFormIsDirty));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  openSearchMenu(): void {
    this.store.dispatch(new searchToolbarActions.OpenSearchMenu());
  }

  closeSearchMenu(): void {
    this.store.dispatch(new searchToolbarActions.CloseSearchMenu());
  }

}
