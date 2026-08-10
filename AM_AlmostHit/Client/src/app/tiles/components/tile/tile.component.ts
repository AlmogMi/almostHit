import { Subscription } from 'rxjs/internal/Rx';
import { Component, ComponentFactoryResolver, OnInit, Output, Input, EventEmitter, OnDestroy, OnChanges } from '@angular/core';

import { Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@environments/environment';
import { ChangeDetectionStrategy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { TileMenuComponent } from './tile-menu/tile-menu.component';

import { TileService } from '../../services/tile.service';
import { Tile } from '../../models/tile.model';
import { TileSize } from '../../enums/tile-size.enum';

import { Store } from '@ngrx/store';
import * as tileActions from '../../state/actions/tile.actions';
import * as tileDataActions from '../../state/actions/tile-data.actions';
import * as fromApp from '../../../state';
import * as fromTile from '../../state/reducers/tile.reducer';

import { GridsterItem } from 'angular-gridster2';
import { TemplatesMap } from '../../lib';
import { Location } from '@angular/common';
import { SimpleChanges } from '@angular/core';
import { Type } from '@angular/core';

@Component({
  selector: 'iai-tile',
  templateUrl: './tile.component.html',
  styleUrls: ['./tile.component.scss']
})
export class TileComponent implements OnInit, OnDestroy, OnChanges {

  appName = environment.appName;


  @Input()
  tile: Tile;

  loading: boolean;

  @Input()
  changeEvent: EventEmitter<any>;

  changeSub: Subscription;
  routeSub: Subscription;

  component: Type<any>;

  outputs = {
    startLoading: () => this.startLoading(),
    stopLoading: () => this.stopLoading()
  };

  tilesMap: any;
  tileTemplateBySize: any;
  constructor(private router: Router,
    private currRoute: ActivatedRoute,
    private tileService: TileService, private store: Store<fromApp.State>,
    private location: Location,
    private componentFactoryResolver: ComponentFactoryResolver
  ) {

  }



  ngOnInit() {
    this.stopLoading();
    if (this.currRoute && this.currRoute.component === TileComponent) {
      this.routeSub = this.currRoute.data
        .subscribe(data => {
          if (data.tile) {
            this.tile = data.tile;

          }
        });
    }


    if (this.changeEvent != null) {
      this.changeSub = this.changeEvent.subscribe((comp) => {
        let widget = comp.item;
        if (widget.tileId === this.tile.ID) {

          let gridPosition = {
            Cols: widget.cols,
            Rows: widget.rows,
            X: widget.x,
            Y: widget.y
          };
          this.updateWidget(Object.assign({}, this.tile, { GridPosition: gridPosition }));
        }
      });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.component = this.getComponent();
  }





  getComponent(): Type<any> {
    let tileSizeDesc = TileSize[Tile.tileSize(this.tile)];
    let componentName = this.tile.Components['' + tileSizeDesc];
    let t = this.componentFactoryResolver.resolveComponentFactory(TemplatesMap[componentName].prototype.constructor);
    return t.componentType;
  }

  startLoading() {
    setTimeout(() => {
      this.loading = true;
    });
  }
  stopLoading() {
    setTimeout(() => {
      this.loading = false;
    });
  }


  updateWidget(widget: Tile) {
    // this.store.dispatch(new tileActions.UpdateTile({
    //  tileId: widget.ID, tileUpdate: widget
    // }));
    setTimeout(() => {
      this.store.dispatch(new tileActions.SaveToDB({ tile: widget }));
    });
  }

  refreshData() {
    this.startLoading();
    this.store.dispatch(new tileDataActions.LoadTileData({ tileId: this.tile.ID }));
  }

  E($event): void {
    this.router.navigate([this.tile.ID]);
  }



  isFullPage() {
    return Tile.tileSize(this.tile) === TileSize.FullPage;
  }

  styleCard() {
    return this.isFullPage()
      ? 'full-card'
      : 'card';
  }
  close(): void {
    //this.location.back();
    this.router.navigate(['']);
  }
  ngOnDestroy() {

    if (this.routeSub != null) {
      this.routeSub.unsubscribe();
    }

    if (this.changeSub != null) {
      this.changeSub.unsubscribe();
    }

    // if (this.dotsSub != null) {
    //   this.dotsSub.unsubscribe();
    // }

  }

}
