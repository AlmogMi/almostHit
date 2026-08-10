import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, pipe, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { UserDetails } from '../models/user-details.model';
import { map, tap } from 'rxjs/operators';
import { Role } from '../enums/role.enum';

@Injectable({
    providedIn: 'root'
  })
export class UserDetailsService {
    private userDetailsUrl = `${environment.apiPrefix}/UserDetails`;
    private _userDetails: UserDetails = null;

    constructor(private _http: HttpClient) {
    }

    public getUserDetails(): Observable<UserDetails> {
        if (this._userDetails) {
            return of(this._userDetails);
        }
        return this._http.get<UserDetails>(this.userDetailsUrl)
            .pipe(
                tap(data => {
                    this._userDetails = data;
                })
            );
    }

    public getRole(): Observable<Role> {
        return this.getUserDetails().pipe(
            map(userDetails => userDetails ? userDetails.RoleId : Role.Unauthorized)
        );
    }
}
