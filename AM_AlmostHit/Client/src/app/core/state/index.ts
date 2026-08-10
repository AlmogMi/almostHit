import { createFeatureSelector, createSelector } from '@ngrx/store';

import * as fromRoot from '../../state';
import * as fromSidebar from './reducers/sidebar.reducer';
import * as fromSidebarRight from './reducers/sidebar-right.reducer';
import * as fromToolbarNotifications from './reducers/toolbar-notifications.reducer';
import * as fromToolbarLikeComments from './reducers/toolbar-like-comments.reducer';
// import * as fromSearch from '@search/state';

export interface State extends fromRoot.State {
  sidebar: fromSidebar.State;
  sidebarRight: fromSidebarRight.State;
  toolbarNotifications: fromToolbarNotifications.State;
  toolbarLikeComments: fromToolbarNotifications.State;
}

const getSidebarFeatureState = createFeatureSelector<fromSidebar.State>('sidebar');
const getSidebarRightFeatureState = createFeatureSelector<fromSidebarRight.State>('sidebarRight');
const getToolbarNotificationsFeatureState = createFeatureSelector<fromToolbarNotifications.State>('toolbarNotifications');
const getToolbarLikeCommentsFeatureState = createFeatureSelector<fromToolbarLikeComments.State>('toolbarLikeComments');


//#region Sidebar Selectors
export const getSidebarVisiblity = createSelector(getSidebarFeatureState, state => state.sidebarVisible);
//#endregion

//#region SidebarRight Selectors
export const getSidebarRightOpenState = createSelector(getSidebarRightFeatureState, state => state.opened);

export const getSidebarRightHasBeenOpened = createSelector(getSidebarRightFeatureState, state => state.hasBeenOpened);

export const getSidebarRightLockState = createSelector(getSidebarRightFeatureState, state => state.locked);

export const getSidebarRightShowExtraMenu = createSelector(getSidebarRightFeatureState, state => state.showExtraMenu);
//#endregion

//#region Toolbar Notifications Selectors
export const getToolbarNotificationsPanelContainerInDom = createSelector(getToolbarNotificationsFeatureState, state => state.notificationsPanelContainerInDom);

export const getToolbarNotificationsShowNotifications = createSelector(getToolbarNotificationsFeatureState, state => state.showNotifications);

export const getToolbarNotificationsShowMask = createSelector(getToolbarNotificationsFeatureState, state => state.showMask);
//#endregion


//#region Toolbar Like & Comments Selectors
export const getToolbarLikeCommentsPanelContainerInDom = createSelector(getToolbarLikeCommentsFeatureState, state => state.likeCommentsPanelContainerInDom);

export const getToolbarLikeCommentsShowLikeComments = createSelector(getToolbarLikeCommentsFeatureState, state => state.showLikeComments);

export const getToolbarLikeCommentsShowMask = createSelector(getToolbarLikeCommentsFeatureState, state => state.showMask);
//#endregion


// //#region Search
// export const getSearchResultQuery = createSelector(getSearchFeatureState, fromSearch.getSearchFormResultQuery);
// //#endregion
