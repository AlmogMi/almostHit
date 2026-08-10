import { FormGroup } from '@angular/forms';
import { SafetyIncident } from './models/safety-incident.model';
import { FixAction } from './models/fix-action.model';
import { parseISO, addHours, isEqual, isBefore, isAfter } from 'date-fns';
import { DateResult } from 'app/main/enums/date-result.enum';


export class SharedMethodes {

    public static patchForm2Obj(form: FormGroup): SafetyIncident {
        let incident: SafetyIncident = new SafetyIncident();
        
        Object.keys(form.controls).forEach(cntrlName => {

            incident[cntrlName] = form.get(cntrlName) ? form.get(cntrlName).value : null;
            if (cntrlName == "IncidentEmpID") {
                incident["IncidentEmpID"] = form.get(cntrlName).value.EmployeeID;
                incident["IncidentEmpFullName"] = form.get(cntrlName).value.FullName;
                incident["IncidentPlace"] = form.get(cntrlName).value.IncidentPlace;
                incident["IncidentDate"] = form.get(cntrlName).value.IncidentDate;
                incident["IncidentDesc"] = form.get(cntrlName).value.IncidentDesc;
            }
        });

        return incident;

    }

    public static patchForm2ObjFixAct(form: FormGroup): FixAction {
        let fixAction: FixAction = new FixAction();
        
        Object.keys(form.controls).forEach(cntrlName => {

            fixAction[cntrlName] = form.get(cntrlName) ? form.get(cntrlName).value : null;
          
            
        });

        return fixAction;

    }


    /**
 * Parses a date input and adjusts it to UTC based on the given offset.
 * @param input - The date input, either as a string or a Date object.
 * @param offset - The offset in hours from UTC.
 * @returns A Date object adjusted to UTC.
 */
public static parseDate(input: string | Date, offset: number): Date {
    let date: Date;

    if (typeof input === 'string') {
        // Parse ISO string to Date object
        date = parseISO(input);
    } else {
        // Use the provided Date object directly
        date = input;
    }

    // Adjust the date to UTC based on the offset
    return addHours(date, -offset);
}

/**
 * Compares two dates after normalizing them to UTC based on their respective offsets.
 * @param date1 - The first date input, either as a string or a Date object.
 * @param offset1 - The offset in hours from UTC for the first date.
 * @param date2 - The second date input, either as a string or a Date object.
 * @param offset2 - The offset in hours from UTC for the second date.
 * @returns A number indicating the comparison result:
 *          0 if dates are equal, -1 if date1 is before date2, 1 if date1 is after date2.
 */
public static compareDates(date1: string | Date, offset1: number, date2: string | Date, offset2: number): number {
    const normalizedDate1 = this.parseDate(date1, offset1);
    const normalizedDate2 = this.parseDate(date2, offset2);

    if (isEqual(normalizedDate1, normalizedDate2)) {
        return DateResult.Equal;
    } else if (isBefore(normalizedDate1, normalizedDate2)) {
        return DateResult.Before;
    } else {
        return DateResult.After;
    }
}


// export { parseDate, compareDates,DateResult };



}
