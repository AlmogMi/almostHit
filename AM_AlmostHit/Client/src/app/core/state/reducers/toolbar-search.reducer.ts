import { ToolbarSearchActions, ToolbarSearchActionTypes } from '../actions/toolbar-search.actions';
import { MenuRoute } from '../../models/menu-route.model';

export interface State {
  searchEnabled: boolean;
  showSearchOptions: boolean;
  showSearchOptionsTriggerClicked: boolean;
  searchOptions: MenuRoute[];
  selectedSearchOption: MenuRoute;
  showSearchBar: boolean;
  hasBeenOpened: boolean;
}

export const initialState: State = {
  searchEnabled: false,
  showSearchOptions: false,
  showSearchOptionsTriggerClicked: false,
  searchOptions: [],
  selectedSearchOption: null,
  showSearchBar: false,
  hasBeenOpened: false
}

export function reducer(state = initialState, action: ToolbarSearchActions): State {
  switch (action.type) {

    case ToolbarSearchActionTypes.OpenSearchMenu:
      return { ...state, searchEnabled: true };

    case ToolbarSearchActionTypes.CloseSearchMenu:
      return { ...state,
        searchEnabled: false,
        showSearchOptions: false,
        showSearchOptionsTriggerClicked: false
      };

    case ToolbarSearchActionTypes.ToggleSearchOptions:
      return { ...state, showSearchOptionsTriggerClicked: true, showSearchOptions: !state.showSearchOptions };

    case ToolbarSearchActionTypes.SetSearchOptions:
      return { ...state, searchOptions: action.payload.menuRoutes };

    case ToolbarSearchActionTypes.SelectSearchOption:
      const menuRoute = action.payload.menuRoute;
      if (!menuRoute) {
        return { ...state, selectedSearchOption: null };
      } else {
        if (menuRoute.children) {
          return { ...state, selectedSearchOption: menuRoute };
        } else {
          return {
            ...state,
            selectedSearchOption: menuRoute,
            showSearchOptions: false
          };
        }
      }
    case ToolbarSearchActionTypes.SelectSubSearchOption:
      return {
        ...state,
        selectedSearchOption: action.payload.menuRoute,
        showSearchOptions: false
      };

    case ToolbarSearchActionTypes.HideSearhBar:
      return { ...state, showSearchBar: false };

    case ToolbarSearchActionTypes.ShowSearchBar:
      return { ...state,
        showSearchBar: true,
        hasBeenOpened: true };

    default:
      return state;
  }
}