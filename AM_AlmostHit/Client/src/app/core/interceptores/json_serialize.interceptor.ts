import { Injectable } from '@angular/core';
import {
    HttpEvent,
    HttpHandler,
    HttpHeaderResponse,
    HttpInterceptor,
    HttpProgressEvent,
    HttpRequest,
    HttpResponse,
    HttpSentEvent,
    HttpUserEvent,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class JsonSerializeInterceptor implements HttpInterceptor {

    dateRegexMicrosoft = /\/Date\((-?[0-9]*?)([+-][0-9]*)?\)\//;
    dateRegexIso8061 = /(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(.[0-9]+)?(Z)?/;

    formatHandeling = DateFormatHandling.IsoDateFormat;

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpSentEvent | HttpHeaderResponse
    | HttpProgressEvent | HttpResponse<any> | HttpUserEvent<any>> {
        req = req.clone({});
        if (req.body) {
            this.handelDateConvertion(req.body, ConvetsionType.DateToString);
        }
        return next.handle(req)
        .pipe(
        tap((event: HttpEvent<any>) => {
            if (event instanceof HttpResponse) {
                this.handelDateConvertion(event.body, ConvetsionType.StringToDate);
            }
        }));
    }


    handelDateConvertion(object: any, convetsionType: ConvetsionType) {
       if (!object || !(object instanceof Object)) {
            return;
       }
    //    if (object instanceof Array) {
    //        for (const item of object) {
    //            this.convertDate(item, conversionType);
    //        }
    //    }
       for (const key in object) {
            if (typeof object[key] === 'string' && convetsionType === ConvetsionType.StringToDate &&
                (this.dateRegexMicrosoft.test(object[key]) || this.dateRegexIso8061.test(object[key]))) {
                object[key] = this.convertStringToDate(object[key]);
            } else if (object[key] instanceof Date && convetsionType === ConvetsionType.DateToString) {
                object[key] = this.convertDateToString(object[key]);
            } else if (object[key] instanceof Object || object[key] instanceof Array) {
                this.handelDateConvertion(object[key], convetsionType);
            }
        }
    }

    convertStringToDate(dateStr: string): Date {
        switch (this.formatHandeling) {
            case DateFormatHandling.MicrosoftDateFormat:
                const timeInMiliseconds = parseInt(('' + dateStr).replace('/Date(', '').replace(')/', ''), 10);
                return new Date(timeInMiliseconds);
            case DateFormatHandling.IsoDateFormat:
            default:
                return new Date(dateStr);
        }
    }

    convertDateToString(date: Date): string {
        switch (this.formatHandeling) {
            case DateFormatHandling.MicrosoftDateFormat:
                return '/Date(' + date.getTime() + ')/';
            case DateFormatHandling.IsoDateFormat:
                return date.toISOString();

        }
        return '';
    }
}


enum ConvetsionType {
    DateToString,
    StringToDate
}

enum DateFormatHandling {
    IsoDateFormat,
    MicrosoftDateFormat
}
