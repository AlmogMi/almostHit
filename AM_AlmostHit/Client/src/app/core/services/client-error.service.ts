import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Observable, pipe, of } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
  })
export class ClientErrorService {
    private clientErrorUrl = `${environment.apiPrefix}/ClientError`;

    constructor(private _http: HttpClient) {
    }


    public error(errorMessage: string): Observable<any> {
        let headers = new HttpHeaders()
        .set('Content-Type', 'application/x-www-form-urlencoded');
        return this._http.post(this.clientErrorUrl, `=${errorMessage}`, { headers: headers });
    }
}
