import { Action } from '@ngrx/store';
import { SearchItemBase } from '../../models/search-item.model';
import { SearchFormActions, SearchFormActionTypes } from '../actions/search-form.actions';


export interface State {
  searchItems: SearchItemBase<any>[];
  resultQuery: object;
}

export const initialState: State = {
  searchItems: [],
  resultQuery: {}
}

export function reducer(state = initialState, action: SearchFormActions): State {
  switch (action.type) {

    case SearchFormActionTypes.SetSearchItems:
      return {
        ...state,
        searchItems: action.payload.searchItems
      };

    case SearchFormActionTypes.SetResultQuery:
      return {
        ...state,
        resultQuery: action.payload.resultQuery
      }

    default:
      return state;
  }
}
