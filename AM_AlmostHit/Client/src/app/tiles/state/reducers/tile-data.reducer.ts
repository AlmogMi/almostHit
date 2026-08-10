import { Tile } from '../../models/tile.model';
import * as tileDataActions from '../actions/tile-data.actions';

import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity'
import { createSelector } from '@ngrx/store';
import { TileData } from '../../models/tile-data.model';

export interface State extends EntityState<TileData> {
}

export const adapter = createEntityAdapter<TileData>({
    selectId: selectTileDataId
})

export const initialState: State = adapter.getInitialState({

})

export function selectTileDataId(tileData: TileData): string {
    return !tileData ? null : tileData.TileId;
}


export function reducer(state: State = initialState, action: tileDataActions.TileDataAction): State {
    switch (action.type) {
        case tileDataActions.TileDataActionTypes.AddTileData: {
            return adapter.addOne(action.payload.tileData, state);
        }
        case tileDataActions.TileDataActionTypes.UpdateTileData: {
            return adapter.upsertOne(action.payload.tileData , state);
        }
  
        default:
            return state;

    }
}



export const selectAllTileDataEntities = adapter.getSelectors().selectEntities;
export const selectAllTileData = adapter.getSelectors().selectAll;
export const selectTileDataById = (id) => createSelector(
    selectAllTileData,
    (allTileData) => allTileData.find(t => t.TileId === id));
