import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, of, Subscription } from 'rxjs';
import { switchMap, filter, map, tap } from 'rxjs/operators';
import { DomSanitizer } from '@angular/platform-browser';

import { environment } from '../../../../environments/environment';

import { Store } from '@ngrx/store';
import { select } from '@ngrx/store';
import * as fromCore from '../../state';
import * as toolbarLikeCommentsActions from '../../state/actions/toolbar-like-comments.actions';

@Component({
  selector: 'iai-like-comments',
  templateUrl: './like-comments.component.html',
  styleUrls: ['./like-comments.component.scss']
})
export class LikeCommentsComponent implements OnInit, OnDestroy {
  environment = environment;
  src = `${environment.likeCommentsUrl}/frame;appId=${environment.appCode}`;

  subscriptions: Subscription[] = [];
  showMask$: Observable<boolean>;
  showLikeComments = false;
  likeCommentsPanelContainerInDom = false;

  constructor(private store: Store<fromCore.State>,
    public sanitizer: DomSanitizer) { }

  ngOnInit() {
    this.showMask$ = this.store.pipe(select(fromCore.getToolbarLikeCommentsShowMask));

    this.subscriptions.push(
      this.store.pipe(select(fromCore.getToolbarLikeCommentsShowLikeComments)).subscribe(val => this.showLikeComments = val),
      this.store.pipe(select(fromCore.getToolbarLikeCommentsPanelContainerInDom)).subscribe(val => {
        if (!val && this.likeCommentsPanelContainerInDom) {
         setTimeout(() => this.likeCommentsPanelContainerInDom = false, 250);
        } else  {
          this.likeCommentsPanelContainerInDom = val;
        }
      })
    );
  }

  toggle(): void {
    if (this.showLikeComments) { this.closePanel(); }
    else { this.openPanel(); }
  }

  openPanel(): void {
    this.store.dispatch(new toolbarLikeCommentsActions.OpenPanel());
  }

  closePanel(): void {
    this.store.dispatch(new toolbarLikeCommentsActions.ClosePanel());
  }

  ngOnDestroy() {
    this.subscriptions.forEach(s => s.unsubscribe());
  }
 
}
