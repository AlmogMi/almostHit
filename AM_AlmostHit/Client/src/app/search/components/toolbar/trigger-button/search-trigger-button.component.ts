import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store, select } from '@ngrx/store';

import * as fromSearch from '@search/state';
import * as fromRouter from 'app/state/reducers/router.reducer';
import * as searchToolbarActions from '@search/state/actions/search-toolbar.actions';
import * as searchFormActions from '@search/state/actions/search-form.actions';


import { Observable, Subscription } from 'rxjs';
import { SelectItem } from 'primeng/api';

@Component({
  selector: 'iai-search-trigger-button',
  templateUrl: './search-trigger-button.component.html',
  styleUrls: ['./search-trigger-button.component.scss']
})
export class SearchTriggerButtonComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];
  searchOptions: SelectItem[] = [
    { value: '/home', label: 'בית'}, 
  { value: '/sapint', label: 'ממשקי SAP'}];

  opened$: Observable<boolean>;
  selectedSearchOption$: Observable<string>;


  constructor(private store: Store<fromSearch.State>,
    private routerStore: Store<fromRouter.State>,) { }

  ngOnInit() {

    this.opened$ = this.store.pipe(select(fromSearch.getSearchToolbarOpened));
    this.selectedSearchOption$ = this.store.pipe(select(fromSearch.getSearchToolbarSelectedSearchOption));

    this.subscriptions.push(
      this.routerStore.pipe(select(fromRouter.getRouterUrl)).subscribe(val => {
        console.debug("fromRouter.getRouterUrl: " + val);
        this.selectSearchOption(val);
      })
    );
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


  selectSearchOption(searchOptionName: string): void {
    this.store.dispatch(new searchToolbarActions.SelectSearchOption({searchOption: searchOptionName}));
  }




}
