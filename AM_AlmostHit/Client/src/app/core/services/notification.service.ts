import { switchMap } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notification } from '../models/notification.model';
import { tap, map } from 'rxjs/internal/operators';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private notificationUrl = `${environment.apiPrefix}/Notifications`;

  constructor(private _http: HttpClient) {
      //this.getUserDetails();
  }

  getNotification(id: number): Observable<Notification>   {
    return this._http.get<Notification>(`${this.notificationUrl}/${id}`);
}

  getNotifications(): Observable<Notification[]>   {
      return this._http.get<Notification[]>(this.notificationUrl).pipe(
        // map((data: Response) => data['value'] as Notification[]),
      );
  }


  patchNotification(id: number, notificationDelta: any): Observable<Notification> {
    return this._http.patch<Notification>(`${this.notificationUrl}(${id})`, notificationDelta).pipe(
      tap(data =>  console.log(data, 'Patch notification success') ),
      switchMap(_ => this.getNotification(id))
    )
  }

  updateNotificationAsRead(id: number, notification: Notification): Observable<Notification> {
    return this._http.put<Notification>(`${this.notificationUrl}/${id}`, notification);
 }
}
