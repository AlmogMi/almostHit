import { Injectable } from '@angular/core';
import { Action } from '@ngrx/store';
import { Tile } from '../../models/tile.model';
import { OrderBy } from '../../enums/order-by.enum';



export class AddTile implements Action {
    readonly type = TileActionTypes.AddTile;
    constructor(public payload: { tile: Tile }) {
    }
}

export class AddTiles implements Action {
    readonly type = TileActionTypes.AddTiles;
    constructor(public payload: { tiles: Tile[] }) {
    }
}
export class UpdateTile implements Action {
    readonly type = TileActionTypes.UpdateTile;
    constructor(public payload: { tileId: string, tileUpdate: Partial<Tile> }) {
    }
}

// export class UpdateTileData implements Action {
//     readonly type = TileActionTypes.UpdateTileData;
//     constructor(public payload: { tileId: string, tileData: any }) {
//     }
// }

export class SetSearchQuery implements Action {
    readonly type = TileActionTypes.SetSearchQuery;
    constructor(public payload: { searchQuery: string }) {
    }
}

export class SetOrderBy implements Action {
    readonly type = TileActionTypes.SetOrderBy;
    constructor(public payload: { orderBy: OrderBy }) {
    }
}

export class SaveToDB implements Action {
    readonly type = TileActionTypes.SaveToDB;
    constructor(public payload: { tile: Tile }) {
    }
}



// region effect actions
export class GenerateDashboard implements Action {
    readonly type = TileActionTypes.GenerateDashboard;
    constructor() {
    }
}
//endregion effect actions





export type TileAction =
    AddTile |
    AddTiles |
    UpdateTile |
    GenerateDashboard |
    SetSearchQuery |
    SetOrderBy | 
    SaveToDB ;

export enum TileActionTypes {
    AddTile = '[Tile] AddTile',
    AddTiles = '[Tile] AddTiles',
    UpdateTile = '[Tile] UpdateTile',
    GenerateDashboard = '[Tile] GenerateDashboard',
    SetSearchQuery = '[Tile] SetSearchQuery',
    SetOrderBy = '[Tile] SetOrderBy',
    SaveToDB = '[Tile] SaveToDB'
}
