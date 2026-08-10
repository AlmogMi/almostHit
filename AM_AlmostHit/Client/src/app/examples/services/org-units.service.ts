import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrgUnit } from '@shared/models/org-tree.model';

@Injectable({
  providedIn: 'root'
})
export class OrgUnitsService {
  private orgUnitsUrl = `${environment.adServices}/HanaOrgUnits`;

  constructor(private _http: HttpClient) {

  }


  getOrgUnits(parentId: string): Observable<OrgUnit[]> {
    let params = new HttpParams()
      .append('parentId', parentId);
    return this._http.get<OrgUnit[]>(this.orgUnitsUrl, { params: params })
  }



  getParent(orgUnitId: string): Observable<OrgUnit> {
    let params = new HttpParams()
      .append('id', orgUnitId);
    return this._http.get<OrgUnit>(`${this.orgUnitsUrl}/Parent`, { params: params })
  }
}
