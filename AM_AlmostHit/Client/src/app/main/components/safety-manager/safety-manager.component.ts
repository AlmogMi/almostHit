import { Component, OnInit } from '@angular/core';
import { combineLatest } from 'rxjs';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { MainService } from 'app/main/services/main.service';
import { ActivatedRoute, Params, ParamMap, Router } from '@angular/router';
import { emptyObjectsAreNotAllowedMsg } from '@ngrx/store/src/models';
import { SafetyIncidentStatus } from 'app/main/enums/safety-incident-status.enum';
import { switchMap, timeout, takeUntil } from 'rxjs/operators';
import { UserDetails } from '@core/models/user-details.model';


@Component({
  selector: 'app-safety-manager',
  templateUrl: './safety-manager.component.html',
  styleUrls: ['./safety-manager.component.scss']
})
export class SafetyManagerComponent implements OnInit {


  NI: boolean = true;

  isNeedManagerApproval: boolean = true;
  isInquiryChecked = false;

  currIncident: SafetyIncident = new SafetyIncident();

  SafetyIncidentStatus = SafetyIncidentStatus;

  currentUser: UserDetails;

  isSafetyManagerStatus = true;

  generalFilResult;

  isSafetyManager: boolean = false;



  NeedInquery = [
    { label: "כן", code: "1" },
    { label: "לא", code: "0" }
    

  ];

  isNeedInquiry: boolean = false;





  allEmps: any[] = [];
  constructor(private mainService: MainService,private router: Router ) {

    this.mainService.getCurrUser().subscribe(
      (user) => {
        this.currentUser = user;
      }
    )

    combineLatest([this.mainService.getEmployees()]).subscribe(


      ([emps]) => {

        this.allEmps = emps;
     
        this.swapRespEmpIDWithObj();


      })
    
    this.mainService.currIncident$.pipe(
      switchMap(
        (incident) => {
          this.currIncident = incident;
          // this.swapRespEmpIDWithObj()

          if (this.currIncident.isNeedInquiry == "1")
            this.isNeedInquiry = true;

          if (this.currIncident.isNeedInquiry == "0")
            this.isNeedInquiry = false;

          // this.inquiryResponsible.EmployeeID = this.currIncident.ResponsibleEmpID;

          this.isSafetyManagerStatus = (this.currIncident.IncidentStatus == SafetyIncidentStatus[SafetyIncidentStatus.SafetyManager.toString()]);
        
         
          return this.mainService.isSafetyManager(this.currIncident.IncidentEmpID, this.currentUser.NumberID);


          //  this.mainService.isCurrentUserIsSafetyMng(this.currIncident.IncidentID);
        })
    ).subscribe(

      (sMangers) => {
        if (sMangers) {
          this.isSafetyManager = true;
        
        }
       
      }

      

    )
    // this.mainService.currIncident$.subscribe(
    //   (incident) => {


    //     this.currIncident = incident;
    //     this.swapRespEmpIDWithObj()

    //     if (this.currIncident.isNeedInquiry == "1")
    //       this.isNeedInquiry = true;

    //     if (this.currIncident.isNeedInquiry == "0")
    //       this.isNeedInquiry = false;

    //     // this.inquiryResponsible.EmployeeID = this.currIncident.ResponsibleEmpID;

    //     this.isSafetyManagerStatus = !(this.currIncident.IncidentStatus == SafetyIncidentStatus[SafetyIncidentStatus.SafetyManager.toString()]);
    //   }

    // )

  }


  swapRespEmpIDWithObj() {
    const empTmp = this.allEmps.find(
      (emp) => {
        return emp.EmployeeID == this.currIncident.ResponsibleEmpID;
      })

    this.currIncident.ResponsibleEmpID = empTmp ? empTmp : this.currIncident.ResponsibleEmpID
  

    



  }

  ngOnInit(): void {

    

  }

  checkNeedInquiry(event: any) {

    // this.isNeedInquiry = false;
    // let element = document.getElementById("linkDiv");
    // element.removeAttribute("hidden");

    //   this.isNeedInquiry = true;

    // console.log("this.isNeedInquiry", this.isNeedInquiry);
  }

  checknNoNeedInquiry(event: any) {
    // this.isNeedInquiry = false;
    // let element = document.getElementById("linkDiv");
    // element.setAttribute("hidden", "hidden");

    // console.log("this.isNeedInquiry", this.isNeedInquiry);
  }

  checkNeedManagerApproval(event: any) {

    // this.isNeedInquiry = false;
    // this.isNeedManagerApproval = true;
    // console.log("this.isNeedManagerApproval", this.isNeedManagerApproval);
  }
  inputChange(event) {
    console.log('in input change', event)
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

  needInqueryClicked(event: any) {
    if (event.index == 1)
      this.isNeedInquiry = false;

    if (event.index == 0) {
      this.isNeedInquiry = true;
      // this.currIncident.ResponsibleEmpID = "1";
      // this.currIncident.RootCause = "1";
    }

    
   
  }



  onApprove() {
    if (this.isNeedInquiry)
      this.currIncident.isNeedInquiry = "1";

    else
      this.currIncident.isNeedInquiry = "0";

    //todo: TAKE  LOOK ON this.currIncident.ResponsibleEmpID.EmployeeID
    console.log('this.isNeedInquiry**', this.isNeedInquiry)
    if (this.isNeedInquiry) { 
      console.log('this.isNeedInquiry', this.isNeedInquiry)
      this.mainService.UpdateSafetyMngAnswerNeedInquiry(this.currIncident.IncidentID, this.currIncident.isNeedInquiry,this.currentUser.NumberID, this.currentUser.LastName + " " + this.currentUser.FirstName).subscribe(
    
        (result) => {

          if (result) {
            alert("השמירה הצליחה");


            this.allInsidens();
          }


        }
      );
    }
    else {
      console.log('this.isNeedInquiry!!', this.isNeedInquiry)
      this.mainService.UpdateSafetyMngAnswer(this.currIncident.IncidentID, this.currIncident.RootCause, this.currIncident.isNeedInquiry, this.currIncident.ResponsibleEmpID.EmployeeID, this.currIncident.ResponsibleEmpID.FullName, this.currentUser.NumberID, this.currentUser.LastName + " " + this.currentUser.FirstName).subscribe(
    
        (result) => {

          if (result) {
            alert("השמירה הצליחה");


            this.allInsidens();
          }


        }
      );
    }
  }

  checkIfCanApprove():boolean
  {
    let btnDisable: boolean = true;

    console.log('this.isSafetyManagerStatus', this.isSafetyManagerStatus)
    console.log('this.isNeedInquiry', this.isNeedInquiry)

    if(this.isSafetyManagerStatus && this.isNeedInquiry)
    {
      btnDisable = false;
    }

    else if (this.isSafetyManagerStatus && !this.isNeedInquiry)
    {
      console.log('this.currIncident.RootCause', this.currIncident.RootCause)
      console.log('this.currIncident.ResponsibleEmpID', this.currIncident.ResponsibleEmpID)

      if (!!this.currIncident.RootCause && !!this.currIncident.ResponsibleEmpID)
      {
        btnDisable = false;
        }
      }
    
    return btnDisable;
  }

  allInsidens(): void {
		this.router.navigate(['/incidents']);
		// console.log("this.router.navigate(['/incidents'])");

	}
}
