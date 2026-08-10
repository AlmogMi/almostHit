import { DynamicModule, ComponentInjector } from 'ng-dynamic-component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { GridsterModule } from 'angular-gridster2';
import { PrimengSharedModule } from 'app/primeng-shared.module';
import { SharedModule } from '../shared/shared.module';

import { TileComponent } from './components/tile/tile.component';
import { BankItemComponent } from './components/bank/bank-item/bank-item.component';
import { BankStoreComponent } from './components/bank/bank-store/bank-store.component';
import { TileDataDefaultComponent } from './components/tile-data/default/default.component';
import { SimpleNumberComponent } from './components/tile-data/simple-number/simple-number.component';
import { TilesGridComponent } from './components/grid/tiles-grid.component';
import { _TileDataBaseComponent } from './components/tile-data/tile-data-base.component';
import { SummarizedDataRowComponent } from './components/tile-data/summarizedDataRow/summarizedDataRow.component';

/* --- NgRx & State Related --- */
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromTile from './state/reducers/tile.reducer';
import * as fromTileData from './state/reducers/tile-data.reducer';
import * as fromBank from './state/reducers/bank.reducer';

import { TileEffect } from './state/effects/tile.effect';
import { TileDataEffect } from './state/effects/tile-data.effect';
import { TileMenuComponent } from './components/tile/tile-menu/tile-menu.component';
import { BankTriggerButtonComponent } from '@tiles/components/bank/trigger-button/bank-trigger-button.component';


@NgModule({
  declarations: [
    TileComponent,
    BankItemComponent,
    BankStoreComponent,
    BankTriggerButtonComponent,
    TileDataDefaultComponent,
    _TileDataBaseComponent,
    SimpleNumberComponent,
    SummarizedDataRowComponent,
    TilesGridComponent,
    TileMenuComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    PrimengSharedModule,
    GridsterModule,
    DynamicModule,
    StoreModule.forFeature('tile', fromTile.reducer),
    StoreModule.forFeature('tileData', fromTileData.reducer),
    StoreModule.forFeature('bank', fromBank.reducer),
    EffectsModule.forFeature([TileEffect, TileDataEffect])
  ],
  entryComponents: [
    TileComponent, TileDataDefaultComponent,SimpleNumberComponent,SummarizedDataRowComponent
  ],
  exports: [
    TileComponent,
    TilesGridComponent,
    BankStoreComponent,
    TileMenuComponent,
    BankTriggerButtonComponent
  ]
})
export class TilesModule { }


