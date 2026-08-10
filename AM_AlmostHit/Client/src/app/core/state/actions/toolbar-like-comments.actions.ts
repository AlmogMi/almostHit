import { Action } from '@ngrx/store';

export enum ToolbarLikeCommentsActionTypes {
  OpenPanel = '[ToolbarLikeComments] Open Panel',
  ClosePanel = '[ToolbarLikeComments] Close Panel'
}

export class OpenPanel implements Action {
  readonly type = ToolbarLikeCommentsActionTypes.OpenPanel;
}

export class ClosePanel implements Action {
  readonly type = ToolbarLikeCommentsActionTypes.ClosePanel;
}

export type ToolbarLikeCommentsAction = OpenPanel | ClosePanel;
