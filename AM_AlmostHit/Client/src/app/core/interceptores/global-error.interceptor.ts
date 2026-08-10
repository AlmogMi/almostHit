import { Injectable, ErrorHandler } from '@angular/core';
import { Observable } from 'rxjs';
import { ClientErrorService } from '@core/services/client-error.service';
import { Injector } from '@angular/core';

@Injectable()
export class GlobalErrorInterceptor implements ErrorHandler {
    constructor(
        private injector: Injector,
        private clientErrorService: ClientErrorService) { }

    handleError(error: any): void {
        const message = error.message ? error.message : error.toString();
        this.clientErrorService.error(message).subscribe(
            _ => { /*console.log('ErrorInterceptor',message, error); */ },
            err => { /*console.log('ErrorInterceptor log to server faild', err); */ }
        )

        throw error

    }
}
