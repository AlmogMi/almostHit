import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { HttpClient, HttpParams, HttpParamsOptions } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { NewSafetyIncidentComponent } from '../components/new-safety-incident/new-safety-incident.component';
import { SafetyManagerComponent } from '../components/safety-manager/safety-manager.component';
import { UserDetails } from '@core/models/user-details.model';
import { UserDetailsService } from '@core/services/user-details.service';
import { stringify } from 'querystring';
import { SafetyIncident } from '../models/safety-incident.model';
import { FixAction } from '../models/fix-action.model';
import { TableBody } from 'primeng/table';
import parse from 'date-fns/parse';

@Injectable({
    providedIn: 'root'
})
export class MainService {
    
    


    private EmployeeUrl = `${environment.apiPrefix}/Employee`;
    private IncidentUrl = `${environment.apiPrefix}/SafetyIncident`;


    public updateFixActionRemarks(FIXACTID: string, FixActionRemarks: string, IncidentID: string) {


        let params = new HttpParams({ fromObject: { FIXACTID: FIXACTID, Remarks: FixActionRemarks, IncidentID: IncidentID } });


        return this.http.get<any>(`${this.IncidentUrl}/updateFixActionRemarks`, { params });

    }


    // public openNewFixAct(fixAct: FixAction) {
    //   const body = { fixAct:fixAct };
    //   return this.http.post<boolean>(`${this.IncidentUrl}/openNewFixAct`, body);
    // }

    

    UpdateSafetyMngAnswer(IncidentID: string, RootCause: string, isNeedInquiry: string, ResponsibleEmpID: string, ResponsibleEmpFullName: string, SafetyMngID: string, SafetyMngFullName: string) {

        const body = { IncidentID: IncidentID, RootCause: RootCause, isNeedInquiry: isNeedInquiry, ResponsibleEmpID: ResponsibleEmpID, ResponsibleEmpFullName: ResponsibleEmpFullName, SafetyMngID: SafetyMngID, SafetyMngFullName: SafetyMngFullName }
        console.log('body', body);
        return this.http.post<boolean>(`${this.IncidentUrl}/UpdateSafetyMngAnswer`, body);

    }

    UpdateSafetyMngAnswerNeedInquiry(IncidentID: string, isNeedInquiry: string, SafetyMngID: string, SafetyMngFullName: string) {
        const body = { IncidentID: IncidentID, isNeedInquiry: isNeedInquiry, SafetyMngID: SafetyMngID, SafetyMngFullName: SafetyMngFullName}
        console.log('body', body);
        return this.http.post<boolean>(`${this.IncidentUrl}/UpdateSafetyMngAnswerNeedInquiry`, body);
      }

    public getSafetyIncidents() {
        return this.http.get<any>(`${this.IncidentUrl}/GetSafetyIncidents`);
    }




    private _userDetailsSubject = new BehaviorSubject<UserDetails>(new UserDetails());




    private currIncidentSubject = new BehaviorSubject<any>(new SafetyIncident());
    currIncident$: Observable<any> = this.currIncidentSubject.asObservable().pipe(shareReplay(1));



    UpdateCurrIncident(request: any) {

        console.log('%c in service UpdateCurrIncident', 'color:red', request)

        this.currIncidentSubject.next(request);


    }

    public get userDetailsSubject() {
        return this._userDetailsSubject;
    }

    public set userDetailsSubject(value) {
        this._userDetailsSubject = value;
    }

    private currUser$: Observable<UserDetails> = this.userDetailsSubject.asObservable().pipe(shareReplay(1));


    constructor(private http: HttpClient, private userDetailsService: UserDetailsService) {
        this.fetchCurrUser();


    }

    public isSafetyManager(IncidentEmpID: string, currentUserID: string): Observable<any> {

        let params = new HttpParams({ fromObject: { IncidentEmpID: IncidentEmpID, currentUserID: currentUserID } });

        return this.http.get<any>(`${this.IncidentUrl}/getSafetyManager`, { params });


    }

    openNewIncident(incident: SafetyIncident) {
        const body = { SafetyIncident: incident };
        return this.http.post<boolean>(`${this.IncidentUrl}/OpenNewIncident`, body);
    }

    private fetchCurrUser(): void {
        this.userDetailsService.getUserDetails().subscribe(
            (ud: UserDetails) => {
                this.userDetailsSubject.next(ud);
            }
        )
    }



    getCurrUser(): Observable<UserDetails> {
        return this.currUser$;
    }

    getEmployees(): Observable<any> {

        return this.http.get<any>(`${this.EmployeeUrl}/GetEmployees`,);

    }



    getSafetyIncidentByID(incidentID: string): Observable<SafetyIncident[]> {
        let params = new HttpParams();
        params = params.append(`incidentID`, incidentID);

        return this.http.get<any>(`${this.IncidentUrl}/GetSafetyIncidentByID`, { params: params });
    }

    public openNewFixActions(fixActions: FixAction[]): Observable<any[]>  {
        const body = { fixAct: fixActions };
        return this.http.post<FixAction[]>(`${this.IncidentUrl}/openNewFixActions`, body);
    }


    public SetIncidentStasusToFinish(incidentID:string, IncidentEmpID:string, ResponsibleEmpID:string, IncidentDesc:string, SafetyMngID:string, fixAction:FixAction) {
        // let params = new HttpParams();
        // params = params.append(`IncidentID`, IncidentID);
        // return this.http.get<any[]>(`${this.IncidentUrl}/SetIncidentStasusToFinish`, { params: params });
        console.log('fixAction in service ', fixAction)
        
       
        const fixActionToserver = fixAction;
        // fixAction.DeadLine = new Date(fixAction.DeadLine);
        fixActionToserver.DeadLine = parse(fixActionToserver.DeadLine.toString(), "dd/MM/yyyy", new Date())
            
        const body = { incidentID: incidentID, IncidentEmpID: IncidentEmpID, ResponsibleEmpID: ResponsibleEmpID, IncidentDesc:IncidentDesc, SafetyMngID: SafetyMngID ,fixAction:fixActionToserver};
        return this.http.post<any[]>(`${this.IncidentUrl}/SetIncidentStasusToFinish`, body);


    }

    getFixActionsByID(incidentID: string) {
        let params = new HttpParams();
        params = params.append(`incidentID`, incidentID);

        return this.http.get<any[]>(`${this.IncidentUrl}/GetFixActionsByID`, { params: params });

    }

    // public getFixActions() {
    //   return this.http.get<{[key:string]: FixAction[]}>(`${this.IncidentUrl}/GetFixActions`);
    // }

    public getFixActions() {
        return this.http.get<any[]>(`${this.IncidentUrl}/GetFixActions`);
    }

}
