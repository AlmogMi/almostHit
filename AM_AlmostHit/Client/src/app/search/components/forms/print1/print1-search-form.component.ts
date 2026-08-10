import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';

import { Store } from '@ngrx/store';

import * as fromSearch from '../../../state';
import * as searchbarActions from '../../../state/actions/search-toolbar.actions';

import { SelectItem } from 'primeng/api';

import { environment } from '@environments/environment';
import * as globals from '@shared/data/globals.data';

@Component({
  selector: 'search-print1-search-form',
  templateUrl: './print1-search-form.component.html'
  //styleUrls: ['../../../../core/components/search/search.component.scss']
})
export class Print1SearchFormComponent implements OnInit {
  he = globals.calendarHebrew;
  categoryOptions: SelectItem[] = [
    { label: 'תחום אחראי 1', value: 'תחום אחראי 1' },
    { label: 'תחום אחראי 2', value: 'תחום אחראי 2' },
    { label: 'תחום אחראי 3', value: 'תחום אחראי 3' }
  ];

  interfaceResponsibleOptions: SelectItem[] = [
    { label: 'אחראי ממשק 1', value: 'אחראי ממשק 1' },
    { label: 'אחראי ממשק 2', value: 'אחראי ממשק 2' },
    { label: 'אחראי ממשק 3', value: 'אחראי ממשק 3' }
  ];

  interfaceNameOptions: SelectItem[] = [
    { label: 'שם ממשק 1', value: 'שם ממשק 1' },
    { label: 'שם ממשק 2', value: 'שם ממשק 2' },
    { label: 'שם ממשק 3', value: 'שם ממשק 3' }
  ];

  interfaceGroupOptions: SelectItem[] = [
    { label: 'קבוצת ממשקים 1', value: 'קבוצת ממשקים 1' },
    { label: 'קבוצת ממשקים 2', value: 'קבוצת ממשקים 2' },
    { label: 'קבוצת ממשקים 3', value: 'קבוצת ממשקים 3' }
  ];

  interfaceDirectionOptions: SelectItem[] = [
    { label: 'כיוון ממשק 1', value: 'כיוון ממשק 1' },
    { label: 'כיוון ממשק 2', value: 'כיוון ממשק 2' }
  ];

  calendarInlineStyle = {
    'background-color': '#303d4b',
    'color': '#fff',
    'border-color': '#79808a',
    'border-left': 'none',
    'border-top-left-radius': '0',
    'border-bottom-left-radius': '0'
  };

  printingFrm: FormGroup;

  get category() { return this.printingFrm.get('category') }
  get interfaceResponsible() { return this.printingFrm.get('interfaceResponsible') }
  get interfaceName() { return this.printingFrm.get('interfaceName') }
  get interfaceGroup() { return this.printingFrm.get('interfaceGroup') }
  get interfaceDirection() { return this.printingFrm.get('interfaceDirection') }
  get dates() { return this.printingFrm.get('dates') }

  constructor(private fb: FormBuilder, private router: Router, private store: Store<fromSearch.State>) { }

  ngOnInit() {
    this.initForm();
  }

  submitForm(): void {
    this.store.dispatch(new searchbarActions.CloseSearchMenu());
    this.router.navigate(['search-results', 'prints1']);
  }

  cancel(): void {
    this.store.dispatch(new searchbarActions.CloseSearchMenu());
  }

  private initForm(): void {
    this.printingFrm = this.fb.group({
      category: '',
      interfaceResponsible : '',
      interfaceName: '',
      interfaceGroup: '',
      interfaceDirection: '',
      dates: []
    });
  }

}
