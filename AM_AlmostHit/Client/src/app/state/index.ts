import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { routerReducer, RouterReducerState } from '@ngrx/router-store';



import { environment } from '@environments/environment';
import { createFeatureSelector } from '@ngrx/store';
import { createSelector } from '@ngrx/store';

import * as fromRouter from './utils/custom-router-state-serializer';
import { Type } from '@angular/core';

// Representation of the entire app state
// Shall be extended by lazy loaded modules
export interface State {
}

export const reducers: ActionReducerMap<State> = { router: routerReducer };

export const metaReducers: MetaReducer<State>[] = !environment.production ? [] : [];

export const effects: Type<any>[] = [];