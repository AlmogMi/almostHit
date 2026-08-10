import { Injectable } from '@angular/core';
import { Action } from '@ngrx/store';
import { TileData } from '../../models/tile-data.model';

export class AddTileData implements Action {
    readonly type = TileDataActionTypes.AddTileData;
    constructor(public payload: { tileData: TileData }) {
    }
}

export class UpdateTileData implements Action {
    readonly type = TileDataActionTypes.UpdateTileData;
    constructor(public payload: {  tileData: TileData }) {
    }
}

// region effect actions

export class LoadTileData implements Action {
    readonly type = TileDataActionTypes.LoadTileData;
    constructor(public payload: { tileId: string, options?: any }) {
    }
}
//endregion effect actions





export type TileDataAction =
    AddTileData |
    UpdateTileData |
    LoadTileData;

export enum TileDataActionTypes {
    AddTileData = '[TileData] AddTileData',
    UpdateTileData = '[TileData] UpdateTileData',
    LoadTileData = '[TileData] LoadTileData'
}
