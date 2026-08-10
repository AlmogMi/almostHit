import { createFeatureSelector, createSelector } from '@ngrx/store';

import * as fromRoot from '../../state';
import * as fromTile from './reducers/tile.reducer';
import * as fromTileData from './reducers/tile-data.reducer';
import * as fromBank from './reducers/bank.reducer';


export interface State extends fromRoot.State {
  tile: fromTile.State;
  tileData: fromTileData.State;
  bank: fromBank.State;
}

const getTileFeatureState = createFeatureSelector<fromTile.State>('tile');
const getTileDataFeatureState = createFeatureSelector<fromTileData.State>('tileData');
const getBankFeatureState = createFeatureSelector<fromBank.State>('bank');

//#region Tile
export const getTiles = createSelector(getTileFeatureState, fromTile.selectAllTiles);
export const getActiveTiles = createSelector(getTileFeatureState, fromTile.selectActiveTiles);
export const getSearchedTiles = createSelector( getTileFeatureState,   fromTile.selectSearchedTiles);
//#endregion


//#region TileData
export const getTileData = (id) => createSelector(getTileDataFeatureState, fromTileData.selectTileDataById(id));
//#endregion

//#region Bank Selectors
export const getBankIsOpen = createSelector(getBankFeatureState, state => state.opened);
export const getBankHasBeenOpened = createSelector(getBankFeatureState, state => state.hasBeenOpened);
//#endregion