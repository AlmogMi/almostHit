import { Component, OnInit, ViewChild, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { FixAction } from 'app/main/models/fix-action.model';
import { switchMap, takeUntil, timeout } from 'rxjs/operators';
import { FixActionStatus, FixActionStausDescriptions } from 'app/main/enums/fix-action-status.enum';
import { Observable, Subject, Subscription, combineLatest } from 'rxjs';
import { format, parse, isBefore, isAfter } from 'date-fns';
import { DatePipe, formatDate } from '@angular/common';
import { EnumDescPipe } from 'app/main/pipes/enum-desc.pipe';
import { MainService } from 'app/main/services/main.service';
import { Table } from 'primeng/table';
import { UserDetails } from '@core/models/user-details.model';
import { SafetyIncidentStatus, SafetyIncidentStatusDescriptions } from 'app/main/enums/safety-incident-status.enum';




@Component({
    selector: 'app-fix-action',
    providers: [EnumDescPipe],
    templateUrl: './fix-action.component.html',
    styleUrls: ['./fix-action.component.scss']
})
export class FixActionComponent implements OnInit {

    @ViewChild('dt') FixActionsTable: Table;

    filteredValues: any = {};



    fixActForm: FormGroup;
    fixActions: FixAction[];


    fixAction: FixAction;

    currnetIncident: SafetyIncident;

    FixActionStausDescriptions = FixActionStausDescriptions;
    FixActionStaus = FixActionStatus;

    destroy$ = new Subject<void>();

    displayDialog: boolean = false; // Controls the dialog visibility
    dialogResult: string = ''; // Stores the result of the dialog

    currentUser: UserDetails;





    constructor(private mainService: MainService, private statusPipe: EnumDescPipe, private fb: FormBuilder, private cdr: ChangeDetectorRef
        // , private datePipe: DatePipe

    ) {

        const dateToday = formatDate(new Date(), 'dd/MM/yyyy', 'en_GB');



        // formatDate(this.dateToday, 'dd/MM/yyyy', 'il');



        this.mainService.currIncident$.pipe(//this is first
            switchMap(
                (first) => {
                    this.currnetIncident = first



                    return this.mainService.getFixActionsByID(this.currnetIncident.IncidentID) //this is second
                }),
            takeUntil(this.destroy$))
            .subscribe(
                (second) => {

                    this.fixActions = second.map(
                        (row) => {

                            row.DeadLine = format(parse(row.DeadLine, "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")

                            if (dateToday > row.DeadLine) {
                                console.log("date late");
                            }

                            return row;
                        });



                    this.filteredValues = this.CreateDistoncFilteredColumns();





                }
            )



        this.mainService.getCurrUser().subscribe(
            (user) => {
                this.currentUser = user;

            }
        )




        this.initForm();



    }

    getRowClasses(row: any) {
        const dateToday = formatDate(new Date(), 'dd/MM/yyyy', 'en_GB');
        return {
            'closed-row': row.Status == 'Closed',
            'open-row': row.Status == 'Open',
            'fixActDueDate': dateToday > row.DeadLine && row.Status != 'Closed'
        }
    }



    ngOnInit(): void {



    }

    ngAfterViewInit() {
        console.log('in ngAfterViewInit')

    }

    private initForm() {
        // this.fixActForm = this.fb.group(
        //   {
        //     FixActionEmpID:[this.fixAction.EmpId, Validators.required],
        //     FixActionToDo: [this.fixAction.FixActTODO, Validators.required],
        //     FixActionDeadLine: [this.fixAction.DeadLine, Validators.required],
        //     FixActionEmpRemarks: [this.fixAction.FixActEmpRemarks]

        //   }
        // )
    }


    CreateDistoncFilteredColumns() {
        const columns2Filter = this.FixActionsTable.filters;
        const data2Filter = this.fixActions;
        console.log("this.FixActionsTable.filters", this.FixActionsTable.filters);
        console.log("this.fixActions", this.fixActions);

        return Object.keys(columns2Filter).reduce((options, columnName) => {
            if (columnName === "Status") {
                options[columnName] = this.CreateDistinctOptions(data2Filter, columnName).map((fixActStatus) => ({
                    label: FixActionStausDescriptions[FixActionStatus[fixActStatus.value]],
                    value: fixActStatus.value

                }));

                console.log("options[columnName]", options[columnName]);
            }

            // else if (columnName === "EmpFullName") {
            //     options[columnName] = this.CreateDistinctOptions(data2Filter, columnName).map((fullName) => ({
            //         label: FixActionStausDescriptions[fullName.value],
            //         value: fullName.value,
            //     }));
            // }
            else {
                console.log("options[columnName]", options[columnName]);
                options[columnName] = this.CreateDistinctOptions(data2Filter, columnName);

            }
            // console.log("options", options);
            return options;
        }, {});

    }

    CreateDistinctOptions(data: any[], columnName: string) {
        console.log("data", data);
        console.log("columnName", columnName);

        return [... new Set(data.map((item) => item[columnName]))].map((value) => ({
            label: value,
            value: value,
        }));
        // combineLatest([this.mainService.getIncidents()]).subscribe(
        //   (data) => {
        //     this.incidents = data.map(
        //       (row) => {
        //         row.IncidentDate = format(parse(row.IncidentDate, "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")
        //         return row;
        //       });

        //     this.filteredStatuses = this.CreateDistoncFilteredColumns(this.fixAxtTableable);
        //     //this.getUniqueInsidenStatus();
        //   }

        // )
    }

    onRowEditInit(fixAction: FixAction) {
        // this.clonedProducts[product.id as string] = { ...product };
        console.log('fixAction', fixAction);
    }

    onRowEditSave(fixAction: FixAction) {

        this.openDialog();
        this.fixAction = fixAction;
        // this.mainService.updateFixActionRemarks(fixAction);



    }

    onRowEditCancel(fixAction: FixAction, index: number) {
        // this.products[index] = this.clonedProducts[product.id as string];
        // delete this.clonedProducts[product.id as string];
        console.log('in cancel eedit')

    }

    openDialog(): void {
        this.displayDialog = true;
    }

    onYes(): void {
        console.log('this.fixAction', this.fixAction);
        this.mainService.updateFixActionRemarks(this.fixAction.ACTID, this.fixAction.FixActEmpRemarks, this.fixAction.IncidentID).subscribe(
            (updatedFixAction) => {
                this.fixActions = updatedFixAction;

            });
        this.displayDialog = false;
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
