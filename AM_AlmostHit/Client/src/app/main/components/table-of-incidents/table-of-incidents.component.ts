import * as XLSX from 'xlsx';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { SafetyIncident } from 'app/main/models/safety-incident.model';
import { SafetyIncidentStatus, SafetyIncidentStatusDescriptions,SafetyIncidentStatusDescriptions2Heb } from 'app/main/enums/safety-incident-status.enum';
import { EnumDescPipe } from 'app/main/pipes/enum-desc.pipe';
import { MainService } from 'app/main/services/main.service';
import { format, parse, isBefore, isAfter } from 'date-fns';
import { DatePipe, formatDate } from '@angular/common';
import { Table } from 'primeng/table';
import { FixAction } from 'app/main/models/fix-action.model';
import { SharedMethodes } from 'app/main/shared-methodes';
import { DateResult } from 'app/main/enums/date-result.enum';



@Component({
    selector: 'app-table-of-incidents',
    templateUrl: './table-of-incidents.component.html',
    styleUrls: ['./table-of-incidents.component.scss']
})
export class TableOfIncidentsComponent implements OnInit {

    @ViewChild('dt') SafetyIncidentsTable: Table;
    filteredValues: any = {};
    


  SafetyIncidentStatus = SafetyIncidentStatus;
  SafetyIncidentStatusDescriptions = SafetyIncidentStatusDescriptions;
  SafetyIncidentStatusDescriptions2Heb = SafetyIncidentStatusDescriptions2Heb;
  safetyIncidents: SafetyIncident[];
  // fixActions: { [key: string]: FixAction[] };
	
//   http://iai-jfrog.maman.iai:80/artifactory/elta-npm-mirror-remote-cache

    fixActions: FixAction[];
    fixAction: any[];

    sortField:string
    // SafetyIncidentStatusDescriptions2Heb: SafetyIncidentStatusDescriptions2Heb;



  constructor(private mainService: MainService, private router: Router,private enumDesc: EnumDescPipe) {

      this.sortField = "IncidentID"
     
  }



    ngOnInit(): void {


        this.mainService.getSafetyIncidents().subscribe(
            (data) => {
                this.safetyIncidents = data.map(
                    (row) => {

                        row.IncidentDate = format(parse(row.IncidentDate, "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")
                        return row;
                    }
                );
               
                this.filteredValues = this.CreateDistoncFilteredColumns();
            }
        );

        this.mainService.getFixActions().subscribe(
            (data) => {

                // this.fixActions.push(data.forEach((fixAct) => { return { ...fixAct,cssClass:this.getRowClasses(fixAct) } }
                // )
                // )
                this.fixActions = data;


                // this.getRowClasses()
            });


    }

    navigate2Incident(event, incidentID) {
        const target = event.target as HTMLElement;

        let canNavigate = target.classList.length == 0;
        if (canNavigate) {
            this.router.navigate(['/safetyIncident'], { queryParams: { incID: incidentID } });

        }

    }

    export2Excel() {
        let chosenData = (!this.SafetyIncidentsTable.filteredValue) ? this.SafetyIncidentsTable.value : this.SafetyIncidentsTable.filteredValue;

        const exportData = chosenData.map(mentPlan => ({
            "מספר דיווח": mentPlan.IncidentID,
            "שם עובד": mentPlan.IncidentEmpFullName,
            "מפעל": mentPlan.EmpMifal,
            "תיאור הארוע": mentPlan.IncidentDesc,
            "תאריך הארוע": mentPlan.IncidentDate,
            "סיבת השורש": mentPlan.RootCause,
            "אחראי בירור": mentPlan.ResponsibleEmpFullName,
            "סטטוס": SafetyIncidentStatusDescriptions2Heb[mentPlan.IncidentStatus.toString()]//this.enumDesc.transform( mentPlan.IncidentStatus.toString() ,SafetyIncidentStatusDescriptions)
        }))

        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(exportData);
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'כמעט ונפגע');

        XLSX.writeFile(workbook, `כמעט ונפגע ${new Date().toLocaleDateString()}.xlsx`);

        // import("xlsx").then(xlsx => {
        //     const worksheet = xlsx.utils.json_to_sheet((this.mentPlanTable.filteredValue == null) ? this.mentPlanTable.value : this.mentPlanTable.filteredValue)
        //     const workbook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
        //     const excelBuffer: any = xlsx.write(workbook, { bookType: 'xlsx', type: 'array' });
        //     this.saveAsExcelFile(excelBuffer, "תוכניות חניכה");
        // });


    }


    getRowClasses(row: any) {
        const dateToday = Date.parse(formatDate(new Date(), 'dd/MM/yyyy', 'en_GB'));
       

        this.fixAction = this.fixActions.filter(fix => fix.IncidentID === row.IncidentID)


      
        let fixDeadLine: string;
        const fixActDueDate = this.fixAction.find(
            fixAct => {
                return fixAct.Status == 'Open' && SharedMethodes.compareDates(new Date().toString(), 2, fixAct.DeadLine.toString(), 2) == DateResult.After //Today is after the dead line
            })

        return {
            fixActDueDate: !!fixActDueDate

            // fixActDueDate: dateToday > row.DeadLine && row.Status != 'Closed'
        }


        // getRowClasses(allFixActions2Incident: any[]) {
        //   const dateToday = formatDate(new Date(), 'dd/MM/yyyy', 'en_GB');

        //   console.log("allFixActions2Incident", allFixActions2Incident);
        //   console.log("fixActions", this.fixActions);

        //   // this.fixAction = this.fixActions.filter(

        //   //   fix => fix.IncidentID == row.IncidentID

        //   // )



        //   let fixDeadLine: string;
        //   const fixActDueDate = this.fixAction.find(
        //     fixAct => {

        //       // console.log("ffixAct", fixAct);
        //       // fixDeadLine = format(parse(fixAct.DeadLine.toString(), "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")
        //       return fixAct.Status === 'Open' && dateToday > format(parse(fixAct.DeadLine.toString(), "yyyy-MM-dd'T'HH:mm:ssXXX", new Date()), "dd/MM/yyyy")


        //     }
        //   )

        //   console.log("fixActDueDate", fixActDueDate);
        //   console.log("!!fixActDueDate", !!fixActDueDate);



        //   return {
        //     fixActDueDate: !!fixActDueDate

        //     // fixActDueDate: dateToday > row.DeadLine && row.Status != 'Closed'
        //   }
    }

    CreateDistoncFilteredColumns() {

        const columns2Filter = this.SafetyIncidentsTable.filters;
        const data2Filter = this.safetyIncidents;
        console.log("this.SafetyIncidentsTable.filters", this.SafetyIncidentsTable.filters);
        console.log("this.safetyIncidents", this.safetyIncidents);

        return Object.keys(columns2Filter).reduce((options, columnName) => {
            if (columnName === "IncidentStatus") {
                options[columnName] = this.CreateDistinctOptions(data2Filter, columnName).map((IncStaus) => ({
                    label: SafetyIncidentStatusDescriptions[SafetyIncidentStatus[IncStaus.value]],
                    value: IncStaus.value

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



    newIncident() {
        this.router.navigate(['/safetyIncidents/new']);
    }


}
