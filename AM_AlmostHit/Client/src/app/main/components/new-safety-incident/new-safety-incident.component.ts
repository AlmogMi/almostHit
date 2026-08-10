import { Component, OnInit,OnDestroy, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { UserDetails } from '@core/models/user-details.model';
import { MainService } from 'app/main/services/main.service';
import { SafetyIncidentStatus,SafetyIncidentStatusDescriptions2Heb } from 'app/main/enums/safety-incident-status.enum';
import { SharedMethodes } from 'app/main/shared-methodes';
import { combineLatest } from 'rxjs';
import { timeout } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-safety-incident',
  templateUrl: './new-safety-incident.component.html',
  styleUrls: ['./new-safety-incident.component.scss'],
})
export class NewSafetyIncidentComponent implements OnInit, AfterViewInit {

  currIncident: SafetyIncident;
  currUser: UserDetails;

  generalFilResult;

  dateTime: Date;

  allEmps: any[];
  safetyIncidentStaus: SafetyIncidentStatus
  // SafetyIncidentStatusDescriptions2Heb : SafetyIncidentStatusDescriptions2Heb
  myForm: FormGroup;
  constructor(private mainService: MainService, private fb: FormBuilder, private cdr: ChangeDetectorRef, private router: Router) {

    
    

    this.dateTime = new Date();
		this.dateTime.setDate(this.dateTime.getDate());

    // this.mainService.getCurrUser().subscribe(
    // 	(data) => {
    //     this.currUser = data;

    // 	})

    // this.currIncident = new SafetyIncident();


  }
  ngAfterViewInit(): void {
    console.log("in ngAfterViewInit")

  }


  ngOnInit(): void {

    this.mainService.currIncident$.subscribe(
      (data) => {
        this.currIncident = data
        this.InitForm();

        if (this.currIncident.IncidentID) {//existing
        
          this.myForm.disable()
          

        }
        


      });


    combineLatest([this.mainService.getEmployees(), this.mainService.getCurrUser()]).subscribe(
      ([emps, data]) => {
        this.currUser = data;
        this.allEmps = emps;


        const employee = this.allEmps.find(
          (emp) => {
            return emp.EmployeeID == this.currIncident.IncidentEmpID;
          })
        // console.log('this.currUser', this.currUser)
        // console.log('employee', employee)
        //console.log('emp.EmployeeID',employee.EmployeeID)

        // console.log('all_emps', this.allEmps);
        // this.cdr.detectChanges();

        // console.log('this.myForm before set incidentEmpID', this.myForm);
        this.myForm.controls.IncidentEmpID.setValue(employee);
        // console.log('this.myForm after set incidentEmpID', this.myForm);

      })



    //     this.mainService.getEmployees().subscribe(
    //       (data) => {
    //         this.allEmps = data;

    //         const employee = this.allEmps.find(
    //           (emp) =>{
    //             // console.log('this.currUser',this.currUser)
    //             // console.log('emp.EmployeeID',emp.EmployeeID)
    //             return emp.EmployeeID.substring(2) == this.currUser.NumberID
    //           }

    //         )
    // console.log('employee',employee)
    //         this.myForm.controls.IncidentEmpID.setValue(employee);
    //         // add the diifs props between this.currUser and emp



    //       })

  }


  private InitForm() {



    this.myForm = this.fb.group({
      IncidentEmpID: [this.currIncident.IncidentEmpID, Validators.required],
      IncidentDate: [this.currIncident.IncidentDate == null ? null : new Date(this.currIncident.IncidentDate), Validators.required],
      IncidentPlace: [this.currIncident.IncidentPlace, Validators.required],
      IncidentDesc: [this.currIncident.IncidentDesc, Validators.required]

    })


    

    


  }

  ngOnDestroy() {
    this.myForm.reset();
  }


  filterAutoCom(event, option2FilterFrom, optionLbl, optionVal, isFilterByLbl = true) {
    let query = event.query;
    let distinctValues = new Set();

    this.generalFilResult = option2FilterFrom.filter(
      (opt) => {
        // if (!!query) {
        // 	return
        // }
        const queryWords = query.toLowerCase().split(' ');
        const filterFieldLabel = opt[optionLbl]
        const filterFieldValue = opt[optionVal];

        // const filterFieldWords = filterField.toLowerCase().split(' ');

        return distinctValues.has(filterFieldValue)
          ? false
          : (distinctValues.add(filterFieldValue),
            queryWords.every(
              (queryWord) =>
                filterFieldLabel.includes(queryWord) || filterFieldValue.includes(queryWord)
            )
          );

      }).slice(0, 50);
  }

  check() {
    console.log('this.myForm from html', this.myForm)
  }


  allInsidens(): void {
    this.router.navigate(['/safetyIncidents']);
    // console.log("this.router.navigate(['/incidents'])");

  }

  onApprove() {
    let incident = SharedMethodes.patchForm2Obj(this.myForm);
    this.mainService.openNewIncident(incident).subscribe(
      (result) => {

        if (result) {
          alert("השמירה הצליחה");

          timeout(1000);
          this.allInsidens();
        }


      }

    );
  }


}
