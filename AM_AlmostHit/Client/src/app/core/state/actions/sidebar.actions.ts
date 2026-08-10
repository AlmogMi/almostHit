import { Action } from '@ngrx/store';

export enum SidebarActionTypes {
  ToggleSidebar = '[Sidebar] Toggle Sidebar',
  ShowSideBar = '[Sidebar] Show Sidebar',
  HideSidebar = '[Sidebar] Hide Sidebar'
}

export class ToggleSidebar implements Action {
  readonly type = SidebarActionTypes.ToggleSidebar;
}

export class ShowSideBar implements Action {
  readonly type = SidebarActionTypes.ShowSideBar;  
}

export class HideSidebar implements Action {
  readonly type = SidebarActionTypes.HideSidebar;
}

export type SidebarActions = ToggleSidebar
  | ShowSideBar
  | HideSidebar;