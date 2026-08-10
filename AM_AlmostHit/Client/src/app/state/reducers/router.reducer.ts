import { RouterReducerState } from '@ngrx/router-store';
import { RouterStateUrl } from '../utils/custom-router-state-serializer';
import { createFeatureSelector } from '@ngrx/store';
import { createSelector } from '@ngrx/store';


export interface State {
    router: RouterReducerState<RouterStateUrl>;
}

const getRouterFeatureState = createFeatureSelector<RouterReducerState<RouterStateUrl>>('router');
export const getRouterInfo = createSelector(getRouterFeatureState, state => state ? state.state : {});
export const getRouterParams = createSelector(getRouterFeatureState, state => state ? state.state.params : {});
export const getRouterUrl = createSelector(getRouterFeatureState, state => state ? state.state.url : '');
