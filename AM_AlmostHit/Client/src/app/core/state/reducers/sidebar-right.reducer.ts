import { SidebarRightActions, SidebarRightActionTypes } from '../actions/sidebar-right.actions';

export interface State {
  opened: boolean;
  locked: boolean;
  showExtraMenu: boolean;
  hasBeenOpened: boolean;
}

export const initialState: State = {
  opened: false,
  locked: false,
  showExtraMenu: false,
  hasBeenOpened: false
}

export function reducer(state = initialState, action: SidebarRightActions): State {
  switch (action.type) {
    case SidebarRightActionTypes.Open:
      return { ...state, opened: true,  hasBeenOpened: true};

    case SidebarRightActionTypes.Close:
      return { ...state, opened: false };

    case SidebarRightActionTypes.ToggleLock:
      return { ...state, locked: !state.locked };

    case SidebarRightActionTypes.Lock:
      return { ...state, locked: true };

    case SidebarRightActionTypes.Unlock:
      return { ...state, locked: false };

    case SidebarRightActionTypes.ToggleExtraMenu:
      return { ...state, showExtraMenu: !state.showExtraMenu };

    case SidebarRightActionTypes.ShowExtraMenu:
      return { ...state, showExtraMenu: true };

    case SidebarRightActionTypes.HideExtraMenu:
      return { ...state, showExtraMenu: false };

    default:
      return state;
  }
}