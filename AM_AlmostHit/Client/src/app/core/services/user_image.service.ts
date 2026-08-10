import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
  })
export class UserImageService {
    private UserImageUrl = `${environment.apiPrefix}/UserImage`;

    constructor(private _http: HttpClient) {
        //this.getUserDetails();
    }

    getUserImage(): Observable<string>   {
        return this._http.get<string>(this.UserImageUrl).pipe(
            map(data => 'data:image/png;base64,' + data)
        );
    }
}
