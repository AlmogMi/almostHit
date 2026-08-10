import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

import { SelectItem } from 'primeng/api';

import * as globals from '@shared/data/globals.data';

@Component({
  selector: 'search-mgnt-approval-search-form',
  templateUrl: './mgnt-approval-search-form.component.html'
  //styleUrls: ['../../../../core/components/search/search.component.scss']
})
export class MgntApprovalSearchFormComponent implements OnInit {
  he = globals.calendarHebrew;
  field1Options: SelectItem[] = [
    { label: 'אפציה#1', value: 'אפציה#1' },
    { label: 'אפציה#2', value: 'אפציה#2' },
    { label: 'אפציה#3', value: 'אפציה#3' }
  ];
  field2Options: SelectItem[] = [
    { label: '1', value: 1 },
    { label: '2', value: 2 },
    { label: '3', value: 3 },
    { label: '4', value: 4 },
    { label: '5', value: 5 }
  ];
  field3Options: SelectItem[] = [
    { label: 'כן', value: true },
    { label: 'לא', value: false }
  ];
  calendarInlineStyle = {
    'background-color': '#303d4b',
    'color': '#fff',
    'width': '170px',
    'border-color': '#79808a',
    'border-left': 'none',
    'border-top-left-radius': '0',
    'border-bottom-left-radius': '0'
  };

  mgntApprFrm: FormGroup;

  get field1() { return this.mgntApprFrm.get('field1') }
  get field2() { return this.mgntApprFrm.get('field2') }
  get field3() { return this.mgntApprFrm.get('field3') }
  get dates() { return this.mgntApprFrm.get('dates') }

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.mgntApprFrm = this.fb.group({
      field1: '',
      field2: null,
      field3: null,
      field4: null,
      dates: []
    });
  }

}
