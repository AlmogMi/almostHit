import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { TileData } from '../../models/tile-data.model';
import { TileDataService } from '../../services/tile-data.service';
import { Subscription } from 'rxjs';
import * as CloneDeep from 'clone-deep';

import { Store } from '@ngrx/store';
import * as fromTile from '../../state';
import * as tileDataActions from '../../state/actions/tile-data.actions';


@Component({
  template: ''
})
export class _TileDataBaseComponent implements OnInit, OnDestroy {
  @Input()
  tileId: string;

  @Input()
  tileSize: string;

  @Output()
  startLoading = new EventEmitter<any>();
  @Output()
  stopLoading = new EventEmitter<any>();

  tileData: TileData;

  subscriptions: Subscription[] = [];

  constructor(private store: Store<fromTile.State>) { }

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.startLoading.emit();
    this.subscriptions.push(
      this.store.select(fromTile.getTileData(this.tileId))
        .subscribe(data => {
          if (!data) {
            this.store.dispatch(new tileDataActions.LoadTileData({ tileId: this.tileId }))
          } else {
            this.stopLoading.emit();
          }
          this.tileData = CloneDeep(data);
        })
    );

  }


  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
}
