import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '@environments/environment';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeesService {
  private employeesUrl = `${environment.adServices}/HanaEmployees`;

  constructor(private _http: HttpClient) {

  }


  getEmployees(orgUnit: string): Observable<Employee[]> {
    let params = new HttpParams()
      .append('orgUnit', orgUnit);
    return this._http.get<Employee[]>(this.employeesUrl, { params: params })
  }
}
