import { Action } from '@ngrx/store';
import { SearchToolbarActionTypes, SearchToolbarActions } from '../actions/search-toolbar.actions';



export interface State {
    opened: boolean;
    hasBeenOpened: boolean;
  selectedSerachOption: string;
}

export const initialState: State = {
    opened: false,
    hasBeenOpened: false,
  selectedSerachOption: '',
}

export function reducer(state = initialState, action: SearchToolbarActions): State {
  switch (action.type) {

    case SearchToolbarActionTypes.OpenSearchMenu:
      return { ...state,   opened: true, hasBeenOpened: true };

    case SearchToolbarActionTypes.CloseSearchMenu:
      return {
        ...state,
          opened: false
      };

 
    case SearchToolbarActionTypes.SelectSearchOption:
      return {
        ...state, selectedSerachOption: action.payload.searchOption
      };

  

    default:
      return state;
  }
}