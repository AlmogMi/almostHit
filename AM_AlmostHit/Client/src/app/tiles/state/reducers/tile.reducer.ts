import { Tile } from '../../models/tile.model';
import * as tileActions from '../actions/tile.actions';

import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity'
import { createSelector } from '@ngrx/store';
import { OrderBy } from '../../enums/order-by.enum';

export interface State extends EntityState<Tile> {
    searchQuery: string;
    orderBy: OrderBy;
}

export const adapter = createEntityAdapter<Tile>({
    selectId: selectTileId,
    sortComparer: false
})

export const initialState: State = adapter.getInitialState({
    searchQuery: '',
    orderBy: OrderBy.ID
})

export function selectTileId(tile: Tile): string {
    return tile.ID;
}

export function sortTiles(tiles: Tile[], orderBy: OrderBy) {
    if (orderBy == OrderBy.Description) {
        return tiles.sort((tileA, tileB) =>  tileA.Description.localeCompare(tileB.Description));
    }
    return tiles.sort((tileA, tileB) => tileA.ID.localeCompare(tileB.ID));
}


export function reducer(state: State = initialState, action: tileActions.TileAction): State {
    switch (action.type) {
        case tileActions.TileActionTypes.AddTile: {
            return adapter.addOne(action.payload.tile, state);
        }
        case tileActions.TileActionTypes.AddTiles: {
            return adapter.addMany(action.payload.tiles, state);
        }
        case tileActions.TileActionTypes.UpdateTile: {

            return adapter.updateOne({ id: action.payload.tileId, changes: action.payload.tileUpdate }, state);
        }
        case tileActions.TileActionTypes.SaveToDB: {

            return state;
        }
        case tileActions.TileActionTypes.SetSearchQuery: {
            return { ...state, searchQuery: action.payload.searchQuery }
        }
        case tileActions.TileActionTypes.SetOrderBy: {
            return { ...state, orderBy: action.payload.orderBy  }
        }
        default:
            return state;

    }
}



export const selectAllTilesEntities = adapter.getSelectors().selectEntities;
export const selectAllTiles = adapter.getSelectors().selectAll;
export const selectActiveTiles = createSelector(
    selectAllTiles,
    (allTiles) => allTiles.filter(t => t.BankState === 1));

export const selectSearchedTiles = createSelector(
    selectAllTiles,
    (state: State) => state.searchQuery,
    (state: State) => state.orderBy,
    (allTiles, searchQuery, orderBy) => {
        if (searchQuery) {
            allTiles = allTiles
            .filter(t => (t.Name.indexOf(searchQuery) > -1) ||
                (t.Description.indexOf(searchQuery) > -1) ||
                (t.Tags.indexOf(searchQuery) > -1)
            );
        }
        allTiles = sortTiles(allTiles, orderBy);
        return allTiles;
    });

