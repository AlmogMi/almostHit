import { Component, OnInit, OnDestroy } from '@angular/core';
import { Store, select } from '@ngrx/store';

import * as fromCore from '../../state';
import * as toolbarNotificationsActions from '../../state/actions/toolbar-notifications.actions';

import { Observable, Subscription } from 'rxjs';
import { Notification, NotificationUtils } from '../../models/notification.model';
import { NotificationType, NotificationTypeUtils } from '../../enums/notification-type.enum';
import { map, tap } from 'rxjs/operators';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'iai-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss']
})
export class NotificationsComponent implements OnInit, OnDestroy {
  showMask$: Observable<boolean>;
  notificationsPanelContainerInDom: boolean;
  showNotifications = false;

  notifications: Notification[] = [];
  get notificationsNotRead(): number {
    return this.notifications.filter(n => !n.IsRead).length;
  }

  notificationUtils: NotificationUtils = NotificationUtils;
  notificationTypeUtils: NotificationTypeUtils = NotificationTypeUtils;

  subscriptions: Subscription[] = [];

  constructor(private store: Store<fromCore.State>, private notificationService: NotificationService) { }

  ngOnInit() {
    this.showMask$ = this.store.pipe(select(fromCore.getToolbarNotificationsShowMask));
     
    this.subscriptions.push(
      this.store.pipe(select(fromCore.getToolbarNotificationsShowNotifications)).subscribe(val => this.showNotifications = val),
      this.store.pipe(select(fromCore.getToolbarNotificationsPanelContainerInDom)).subscribe(val => {
        if(!val && this.notificationsPanelContainerInDom) setTimeout(() => this.notificationsPanelContainerInDom = false, 250);
        else this.notificationsPanelContainerInDom = val;
      }),
      this.notificationService.getNotifications().subscribe(data => this.notifications = data)
    );

  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }

  toggle(): void {
    if(this.showNotifications) this.closePanel();
    else this.openPanel();
  }

  openPanel(): void {
    this.store.dispatch(new toolbarNotificationsActions.OpenPanel());
  }

  closePanel(): void {
    this.store.dispatch(new toolbarNotificationsActions.ClosePanel());
  }

  sendNotificationRead(notification: Notification) {
    if (!(notification.UserNumberId).includes('*')) {
      this.notificationService.updateNotificationAsRead(notification.Id, notification)
      .subscribe(data => {
      },
    error => alert(error));
    }
  }

}
