import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '@environments/environment';
import { Observable, observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FilesService {
  private filesUrl = `${environment.apiPrefix}/Files`;

  constructor(private _http: HttpClient) { }


  upload(files: File[]): Observable<boolean> {
    const formData = new FormData();
    for (let file of files) {
      formData.append('file', file, file.name)
    }
    return this._http.post<boolean>(this.filesUrl, formData);
  }

  download(fileName: string) :  Observable<Blob>  {
    let params = new HttpParams()
      .append('fileName', fileName);

    return this._http.get(`${this.filesUrl}/Download`, { responseType: "blob" , params: params })
  }

  getFile(fileName: string): Observable<ArrayBuffer> {
    let params = new HttpParams()
      .append('fileName', fileName);

    return this._http.get<ArrayBuffer>(`${this.filesUrl}`, { params: params });
  }


  readFile(file: File) : Observable<string> {
    const reader = new FileReader();
    //reader.readAsBinaryString(file);
    //reader.readAsArrayBuffer(file);
    reader.readAsDataURL(file);
    return Observable.create(observer => {
      reader.onloadend = () => {
        observer.next(reader.result);
        observer.complete();
      };
    })
  }
}
