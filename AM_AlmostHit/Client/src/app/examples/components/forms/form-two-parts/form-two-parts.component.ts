import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

import { SelectItem } from 'primeng/api';

import * as globals from '@shared/data/globals.data';


@Component({
  selector: 'examples-form-two-parts',
  templateUrl: './form-two-parts.component.html',
  styleUrls: ['./form-two-parts.component.scss']
})
export class FormTwoPartsComponent implements OnInit {
  calendarInlineStyle = {
    'background-color': '#fff',
    'color': '#7e8d9c',
    'width': '205px',
    'border': 'none'
  };

  selectOptions: SelectItem[] = [
    { label: 'תע״א', value: 'תע״א' },
    { label: 'ממן', value: 'ממן' }
  ]


  he = globals.calendarHebrew;
  frm: FormGroup;

  get prop1() { return this.frm.get('prop1') }
  get prop2() { return this.frm.get('prop2') }
  get prop3() { return this.frm.get('prop3') }
  get prop4() { return this.frm.get('prop4') }
  get prop5() { return this.frm.get('prop5') }
  get prop6() { return this.frm.get('prop6') }
  get name() { return this.frm.get('name') }
  get idNum() { return this.frm.get('idNum') }
  get company() { return this.frm.get('company') }
  get name2() { return this.frm.get('name') }
  get idNum2() { return this.frm.get('idNum') }
  get company2() { return this.frm.get('company') }
  get name3() { return this.frm.get('name') }
  get idNum3() { return this.frm.get('idNum') }
  get company3() { return this.frm.get('company') }
  get name4() { return this.frm.get('name') }
  get idNum4() { return this.frm.get('idNum') }
  get company4() { return this.frm.get('company') }

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.frm = this.fb.group({
      prop1: [],
      prop2: null,
      prop3: null,
      prop4: null,
      prop5: null,
      prop6: null,
      name: null,
      idNum: null,
      company: null,
      name2: null,
      idNum2: null,
      company2: null,
      name3: null,
      idNum3: null,
      company3: null,
      name4: null,
      idNum4: null,
      company4: null,
    });
  }

}
