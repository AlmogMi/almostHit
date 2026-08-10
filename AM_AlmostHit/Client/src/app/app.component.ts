import { Component, OnDestroy, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Title } from '@angular/platform-browser';
import { Store } from '@ngrx/store';

import * as fromRouter from './state/reducers/router.reducer';
import { environment } from '@environments/environment';
import { Subscription } from 'rxjs';
import { select } from '@ngrx/store';

import { MenuRoute } from './core/models/menu-route.model';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {


    subscriptions: Subscription[] = [];

    constructor(private routerStore: Store<fromRouter.State>, private title: Title, private meta: Meta) {
    }

    ngOnInit() {
        this.subscriptions.push(
            this.routerStore.pipe(select(fromRouter.getRouterInfo)).subscribe(val => {
                console.log('AppComponent', val);
                if (val && val['data']) {
                    this.title.setTitle(`${environment.appName}    ${(val as MenuRoute).data.label}`);
                }
            }));

    }

    ngOnDestroy() {
        this.subscriptions.forEach(s => s.unsubscribe());
    }
}
