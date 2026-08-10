import { SidebarActions, SidebarActionTypes } from '../actions/sidebar.actions';

export interface State {
  sidebarVisible: boolean;
}

export const initialState: State = {
  sidebarVisible: false
}

export function reducer(state = initialState, action: SidebarActions): State {
  switch(action.type) {

    case SidebarActionTypes.ToggleSidebar:
      return { ...state, sidebarVisible: !state.sidebarVisible };

    case SidebarActionTypes.ShowSideBar:
      return { ...state, sidebarVisible: true };

    case SidebarActionTypes.HideSidebar:
      return { ...state, sidebarVisible: false };

    default:
      return state;
  }
}