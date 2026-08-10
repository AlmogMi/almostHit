import { Action } from '@ngrx/store';

export enum SidebarRightActionTypes {
  Open = '[SidebarRight] Open',
  Close = '[SidebarRight] Close',
  ToggleLock = '[SidebarRight] Toggle Lock',
  Lock = '[SidebarRight] Lock',
  Unlock = '[SidebarRight] Unlock',
  ToggleExtraMenu = '[SidebarRight] Toggle Extra Menu',
  ShowExtraMenu = '[SidebarRight] Show Extra Menu',
  HideExtraMenu = '[SidebarRight] Hide Extra Menu'
}

export class Open implements Action {
  readonly type = SidebarRightActionTypes.Open
}

export class Close implements Action {
  readonly type = SidebarRightActionTypes.Close;
}

export class ToggleLock implements Action {
  readonly type = SidebarRightActionTypes.ToggleLock;
}

export class Lock implements Action {
  readonly type = SidebarRightActionTypes.Lock;
}

export class Unlock implements Action {
  readonly type = SidebarRightActionTypes.Unlock;
}

export class ToggleExtraMenu implements Action {
  readonly type = SidebarRightActionTypes.ToggleExtraMenu;
}

export class ShowExtraMenu implements Action {
  readonly type = SidebarRightActionTypes.ShowExtraMenu;
}

export class HideExtraMenu implements Action {
  readonly type = SidebarRightActionTypes.HideExtraMenu;
}

export type SidebarRightActions = Open
  | Close
  | ToggleLock
  | Lock
  | Unlock
  | ToggleExtraMenu
  | ShowExtraMenu
  | HideExtraMenu;