import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { PrimengSharedModule } from '../primeng-shared.module';
import { SharedModule } from '../shared/shared.module';

import { SideBarRightComponent } from './components/side-bar-right/side-bar-right.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ToolbarComponent } from './components/toolbar/toolbar.component';
import { NotificationsComponent } from './components/notifications/notifications.component';
import { LikeCommentsComponent } from './components/like-comments/like-comments.component';

/* --- NgRx & State Related --- */
import { StoreModule } from '@ngrx/store';
import * as fromSidebar from './state/reducers/sidebar.reducer';
import * as fromSidebarRight from './state/reducers/sidebar-right.reducer';
import * as fromToolbarNotifications from './state/reducers/toolbar-notifications.reducer';
import * as fromToolbarLikeComments from './state/reducers/toolbar-like-comments.reducer';

import { AuthInterceptor } from '@core/interceptores/auth.interceptor';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { SearchModule } from 'app/search/search.module';
import { TilesModule } from 'app/tiles/tiles.module';

@NgModule({
  declarations: [
    SideBarRightComponent,
    SidebarComponent,
    ToolbarComponent,
    NotificationsComponent,
    LikeCommentsComponent,
    UnauthorizedComponent
  ],
  imports: [
    SharedModule,
    RouterModule,
    PrimengSharedModule,
    SearchModule,
    TilesModule,
    StoreModule.forFeature('sidebar', fromSidebar.reducer),
    StoreModule.forFeature('sidebarRight', fromSidebarRight.reducer),
    StoreModule.forFeature('toolbarNotifications', fromToolbarNotifications.reducer),
    StoreModule.forFeature('toolbarLikeComments', fromToolbarLikeComments.reducer),
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  exports: [
    SideBarRightComponent,
    SidebarComponent,
    ToolbarComponent,
    UnauthorizedComponent
  ]
})
export class CoreModule { }
