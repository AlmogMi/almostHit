import { switchMap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrgUnit } from '../models/org-tree.model';
import { tap, map } from 'rxjs/internal/operators';
import { HttpParams } from '@angular/common/http';
import { OrgUnitType } from '@shared/enums/org-unit-type.enum';

@Injectable({
    providedIn: 'root'
})
export class OrgUnitHanaService {

    // private orgUnitUrl = 'http://mmnibuilddev/activeDirectoryRestApi/api/OrgUnit';
    private orgUnitUrl = 'http://localhost/ActiveDirectoryRestApi/api/OrgUnit';



    constructor(private _http: HttpClient) {
        //this.getUserDetails();
    }

    // getOrgTreeStart(): Observable<OrgTree[]> {
    //     return this.getOrgTree('-1', '00000000', false);
    // }
    getOrgUnit(id: string): Observable<OrgUnit> {
        let prms = new HttpParams();
        prms = prms.append('id', id);
        return this._http.get<OrgUnit>(this.orgUnitUrl, { params: prms }).pipe(
            //tap(data => console.log(data))
        );
    }


    getOrgUnitChildren(parent: string, type: OrgUnitType  = OrgUnitType.N): Observable<OrgUnit[]> {
        let prms = new HttpParams();
        prms = prms.append('parent', parent)
            .append('type', `${type}`);
        return this._http.get<OrgUnit[]>(`${this.orgUnitUrl}/Children`, { params: prms }).pipe(
            //tap(data => console.log(data))
        );
    }

    FindOrgUnits(prefix: string, type: OrgUnitType = OrgUnitType.N): Observable<OrgUnit[]> {
        let prms = new HttpParams();
        prms = prms.append('prefix', prefix)
            .append('type', `${type}`);
        return this._http.get<OrgUnit[]>(`${this.orgUnitUrl}/Find`, { params: prms }).pipe(
            //tap(data => console.log(data))
        );

    }



}
