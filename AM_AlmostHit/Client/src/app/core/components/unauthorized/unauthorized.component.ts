import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { environment } from '@environments/environment';

@Component({
    selector: 'iai-unauthorized',
    templateUrl: './unauthorized.component.html',
    styleUrls: ['./unauthorized.component.scss']
  })
  export class UnauthorizedComponent {

    constructor(public sanitaizer: DomSanitizer) {}

    nivaLink = `${environment.nivaUrl}?Guid2=${environment.appCode}`;

  }
