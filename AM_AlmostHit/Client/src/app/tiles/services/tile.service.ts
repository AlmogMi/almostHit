import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, pipe, of } from 'rxjs';
import { environment } from '../../../environments/environment';

import { map, tap } from 'rxjs/operators';

import { Tile } from '../models/tile.model';
import { Store } from '@ngrx/store';


import { GridsterItem } from 'angular-gridster2';
import { TileSize } from '../enums/tile-size.enum';
import { BankItemState } from '../enums/bank-item-state.enum';

@Injectable({
    providedIn: 'root'
})
export class TileService {
    private tileDataUrl = `${environment.apiPrefix}/Tiles`;

    constructor(private _http: HttpClient) {

    }

    public generateDashboardFromServer(): Observable<Tile[]> {
        const url = this.tileDataUrl;// + '/5';
        return this._http.get<Tile[]>(url);
        // const dashboard: Tile[] = [
        //     {
        //         ID: '1000',
        //         name: 'פרטים',
        //         description: 'בבבב',
        //         icon: 'icon-iai-place',
        //         components: { A: 'SimpleNumber', B: 'TileDefault', C: 'TileDefault', D: 'TileDefault', E: 'DirectionApproval' },
        //         isMandatory: false,
        //         orderValue: 1,
        //         bankState: BankItemState.Active,
        //         gridsterProps: { cols: 2, rows: 1, y: 0, x:0 },
        //         tags: ['with data']
        //     },
        //     {
        //         ID: '1001',
        //         name: 'פרטים',
        //         description: 'אאא אא',
        //         icon: 'icon-iai-home',
        //         components: { A: 'SimpleNumber', B: 'TileDefault', C: 'TileDefault', D: 'TileDefault', E: 'DirectionApproval' },
        //         isMandatory: true,
        //         orderValue: 2,
        //         bankState: BankItemState.Active,
        //         gridsterProps: { cols: 1, rows: 1, y: 0, x: 1 },
        //         tags: ['big']

        //     },
        //     {
        //         ID: '1002',
        //         name: 'פרטים',
        //         description: 'גגגג גג',
        //         icon: 'icon-iai-home',
        //         components: { A: 'SimpleNumber', B: 'TileDefault', C: 'TileDefault', D: 'TileDefault', E: 'DirectionApproval' },
        //         isMandatory: false,
        //         orderValue: 3,
        //         bankState: BankItemState.Active,
        //         gridsterProps: { cols: 2, rows: 2, y: 0, x: 2 },
        //         tags: ['big', 'with data']
        //     }
        // ];

        // return dashboard;

    }


    public saveTile(tile: Tile): Observable<string> {
        return this._http.post<any>(`${this.tileDataUrl}`, tile);
    }
}
