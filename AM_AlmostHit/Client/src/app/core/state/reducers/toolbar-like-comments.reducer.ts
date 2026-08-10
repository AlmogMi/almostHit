import { ToolbarLikeCommentsAction , ToolbarLikeCommentsActionTypes } from '../actions/toolbar-like-comments.actions';

export interface State {
  likeCommentsPanelContainerInDom: boolean;
  showLikeComments: boolean;
  showMask: boolean;
}

export const initialState: State = {
  likeCommentsPanelContainerInDom: false,
  showLikeComments: false,
  showMask: false
}

export function reducer(state = initialState, action: ToolbarLikeCommentsAction): State {
  switch ( action.type ) {
    case ToolbarLikeCommentsActionTypes.OpenPanel:
      return {
        ...state,
        likeCommentsPanelContainerInDom: true,
        showLikeComments: true,
        showMask: true
      };

    case ToolbarLikeCommentsActionTypes.ClosePanel:
      return {
        ...state,
        likeCommentsPanelContainerInDom: false,
        showLikeComments: false,
        showMask: false
      }

    default:
      return state;
  }
}