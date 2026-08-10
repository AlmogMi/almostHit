import { Component, OnInit, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GridsterConfig, GridsterItem, GridsterItemComponentInterface, DisplayGrid, GridType, CompactType } from 'angular-gridster2';
import { Tile } from '../../../tiles/models/tile.model';
import { TileService } from 'app/tiles/services/tile.service';

import { Store, select } from '@ngrx/store';
import * as fromApp from '../../../state'
import * as fromTiles from '../../../tiles/state'
import * as tileActions from '../../../tiles/state/actions/tile.actions';
import * as CloneDeep from 'clone-deep';
import { TileComponent } from 'app/tiles/components/tile/tile.component';
import { AuthGuardService } from 'app/core/services/auth-guard.service';
import { TileSize } from 'app/tiles/enums/tile-size.enum';
import { ComponentFactoryResolver } from '@angular/core';
import { tap, map } from 'rxjs/operators';
import { TemplatesMap } from '@tiles/lib';
import { Type } from '@angular/core';

@Component({
  selector: 'app-tiles-grid',
  templateUrl: './tiles-grid.component.html',
  styleUrls: ['./tiles-grid.component.scss']
})
export class TilesGridComponent implements OnInit {

  options: GridsterConfig;
  resizeEvent: EventEmitter<any> = new EventEmitter<any>();
  changeEvent: EventEmitter<any> = new EventEmitter<any>();

  tiles: Tile[];


  constructor(private router: Router,
    private currRoute: ActivatedRoute,
    private store: Store<fromApp.State>) {

  }


  ngOnInit() {

    this.options = {
      gridType: GridType.Fixed,
      compactType: CompactType.None,
      margin: 7,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 640,
      minCols: 1,
      maxCols: Math.floor(document.body.clientWidth / 125) - 1,
      minRows: 1,
      maxRows: 100,
      maxItemCols: 100,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 2500,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedColWidth: 125,
      fixedRowHeight: 125,
      keepFixedHeightInMobile: false,
      keepFixedWidthInMobile: false,
      scrollSensitivity: 10,
      scrollSpeed: 20,
      enableEmptyCellClick: false,
      enableEmptyCellContextMenu: false,
      enableEmptyCellDrop: false,
      enableEmptyCellDrag: false,
      emptyCellDragMaxCols: 50,
      emptyCellDragMaxRows: 50,
      ignoreMarginInRow: false,
      draggable: {
        enabled: true,
        ignoreContent: false,
        //stop:  this.dragStop.bind(this),
        //dragHandleClass: 'ui-card-header,drag-handler'
      },
      resizable: {
        enabled: true,
        stop: (item, gridsterItem, event) => {
          if (gridsterItem.$item.cols === 1 && gridsterItem.$item.rows > 1) {
            gridsterItem.$item.rows = 1;
          }
        }
      },
      swap: false,
      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.None,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
      itemResizeCallback: null,
      itemChangeCallback: this.itemChange.bind(this),
      itemInitCallback: null,
      itemRemoveCallback: null
    };
    this.store.dispatch(new tileActions.GenerateDashboard());
    this.store.pipe(select(fromTiles.getTiles))
      .subscribe(state => {

        this.tiles = state;

        this.tiles.forEach(tile => {
          this.createRouteForTiles(tile);
        });

      });


    this.redirectToFullPage();



  }



  //region Grid Methods
  public dragStop(item: GridsterItem, itemComponent: GridsterItemComponentInterface, $event) {
    $event.stopPropagation();
    $event.preventDefault();
  }

  public itemChange(item: GridsterItem, itemComponent: GridsterItemComponentInterface): void {
    this.changeEvent.emit({
      item: item,
      itemComponent: itemComponent
    });
  }

  //endregion


  redirectToFullPage() {
    this.currRoute.fragment.subscribe((fragment) => {
      if (fragment) {
        let currUrl = fragment;

        let redirect = this.tiles.filter((tile) => {
          return tile.ID === currUrl;
        });
        if (redirect.length > 0) {
          this.router.navigate([currUrl]);
        }
      }
    });
  }

  trackFn(index, item) {
    return item.tileID;
  }

  createRouteForTiles(item: Tile) {
    if (item) {
      let tile: any = Object.assign({}, item);
      tile.GridPosition = null;
      let route = {
        path: item.ID,
        component: TileComponent,
        canActivate: [AuthGuardService],
        data: {
          tile: tile/*{
            cols: -1, tileID: item.ID, tileType: TileType.E,
            components: {},
            animation: TileType.E
          }*/
        }
      };
      let routeComponent = {

      };

      for (let component in item.Components) {
        routeComponent[component] = item.Components[component];
      }

      route.data.tile['components'] = routeComponent;
      this.router.config.push(route);
    }
  }

  gridsterProps(tile: Tile) {
    return {
      tileId: tile.ID,
      x: tile.GridPosition.X,
      y: tile.GridPosition.Y,
      cols: tile.GridPosition.Cols,
      rows: tile.GridPosition.Rows
    }

  }






}