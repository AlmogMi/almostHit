import { switchMap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/internal/operators';

@Injectable({
  providedIn: 'root'
})
export class UsageService {

  private usageUrl = `${environment.apiPrefix}/Usage`;

  constructor(private _http: HttpClient) {
  }

  insertUsage() {
    return this._http.post<any>(`${this.usageUrl}`, {})
      .subscribe(
        _ => console.log('insert usage')
      );
  }

}

export function insertUsage(usageService: UsageService) {
  return () => usageService.insertUsage();
}
