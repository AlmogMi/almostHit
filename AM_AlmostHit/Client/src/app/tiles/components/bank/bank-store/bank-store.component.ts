import { Component, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import { Observable, Subscription } from 'rxjs';
import { Tile } from '../../../models/tile.model';
import { BankItemState } from '../../../enums/bank-item-state.enum';

import { Store, select } from '@ngrx/store';
import * as fromTile from '../../../state';
import * as tileActions from '../../../state/actions/tile.actions';
import { SelectItem } from 'primeng/api';
import { OrderByUtils, OrderBy } from '../../../enums/order-by.enum';


@Component({
  selector: 'tile-bank-store',
  templateUrl: './bank-store.component.html',
  styleUrls: ['./bank-store.component.scss']
})
export class BankStoreComponent implements OnInit, OnDestroy {

  tiles$: Observable<Tile[]>;
  searchQuery: string;
  orderByOptions: SelectItem[] = OrderByUtils.getSelectOptions();
  orderBy: OrderBy = OrderBy.ID;
  
  isOpened: boolean;
  hasBeenOpened: boolean;

  subscriptions: Subscription[] = [];

  constructor(private store: Store<fromTile.State>) { }

  ngOnInit() {
    this.tiles$ = this.store.pipe(select(fromTile.getSearchedTiles));
    this.subscriptions.push(
      this.store.pipe(select(fromTile.getBankHasBeenOpened)).subscribe(val => this.hasBeenOpened = val),
      this.store.pipe(select(fromTile.getBankIsOpen)).subscribe(val => this.isOpened = val),
       );
  }


  updateTileState(tile: Tile) {
       this.store.dispatch(new tileActions.SaveToDB({tile: tile}));
  }


  searchChange() {
    this.store.dispatch(new tileActions.SetSearchQuery({ searchQuery: this.searchQuery }));
  }

  orderByChange() {
    this.store.dispatch(new tileActions.SetOrderBy({ orderBy: this.orderBy }));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
}
