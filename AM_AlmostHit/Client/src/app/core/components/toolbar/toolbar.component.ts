import { Component, OnInit } from '@angular/core';

import { Observable, interval, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { UserDetails } from '../../models/user-details.model';
import { UserDetailsService } from '../../services/user-details.service';
import { UserImageService } from '../../services/user-image.service';
import { environment } from '@environments/environment';

import { Store, select } from '@ngrx/store';
import * as fromCore from '../../state';

@Component({
    selector: 'iai-toolbar',
    templateUrl: './toolbar.component.html',
    styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent implements OnInit {
    dateTime$: Observable<number>;
    userDetails$: Observable<UserDetails>;
    userImage$: Observable<string>;

    showUserPanel = false;
    appName = environment.appName;

    constructor(private store: Store<fromCore.State>,
        private userDetailsService: UserDetailsService
        , private userimageService: UserImageService
    ) { }


    ngOnInit() {
        this.dateTime$ = interval(1000).pipe(
            map(tick => Date.now())
        );




    // this.userDetails$ =  this.userDetailsService.getUserDetails();
    this.userImage$ =  this.userimageService.getUserImage();



    }
}
