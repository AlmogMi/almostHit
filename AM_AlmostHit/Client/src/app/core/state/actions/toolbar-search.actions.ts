import { Action } from '@ngrx/store';
import { MenuRoute } from '../../models/menu-route.model';

export enum ToolbarSearchActionTypes {
  OpenSearchMenu = '[ToolbarSearch] Open SearchMenu',
  CloseSearchMenu = '[ToolbarSearch] Close SearchMenu',
  ToggleSearchOptions = '[ToolbarSearch] Toggle Search Options',
  SetSearchOptions = '[ToolbarSearch] Set Search Options',
  SelectSearchOption = '[ToolbarSearch] Select Search Option',
  SelectSubSearchOption = '[ToolbarSearch] Select Sub Search Option',
  HideSearhBar = '[ToolbarSearch] Hide SearchBar',
  ShowSearchBar = '[ToolbarSearch] Show SearchBar',
}

export class OpenSearchMenu implements Action {
  readonly type = ToolbarSearchActionTypes.OpenSearchMenu;
}

export class CloseSearchMenu implements Action {
  readonly type = ToolbarSearchActionTypes.CloseSearchMenu;
}

export class ToggleSearchOptions implements Action {
  readonly type = ToolbarSearchActionTypes.ToggleSearchOptions;
}

export class SetSearchOptions implements Action {
  readonly type = ToolbarSearchActionTypes.SetSearchOptions;

  constructor(public payload: { menuRoutes: MenuRoute[] }) {}
}

export class SelectSearchOption implements Action {
  readonly type = ToolbarSearchActionTypes.SelectSearchOption;

  constructor(public payload: { menuRoute: MenuRoute }) {}
}

export class SelectSubSearchOption implements Action {
  readonly type = ToolbarSearchActionTypes.SelectSubSearchOption;

  constructor(public payload: { menuRoute: MenuRoute }) {}
}

export class HideSearhBar implements Action {
  readonly type = ToolbarSearchActionTypes.HideSearhBar;
}

export class ShowSearchBar implements Action {
  readonly type = ToolbarSearchActionTypes.ShowSearchBar;
}




export type ToolbarSearchActions = OpenSearchMenu
  | CloseSearchMenu
  | ToggleSearchOptions
  | SetSearchOptions
  | SelectSearchOption
  | SelectSubSearchOption
  | HideSearhBar
  | ShowSearchBar;
