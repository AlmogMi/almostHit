import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

import { SelectItem } from 'primeng/api';

@Component({
  selector: 'examples-form-validation',
  templateUrl: './form-validation.component.html',
  styleUrls: ['./form-validation.component.scss']
})
export class FormValidationComponent implements OnInit {
  selectOptions: SelectItem[] = [
    { label: 'בחירה ראשונה', value: 1 },
    { label: 'בחירה שניה ארוכה', value: 2 },
    { label: 'בחירה שלישית', value: 3 }
  ];

  multiSelectOptions: SelectItem[] = [
    { label: 'בחירה ראשונה', value: 'בחירה ראשונה' },
    { label: 'בחירה שניה ארוכה', value: 'בחירה שניה ארוכה' },
    { label: 'בחירה שלישית', value: 'בחירה שלישית' }
  ]

  exampleFrm: FormGroup;

  get prop1() { return this.exampleFrm.get('prop1') }
  get prop4() { return this.exampleFrm.get('prop4') }
  get prop7() { return this.exampleFrm.get('prop7') }
  get prop8() { return this.exampleFrm.get('prop8') }
  get prop9() { return this.exampleFrm.get('prop9') }

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  private initForm(): void {
    this.exampleFrm = this.fb.group({
      prop1: ['', Validators.required],
      prop2: [{value: '', disabled: true}],
      prop3: null,
      prop4: null,
      prop5: 3,
      prop6: 2,
      prop7: false,
      prop8: {value: false, disabled: true},
      prop9: {value: true, disabled: true},
    });
  }

}
