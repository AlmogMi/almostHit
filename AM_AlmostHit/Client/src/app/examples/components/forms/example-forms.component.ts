import { Component, OnInit } from '@angular/core';
import { PathItem } from '@shared/models/path-item.model';
import { OrgUnit } from '@shared/models/org-tree.model';



@Component({
  selector: 'examples-example-forms',
  templateUrl: './example-forms.component.html',
  styleUrls: ['./example-forms.component.scss']
})
export class ExampleFormsComponent implements OnInit {

  popupTreeVisible = false;
  frmCtrlsExVisible = false;
  frmExampleVisible = false;

  orgUnits: OrgUnit[]; 


  constructor() { }

  ngOnInit() {
  }

  showPopupTree() {
    this.popupTreeVisible = true;
  }

  showFrmCtrlEx(): void {
    this.frmCtrlsExVisible = true;
  }

  showFrmEx(): void {
    this.frmExampleVisible = true;
  }

  hideDialogs(): void {
    this.popupTreeVisible = false;
    this.frmCtrlsExVisible = false;
    this.frmExampleVisible = false;
  }


  showOrgUnit(orgUnits: OrgUnit[]) {
    this.orgUnits = orgUnits;
    this.hideDialogs();
  }

}
