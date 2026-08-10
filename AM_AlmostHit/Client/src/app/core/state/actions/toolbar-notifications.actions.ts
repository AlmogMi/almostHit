import { Action } from '@ngrx/store';

export enum ToolbarNotificationsActionTypes {
  OpenPanel = '[ToolbarNotifications] Open Panel',
  ClosePanel = '[ToolbarNotifications] Close Panel'
}

export class OpenPanel implements Action {
  readonly type = ToolbarNotificationsActionTypes.OpenPanel;
}

export class ClosePanel implements Action {
  readonly type = ToolbarNotificationsActionTypes.ClosePanel;
}

export type ToolbarNotificationsActions = OpenPanel | ClosePanel;