import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store, select } from '@ngrx/store';

import * as fromCore from '../../state';
import * as fromRouter from '../../../state/reducers/router.reducer';
import * as sidebarRightActions from '../../state/actions/sidebar-right.actions';

import { Subscription, Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { TreeComponent } from '../../../shared/components/tree/tree.component';
import { MenuRoute } from '../../models/menu-route.model';
import { MenuRouteService } from '../../services/menu-route.service';
import { ExtraMenuItem } from '../../models/extra-menu-item.model';


@Component({
  selector: 'app-side-bar-right',
  templateUrl: './side-bar-right.component.html',
  styleUrls: ['./side-bar-right.component.scss']
})
export class SideBarRightComponent implements OnInit, OnDestroy {
  env = environment;
  isOpened: boolean;
  locked: boolean;
  hasBeenOpened: boolean;

  routes$: Observable<MenuRoute[]>;
  extraMenuItems: ExtraMenuItem[] = [
    { icon: 'icon-iai-excel', label: 'יצוא לאקסל', onClick: (event) => { alert(event);} },
    { icon: 'icon-iai-save', label: 'שמור כקובץ', onClick: (event) => { alert(event); } },
    { icon: 'icon-iai-print', label: 'הדפס', onClick: (event) => { window.print() } },
    { icon: 'icon-iai-Question', label: 'עזרה', onClick: (event) => { alert(event); } },
  ];
  activeRouteUrl: string;
  showExtraMenu = false;

  subscriptions: Subscription[] = [];

  constructor(private store: Store<fromCore.State>,
    private routerStore: Store<fromRouter.State>,
    private menuRouteService: MenuRouteService
  ) { }

  ngOnInit() {
    this.routes$ = this.menuRouteService.getMenuRoutes();

    this.subscriptions.push(
      this.store.pipe(select(fromCore.getSidebarRightOpenState)).subscribe(val => this.isOpened = val),
      this.store.pipe(select(fromCore.getSidebarRightLockState)).subscribe(val => this.locked = val),
      this.store.pipe(select(fromCore.getSidebarRightShowExtraMenu)).subscribe(val => this.showExtraMenu = val),
      this.store.pipe(select(fromCore.getSidebarRightHasBeenOpened)).subscribe(val => this.hasBeenOpened = val),
      this.routerStore.pipe(select(fromRouter.getRouterUrl)).subscribe(val => this.activeRouteUrl = val));
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  open(): void {
    if (this.locked) return;
    this.store.dispatch(new sidebarRightActions.Open());
  }

  close(): void {
    if (this.locked) return;
    this.store.dispatch(new sidebarRightActions.Close());
  }

  toggleLock(): void {
    this.store.dispatch(new sidebarRightActions.ToggleLock());
  }
  cancelLock () {
    if(this.locked) {
      this.store.dispatch(new sidebarRightActions.ToggleLock());
    }
  }


  toggleExtraMenu(): void {
    this.store.dispatch(new sidebarRightActions.ToggleExtraMenu());
  }

  hideExtraMenu(): void {
    this.store.dispatch(new sidebarRightActions.HideExtraMenu());
  }


}
