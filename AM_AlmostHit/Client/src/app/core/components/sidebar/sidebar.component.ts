import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { Store, select } from '@ngrx/store';

import * as fromCore from '../../state';
import * as sidebarActions from '../../state/actions/sidebar.actions';

import { Observable, of } from 'rxjs';
import { environment } from '@environments/environment';

@Component({
  selector: 'iai-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {
  sidebarVisible$: Observable<boolean>;
  sidebarBtnTriggerHover = false;

  appName = environment.appName;
 
  likeCommentsLink = `${environment.likeCommentsUrl}/${environment.appCode}`;
  usageLink = `${environment.usageUrl}?appcode=${environment.appCode}`;
  versionsHistoryLink = `${environment.versionsHistoryUrl}?SystemCode=${environment.appCode}`;
  helpFileLink = `${environment.helpFileUrl}`;

  constructor(private store: Store<fromCore.State>, public sanitaizer: DomSanitizer) { }

  ngOnInit() {
    this.sidebarVisible$ = this.store.pipe(select(fromCore.getSidebarVisiblity));

  }

  toggleSidebar(): void {
    this.store.dispatch(new sidebarActions.ToggleSidebar());
  }

  hideSidebar(): void {
    this.store.dispatch(new sidebarActions.HideSidebar());
  }

}
