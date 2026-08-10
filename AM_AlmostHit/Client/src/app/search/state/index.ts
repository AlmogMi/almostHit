import {
  ActionReducer,
  ActionReducerMap,
  createFeatureSelector,
  createSelector,
  MetaReducer
} from '@ngrx/store';
import { environment } from '../../../environments/environment';
import * as fromSearchForm from './reducers/search-form.reducer';
import * as fromSearchToolbar from './reducers/search-toolbar.reducer';

export interface State {

  searchForm: fromSearchForm.State;
  searchToolbar: fromSearchToolbar.State;
}

export const reducers: ActionReducerMap<State> = {
  searchForm: fromSearchForm.reducer,
  searchToolbar: fromSearchToolbar.reducer,
};


export const metaReducers: MetaReducer<State>[] = !environment.production ? [] : [];


const getFeatureState = createFeatureSelector<State>('search');
const getSearchFormState = createSelector(getFeatureState, state => state.searchForm)
const getSearchToolbarState = createSelector(getFeatureState, state => state.searchToolbar)


//#region SearchToolbar Selectors

export const getSearchToolbarOpened = createSelector(getSearchToolbarState, state => state.opened);

export const getSearchToolbarHasBeenOpened = createSelector(getSearchToolbarState, state => state.hasBeenOpened);


export const getSearchToolbarSelectedSearchOption = createSelector(getSearchToolbarState, state => state.selectedSerachOption);

//#endregion


//#region Search Form
export const getSearchFormResultQuery = createSelector(getSearchFormState, state => state.resultQuery);

export const getSearchFormIsDirty = createSelector(getSearchFormState, state => state.resultQuery 
  && Object.keys(state.resultQuery).length > 0);

//#endregion

//ng g @ngrx/schematics:reducer search/state/s-toolbar  -r index.ts -g
