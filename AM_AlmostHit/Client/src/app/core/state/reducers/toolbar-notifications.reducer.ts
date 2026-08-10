import { ToolbarNotificationsActions, ToolbarNotificationsActionTypes } from '../actions/toolbar-notifications.actions';

export interface State {
  notificationsPanelContainerInDom: boolean;
  showNotifications: boolean;
  showMask: boolean;
}

export const initialState: State = {
  notificationsPanelContainerInDom: false,
  showNotifications: false,
  showMask: false
}

export function reducer(state = initialState, action: ToolbarNotificationsActions): State {
  switch (action.type) {

    case ToolbarNotificationsActionTypes.OpenPanel:
      return {
        ...state,
        notificationsPanelContainerInDom: true,
        showNotifications: true,
        showMask: true
      };

    case ToolbarNotificationsActionTypes.ClosePanel:
      return {
        ...state,
        notificationsPanelContainerInDom: false,
        showNotifications: false,
        showMask: false
      }

    default:
      return state;
  }
}