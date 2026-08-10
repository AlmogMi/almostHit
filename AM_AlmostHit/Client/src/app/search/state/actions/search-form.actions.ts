import { Action } from '@ngrx/store';
import { SearchItemBase } from '../../models/search-item.model';


export enum SearchFormActionTypes {
  SetSearchItems = '[SearchForm] Set Search Items',
  SetResultQuery = '[SearchForm] Set Result Query'
}

export class SetSearchItems implements Action {
  readonly type = SearchFormActionTypes.SetSearchItems;
  constructor(public payload: { searchItems: SearchItemBase<any>[] }) {}
}

export class SetResultQuery implements Action {
  readonly type = SearchFormActionTypes.SetResultQuery;
  constructor(public payload: { resultQuery: object }) {}
}

export type SearchFormActions = SetSearchItems | SetResultQuery;