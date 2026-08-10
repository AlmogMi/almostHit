import { Action } from '@ngrx/store';

export enum SearchToolbarActionTypes {
  OpenSearchMenu = '[SearchToolbar] Open SearchMenu',
  CloseSearchMenu = '[SearchToolbar] Close SearchMenu',
  SelectSearchOption = '[SearchToolbar] SelectSearchOption',
}

export class OpenSearchMenu implements Action {
  readonly type = SearchToolbarActionTypes.OpenSearchMenu;
}

export class CloseSearchMenu implements Action {
  readonly type = SearchToolbarActionTypes.CloseSearchMenu;
}

export class SelectSearchOption implements Action {
  readonly type = SearchToolbarActionTypes.SelectSearchOption;

  constructor(public payload: { searchOption: any }) {}
}



export type SearchToolbarActions = 
  OpenSearchMenu
  | CloseSearchMenu
  | SelectSearchOption;

