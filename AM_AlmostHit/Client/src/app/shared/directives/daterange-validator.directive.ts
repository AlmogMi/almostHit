import { NG_VALIDATORS, FormControl } from '@angular/forms'
import { Directive, forwardRef } from '@angular/core';


@Directive({
    selector: '[rangeRequired]',
    providers: [
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => DateRangeValidator),
            multi: true
        }
    ]
})
export class DateRangeValidator {
    validate(c: FormControl) {
        let isValid = c.value &&
            c.value instanceof Array &&
            (c.value as Array<any>).length >= 2
            && c.value[0] && c.value[1];

        return isValid ? null : {
            validateDateRange: {
                valid: false
            }
        };
    }
}