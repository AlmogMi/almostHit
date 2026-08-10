import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, pipe, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { map, tap } from 'rxjs/operators';
import { GridsterItem } from 'angular-gridster2';

import { TileData } from '../models/tile-data.model';

@Injectable({
    providedIn: 'root'
})
export class TileDataService {
    private tileDataUrl = `${environment.apiPrefix}/TilesData`;

    constructor(private _http: HttpClient) {

    }

    public getTileData(tileId: string): Observable<TileData> {
        let url = `${this.tileDataUrl}/${tileId}`;
        let prms = new HttpParams();
        prms.append('tileID', `${tileId}`);
        //`${this.SapIntUrl}/${id}`
        return this._http.get<TileData>(url);

    }

}
