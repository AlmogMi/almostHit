import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, ParamMap, Router } from '@angular/router';
import { UserDetailsService } from '@core/services/user-details.service';
import { IUserRequest, UserRequestStepStatus } from '@shared/models/user-request.model';
import { SafetyIncidentStatus } from 'app/main/enums/safety-incident-status.enum';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { MainService } from 'app/main/services/main.service';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-safety-main',
  templateUrl: './safety-main.component.html',
  styleUrls: ['./safety-main.component.scss']
})
export class SafetyMainComponent implements OnInit {

  currIncidentID: number = 0;
  currnetIncident: SafetyIncident;

  SafetyIncidentStatus = SafetyIncidentStatus;

  isNewIncident: boolean = true;

  incStatus: IUserRequest = {
    name: '',
    steps: [
      { label: 'דיווח חדש', status: UserRequestStepStatus.todo, routerLink: '' },
      { label: 'ממתין לממונה בטיחות', status: UserRequestStepStatus.todo, routerLink: '' },
      // { label: 'נדרש תחקיר', status: UserRequestStepStatus.todo, routerLink: '' },
      { label: 'ממתין לאחראי בירור', status: UserRequestStepStatus.todo, routerLink: '' },
      { label: 'הועבר לאחראי פעילות מתקנת', status: UserRequestStepStatus.todo, routerLink: '' },
      { label: 'דיווח הסתיים', status: UserRequestStepStatus.todo, routerLink: '' }

    ]

  }

  activeIndex: number;
  constructor(

    private mainService: MainService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private userDetailsService: UserDetailsService
  ) {


  }

  ngOnInit(): void {
 
    combineLatest([this.route.queryParamMap]).subscribe(
      ([params]) => {
        params.keys.forEach(
          (prop) => {
           
            if (prop.toLowerCase() == "incid") {
              this.isNewIncident = false;
              this.currIncidentID = parseInt(params.get(prop), 10);
              this.mainService.getSafetyIncidentByID(this.currIncidentID.toString()).subscribe(
                (currIncidents) => {

                  this.currnetIncident = currIncidents[0];
                 
                  if (this.currnetIncident.isNeedInquiry == "1") {
                    const inqIndex = 2;
                    this.incStatus.steps.splice(inqIndex, 0, { label: 'נדרש תחקיר', status: UserRequestStepStatus.todo, routerLink: '' });
                    
                    for (let index = 0; index < SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()]; index++) {
                      this.incStatus.steps[index].status = UserRequestStepStatus.done;
                    }
                    this.incStatus.steps[SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()]].status = UserRequestStepStatus.inProgress;
                  

                  }

                  else {
                    for (let index = 0; index < SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()] - 1; index++) {

                    
                     
                      this.incStatus.steps[index].status = UserRequestStepStatus.done;
                    }

                     
                      if (SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()] == 1)
                      {
                        this.incStatus.steps[0].status = UserRequestStepStatus.done;

                        this.incStatus.steps[1].status = UserRequestStepStatus.inProgress;
                      }
                      else
                      this.incStatus.steps[SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()]-1].status = UserRequestStepStatus.inProgress;

                  }

                  this.mainService.UpdateCurrIncident(currIncidents[0]);

                }
              );
            }

            
          }
        
        
        )
        
        
        
      }
      )
      
     
        if(this.isNewIncident){
          this.mainService.UpdateCurrIncident(new SafetyIncident());
        }
          
    this.mainService.getCurrUser().subscribe(
      (userDetails) => {
        console.log('user', userDetails);
      }
    )

  }

  handleIndexChange(currentIndex: number) {
    this.activeIndex = currentIndex;
  }

  handleStatusChanged(status: SafetyIncidentStatus) {

   
    if (this.incStatus.steps[4].status == UserRequestStepStatus.inProgress)
    {
     
      this.incStatus.steps[4].status = UserRequestStepStatus.todo;
      this.incStatus.steps[SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()] - 1].status = UserRequestStepStatus.inProgress;
      }
    
    else{
    this.incStatus.steps[SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()] - 2].status = UserRequestStepStatus.done;
    this.incStatus.steps[SafetyIncidentStatus[this.currnetIncident.IncidentStatus.toString()] - 1].status = UserRequestStepStatus.inProgress;
  }
    
    
    
    // this.cdr.detectChanges();
  }

  allInsidens() {
    this.router.navigate(['/safetyIncidents']);
  }

}
