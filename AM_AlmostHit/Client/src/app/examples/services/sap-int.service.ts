import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { SapInt } from '../models/sap-int.model';

import * as moment from 'moment';
import { SapIntQuery } from 'app/search/models/sap-int-query.model';


@Injectable({
    providedIn: 'root'
  })
export class SapIntService {
    private SapIntUrl = `${environment.apiPrefix}/SapInt`;

    constructor(private _http: HttpClient) {
    }

    getSapInts(sapIntQuery: SapIntQuery): Observable<SapInt[]>   {
        let prms = new HttpParams();
        Object.keys(sapIntQuery)
        .filter(key => (
            sapIntQuery[key] ||
            (Number.isInteger(sapIntQuery[key]) && !Number.isNaN(sapIntQuery[key]))
        ))
        .forEach(key => prms = prms.append(key, sapIntQuery[key]), prms );
        return this._http.get<SapInt[]>(this.SapIntUrl, { params: prms })
        .pipe(
            tap(data => data.map(
                d =>  {
                    d.Date = moment(d.Date).toDate();
                    d.LastUpdate = moment(d.LastUpdate).toDate();
                d.hasError = d.InProgress < 0;
              }
            ))
          );
    }

    insertSapInt(sapInt: SapInt): Observable<SapInt> {
        return this._http.post<SapInt>(this.SapIntUrl, sapInt);
    }

    updateSapInt(id: number, sapInt: SapInt): Observable<SapInt> {
        return this._http.put<SapInt>(`${this.SapIntUrl}/${id}`, sapInt);
    }
    

    deleteSapInt(id: number): Observable<any> {
        return this._http.delete(`${this.SapIntUrl}/${id}`);
    }
}
