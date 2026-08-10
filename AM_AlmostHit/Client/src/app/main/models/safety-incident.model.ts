
import { SafetyIncidentStatus } from '../enums/safety-incident-status.enum';

export class SafetyIncident {

   
    IncidentID: string = '';
    
    IncidentEmpFullName: string = '';
    //IncidentStatus: IncidentStatus;

    EmpMifal: string = '';

    IncidentEmpID: string = '';

    IncidentDate: Date;

    IncidentPlace: string = '';

    IncidentDesc: string = '';

    RootCause: string = '';

    SafetyMngID: string = '';

    SafetyMngFullName: string = '';

    ResponsibleEmpID: any = '';

    ResponsibleEmpFullName: any = '';

    isNeedInquiry: string = '';

    IncidentStatus: SafetyIncidentStatus ;
}
