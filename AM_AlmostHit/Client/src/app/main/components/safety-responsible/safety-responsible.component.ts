import { Component, OnInit, ChangeDetectorRef, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { SharedMethodes } from 'app/main/shared-methodes';
import { Observable, Subject, Subscription, combineLatest } from 'rxjs';
import { FixAction } from 'app/main/models/fix-action.model';
import { MainService } from 'app/main/services/main.service';
import { SafetyIncidentStatus } from 'app/main/enums/safety-incident-status.enum';
import { switchMap, takeUntil, timeout } from 'rxjs/operators';
import { format, parse, isBefore, isAfter } from 'date-fns';
import { UserDetails } from '@core/models/user-details.model';


@Component({
    selector: 'app-safety-responsible',
    templateUrl: './safety-responsible.component.html',
    styleUrls: ['./safety-responsible.component.scss']
})
export class SafetyResponsibleComponent implements OnInit {

    @Output() statusChanged = new EventEmitter<SafetyIncidentStatus>();

    fixActForm: FormGroup;
    fixAction: FixAction;

    fixActions: FixAction[];

    hasFixActions: boolean = false;

    allEmps: any[] = [];

    currnetIncident: SafetyIncident;
    SafetyIncidentStaus = SafetyIncidentStatus;
    isCollapsed = true;

    generalFilResult;

    currentUser: UserDetails;

    dateTime: Date;
    fixActionEmp: any;


    displayDialog: boolean = false; // Controls the dialog visibility
    dialogResult: string = ''; // Stores the result of the dialog


    destroy$ = new Subject<void>();

    progressCards: FixAction[] = [];
    finishedCards: FixAction[] = [];

    constructor(private mainService: MainService, private fb: FormBuilder, private cdr: ChangeDetectorRef) {
        this.fixAction = new FixAction();
        // this.fixActions = [];

        this.dateTime = new Date();
        this.dateTime.setDate(this.dateTime.getDate());

        this.mainService.getCurrUser().subscribe(
            (user) => {
                this.currentUser = user;
            }
        )


        this.initForm();
    }

    ngOnInit(): void {

        this.mainService.getEmployees().subscribe(
            emps => {
                this.allEmps = emps;
                // this.cdr.detectChanges();
            }
        );
        // this.mainService.currIncident$.subscribe(
        //     (incident) => {
        //         console.log('%csubscribe to currIncident in component', 'color:red', incident)
        //         this.currnetIncident = incident;

        //         this.isCollapsed = !(this.currnetIncident.IncidentStatus == SafetyIncidentStatus[SafetyIncidentStatus.SafetyManager.toString()]);

        //     });


        // this.mainService.getFixActionsByID().subscribe(
        //     (data) => {

        //         // this.fixActions.push(data.forEach((fixAct) => { return { ...fixAct,cssClass:this.getRowClasses(fixAct) } }
        //         // )
        //         // )
        //         this.fixActions = data;


        //         // this.getRowClasses()
        //     });


        this.mainService.currIncident$.pipe(//this is first
            switchMap(
                (first) => {
                    this.currnetIncident = first
                    console.log('%csubscribe to currIncident in component', 'color:red', first)

                    this.isCollapsed = !(this.currnetIncident.IncidentStatus == SafetyIncidentStatus[SafetyIncidentStatus.SafetyManager.toString()]);


                    return this.mainService.getFixActionsByID(this.currnetIncident.IncidentID) //this is second
                }),
            takeUntil(this.destroy$))
            .subscribe(
                (second) => {

                    this.fixActions = second.map(
                        (row) => {

                            row.DeadLine = format(parse(row.DeadLine, "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")



                            return row;
                        });



                    this.fixActions.forEach(fixA => {

                        fixA.Status == 'Open' ? this.move2Progress(fixA) : this.move2Finished(fixA);
                        // if (fixA.EmpId == this.currentUser.NumberID.substring(2))
                        // {

                        //     }

                    });





                }



            )





    }


    private initForm() {
        this.fixActForm = this.fb.group(
            {
                FixActionEmpID: [this.fixAction.EmpId, Validators.required],
                FixActionToDo: [this.fixAction.FixActTODO, Validators.required],
                FixActionDeadLine: [this.fixAction.DeadLine, Validators.required],
                FixActionEmpRemarks: [this.fixAction.FixActEmpRemarks]

            }
        )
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

    addFixAction(event: any) {
        console.log('%c addFixAction in component', 'color:red', this.currnetIncident)

        this.hasFixActions = true;
        this.onApprove(
            new FixAction(this.currnetIncident.IncidentID,
                this.fixActForm.controls.FixActionEmpID.value.EmployeeID.toString(),
                this.fixActForm.controls.FixActionEmpID.value.FullName.toString(),
                this.fixActForm.controls.FixActionToDo.value.toString(),
                this.fixActForm.controls.FixActionDeadLine.value)
        );


        alert(' משימת פעילות מתקנת נוצרה עבור ' + this.fixActForm.controls.FixActionEmpID.value.FullName)


        this.fixActForm.controls.FixActionEmpID.reset();
        this.fixActForm.controls.FixActionToDo.reset();
        this.fixActForm.controls.FixActionDeadLine.reset();

    }
    onFixActStatusChanged(event, fixAct) {

    }

    onApprove(fixAct) {
        //let fixAct = SharedMethodes.patchForm2ObjFixAct(this.fixActForm);
        // this.mainService.openNewFixAct(fixAct).subscribe(
        //   (result) => {
        //     if (result) {
        //       alert("השמירה הצליחה");
        //     }
        //   }
        // );
        let fixActTemp: FixAction[];
        this.mainService.openNewFixActions(fixAct).subscribe(
            (updatedFixAct) => {
                // if (result) {
                alert("השמירה הצליחה");
                //     this.fixActions = [];
                // }

                fixActTemp = updatedFixAct.map(
                    (row) => {

                        row.DeadLine = format(parse(row.DeadLine, "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")
                        return row;
                    });

                this.move2Progress(fixActTemp[0]);
                this.currnetIncident.IncidentStatus = SafetyIncidentStatus[SafetyIncidentStatus.FixAction.toString()];
                this.statusChanged.emit(SafetyIncidentStatus.FixAction);




                // updatedFixAct.DeadLine = new Date(format(parse(updatedFixAct.DeadLine.toString(), "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy"))


                this.cdr.detectChanges();


                // updatedFixAct.Status == 'Open' ? this.move2Progress(updatedFixAct) : this.move2Finished(updatedFixAct);

            }
        );
    }

    move2Progress(fixAct: any) {



        this.progressCards.push(fixAct)
    }

    move2Finished(fixAct: any) {
        // this .mainService.updateFixActionRemarks(fixAct.ACTID, fixAct.FixActEmpRemarks, fixAct.IncidentID ).subscribe()


        this.finishedCards.push(fixAct)

    }

    openDialog(fixAct: FixAction): void {
        this.displayDialog = true;
        this.fixAction = fixAct;
    }

    onYes(): void {
        // console.log(' this.fixActions!!', this.fixActions, this.fixAction);
        this.mainService.updateFixActionRemarks(this.fixAction.ACTID, this.fixAction.FixActEmpRemarks, this.fixAction.IncidentID).subscribe(
            (updatedFixAction) => {
               
                this.fixActions = updatedFixAction;
            });
        // console.log(' this.fixActions!!', this.fixActions);
        this.displayDialog = false;
        let index = this.progressCards.findIndex(
            (fix) => {
                return fix.ACTID == this.fixAction.ACTID
            })

        this.progressCards.splice(index, 1)

        this.finishedCards.push({ ...this.fixAction });
        // this.cdr.detectChanges();


        if (this.progressCards.length == 0) {
            this.mainService.SetIncidentStasusToFinish(this.currnetIncident.IncidentID, this.currnetIncident.IncidentEmpID, this.currnetIncident.ResponsibleEmpID.EmployeeID, this.currnetIncident.IncidentDesc, this.currnetIncident.SafetyMngID, this.fixAction).subscribe(
                () => {
                    console.log('no more open fix actions');
                    this.currnetIncident.IncidentStatus = SafetyIncidentStatus[SafetyIncidentStatus.Finished.toString()];
                    this.statusChanged.emit(SafetyIncidentStatus.Finished);
                    //this.currnetIncident.IncidentStatus = SafetyIncidentStatus.Finished;


                }
            );



        }



    }

    onNo(): void {
        this.dialogResult = 'You clicked No!';
        this.displayDialog = false;
    }

    getRowClass(fixAction: FixAction) {
        console.log('change color', fixAction)
        if (fixAction.Status == "Closed") {

            return 'closedStatus';

        }
    }
}
