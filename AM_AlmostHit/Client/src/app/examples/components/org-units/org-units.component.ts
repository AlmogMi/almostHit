import { Component, OnInit } from '@angular/core';
import { OrgUnit } from '@shared/models/org-tree.model';
import { Employee } from 'app/examples/models/employee.model';
import { EmployeesService } from 'app/examples/services/employees.service';
import { Observable, forkJoin } from 'rxjs';
import { OrgUnitsService } from 'app/examples/services/org-units.service';

@Component({
  selector: 'app-org-units',
  templateUrl: './org-units.component.html',
  styleUrls: ['./org-units.component.scss']
})
export class OrgUnitsComponent implements OnInit {
  orgUnits: OrgUnit[];
  employees: Employee[];

  parent: OrgUnit;

  constructor(private employeesService: EmployeesService,
    private orgUnitsService: OrgUnitsService) { }

  ngOnInit() {
    this.loadData();

  }

  loadData() {
    forkJoin(
      this.orgUnitsService.getOrgUnits(this.parent ? this.parent.id : 'ROOT'),
      this.employeesService.getEmployees(this.parent ? this.parent.id : '')
    ).subscribe(
      ([orgUnits, employees]) => {
        this.orgUnits = orgUnits;
        this.employees = employees;
      }
    );
  }


  selectOrgUnit(orgUnit: OrgUnit) {
    this.parent = orgUnit;
    this.loadData();
  }

  getParent() {
    if (!this.parent) {
      return;
    }
    this.orgUnitsService.getParent(this.parent.id).subscribe(
      orgUnit => {
        this.parent = orgUnit;
        this.loadData();
      }
    )
  }

}
